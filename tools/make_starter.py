"""Publish an iNaturalist Highlights backup as the site's starter dataset.

Someone opening iNaturalistHighlights.html for the first time has nothing cached, so every
place or person they look up has to be downloaded from iNaturalist first: Louisiana alone is
over 15,000 species. The starter dataset ships those downloads with the site, one file per
place:
  - "automatic" places are loaded into an empty browser on the first visit (and offered with a
    button to browsers that already have data);
  - "on demand" places are loaded only when someone searches that place, so big neighbouring
    states and the parishes don't slow down everyone's first visit.
Name one group and the rest are the other: --auto lists the automatic places (everything else
is on demand), --on-demand lists the on-demand ones (everything else is automatic).
Either way it is merged like the page's "Import from file": anything newer already in the
browser is kept, and afterwards the page fetches only what changed on iNaturalist.

    python tools/make_starter.py ~/Downloads/inat-highlights-backup.zip --no-users --auto 27,2208,152125,224376
    python tools/make_starter.py backup.zip --no-users --on-demand 37,18,19,36
    python tools/make_starter.py backup.zip --places 27,2208 --no-users
    python tools/make_starter.py backup.zip --note "Louisiana and neighbouring states, Dec 2026"
    python tools/make_starter.py --remove         # stop offering a starter dataset

Then run python tools/sync_shared.py and publish.

The backup is any file made with the page's "Export to file" (.zip, .json or .json.gz): load
the places you want in the page first, then export. Cloud backup settings in it (your
OneDrive/Google/Dropbox app IDs) are always removed. Users are included unless --no-users:
only include people who are happy to have their records bundled with the site.

It writes:
    assets/highlights-starter-info.js   what the starter holds (small; loaded with the page)
    assets/starter/<placeId>.js         one place, as a zipped, base64-encoded backup, loaded
    assets/starter/users.js             only when needed (.js files so they also work from a
                                        copy of the site opened straight from disk)
"""
import argparse
import base64
import datetime
import glob
import gzip
import hashlib
import io
import json
import os
import sys
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, 'assets')
INFO_JS = os.path.join(ASSETS, 'highlights-starter-info.js')
PART_DIR = os.path.join(ASSETS, 'starter')
OLD_SINGLE_FILE = os.path.join(ASSETS, 'highlights-starter.js')   # before per-place files
ENTRY = 'inat-highlights-backup.json'   # the name the page writes inside its .zip backups
HEAD = ('/* Starter dataset for iNaturalistHighlights.html, written by tools/make_starter.py.\n'
        '   Do not edit by hand: re-run the tool with a new backup. */\n')


def read_backup(path):
    raw = open(path, 'rb').read()
    if raw[:4] == b'PK\x03\x04':
        z = zipfile.ZipFile(io.BytesIO(raw))
        name = next((n for n in z.namelist() if n.lower().endswith('.json') and not n.startswith('__MACOSX/')), None)
        if not name:
            raise SystemExit(f'{path}: no .json backup inside the .zip')
        raw = z.read(name)
    elif raw[:2] == b'\x1f\x8b':
        raw = gzip.decompress(raw)
    data = json.loads(raw.decode('utf-8'))
    if data.get('app') != 'inat_highlights':
        raise SystemExit(f'{path}: not an iNaturalist Highlights backup')
    if data.get('format') != 2:
        raise SystemExit(f'{path}: backup format {data.get("format")}; re-export it from the current page first')
    return data


def fetch_places(ids):
    """Name and level (state, parish/county...) of places from iNaturalist's public API, for
    backups made before the page saved them. Places it can't look up are just listed by name."""
    import urllib.request
    found = {}
    for i in range(0, len(ids), 30):
        chunk = ids[i:i + 30]
        url = 'https://api.inaturalist.org/v1/places/' + ','.join(map(str, chunk))
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'naturedocs-make-starter'})
            with urllib.request.urlopen(req, timeout=30) as r:
                for rec in json.load(r).get('results') or []:
                    found[rec['id']] = rec
        except Exception as e:   # offline: the starter still works, the page just names every place
            print(f'could not look up place levels ({e}); continuing without them', file=sys.stderr)
            break
    return found


def rows(table):
    return len((table or {}).get('rows') or []) if isinstance(table, dict) else 0


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)


def col(table, name):
    return table['cols'].index(name)


def part_backup(data, places=(), users=(), orphans=None):
    """A stand-alone backup holding only these places/users and the taxa they refer to."""
    td = data['taxonDict']
    remap, new_rows = {}, []

    def ref(i):
        if not isinstance(i, int) or i < 0 or i >= len(td['rows']):
            return i
        if i not in remap:
            remap[i] = len(new_rows)
            new_rows.append(td['rows'][i])
        return remap[i]

    def retable(table, taxon_col='taxon'):
        if not isinstance(table, dict) or taxon_col not in table.get('cols', []):
            return table
        c = col(table, taxon_col)
        return {**table, 'rows': [r[:c] + [ref(r[c])] + r[c + 1:] for r in table['rows']]}

    out_places = [{**p, 'species': retable(p.get('species'))} for p in places]
    out_users = [{**u, 'observations': retable(u.get('observations'))} for u in users]
    taxon_ids = set()
    for p in out_places:
        sp = p.get('species')
        if isinstance(sp, dict) and 'taxonId' in sp.get('cols', []):
            c = col(sp, 'taxonId')
            taxon_ids.update(r[c] for r in sp['rows'])
    for r in new_rows:
        taxon_ids.add(r[col(td, 'id')])
    ti = data.get('taxonInfo') or {'cols': ['id'], 'rows': []}
    out = {k: data[k] for k in ('app', 'format', 'dbVersion', 'exportedAt', 'note', 'sharedBy') if k in data}
    out.update({
        'taxonDict': {'cols': td['cols'], 'rows': new_rows},
        'adminPlaces': data.get('adminPlaces'),
        'taxonInfo': {'cols': ti['cols'], 'rows': [r for r in ti['rows'] if r[col(ti, 'id')] in taxon_ids]},
        'users': out_users,
        'places': out_places,
    })
    if orphans:
        out['orphanVerifications'] = orphans
    return out


def pack(backup):
    """(zip bytes, content version) of a backup, laid out exactly as the page's own .zip export."""
    body = json.dumps(backup, separators=(',', ':'), ensure_ascii=False).encode('utf-8')
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        info = zipfile.ZipInfo(ENTRY, date_time=(2020, 1, 1, 0, 0, 0))   # fixed date: same data, same file
        info.compress_type = zipfile.ZIP_DEFLATED
        z.writestr(info, body)
    return buf.getvalue(), hashlib.sha1(body).hexdigest()[:12]


def remove_parts():
    for p in glob.glob(os.path.join(PART_DIR, '*.js')) + [OLD_SINGLE_FILE]:
        if os.path.exists(p):
            os.remove(p)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('backup', nargs='?', help='a backup made with the page\'s "Export to file"')
    ap.add_argument('--users', help='only these iNaturalist logins (comma-separated); default all in the backup')
    ap.add_argument('--no-users', action='store_true', help='leave out every user (places only)')
    ap.add_argument('--places', help='only these place ids (comma-separated); default all in the backup')
    ap.add_argument('--on-demand', default='', help='place ids loaded only when someone searches them (comma-separated)')
    ap.add_argument('--auto', default='', help='place ids loaded on the first visit; every other place is on demand')
    ap.add_argument('--note', default='', help='shown to visitors, e.g. what it covers')
    ap.add_argument('--shared-by', default='', help='shown to visitors as who prepared it')
    ap.add_argument('--remove', action='store_true', help='delete the starter dataset files')
    a = ap.parse_args()

    if a.remove:
        remove_parts()
        # The page always loads the info file, so it stays, saying there is no starter.
        write(INFO_JS, '/* No starter dataset (removed with tools/make_starter.py --remove). */\n'
                       'window.ND_HIGHLIGHTS_STARTER = null;\n')
        print('starter dataset removed; run python tools/sync_shared.py')
        return
    if not a.backup:
        ap.error('give the backup file')

    data = read_backup(a.backup)
    data.pop('cloudSetup', None)                     # personal cloud app IDs never go public
    if a.note:
        data['note'] = a.note[:2000]
    if a.shared_by:
        data['sharedBy'] = a.shared_by[:80]

    users = data.get('users') or []
    if a.no_users:
        users = []
    elif a.users:
        want = {u.strip().lower() for u in a.users.split(',') if u.strip()}
        users = [u for u in users if str(u.get('username', '')).lower() in want]
        missing = want - {u['username'].lower() for u in users}
        if missing:
            raise SystemExit('not in the backup: ' + ', '.join(sorted(missing)))
    places = data.get('places') or []
    if a.places:
        want = {int(p) for p in a.places.split(',') if p.strip()}
        places = [p for p in places if p.get('placeId') in want]
        missing = want - {p['placeId'] for p in places}
        if missing:
            raise SystemExit('place ids not in the backup: ' + ', '.join(map(str, sorted(missing))))
    if a.auto and a.on_demand:
        raise SystemExit('give --auto or --on-demand, not both')
    ids = lambda text: {int(p) for p in text.split(',') if p.strip()}
    all_ids = {p['placeId'] for p in places}
    unknown = (ids(a.auto) | ids(a.on_demand)) - all_ids
    if unknown:
        raise SystemExit('place ids not in the starter: ' + ', '.join(map(str, sorted(unknown))))
    on_demand = all_ids - ids(a.auto) if a.auto else ids(a.on_demand)

    remove_parts()
    parts = []

    def emit(key, backup, extra):
        zipped, version = pack(backup)
        rel = f'assets/starter/{key}.js'
        write(os.path.join(ROOT, rel), HEAD + '(window.ND_HIGHLIGHTS_STARTER_PARTS = window.ND_HIGHLIGHTS_STARTER_PARTS || {})['
              + json.dumps(str(key)) + '] = "' + base64.b64encode(zipped).decode('ascii') + '";\n')
        parts.append({'key': str(key), 'file': rel, 'version': version, 'bytes': len(zipped), **extra})

    # exports keep only the place name in each place's meta; the level and full name are in adminPlaces
    admin = {}
    table = data.get('adminPlaces') or {}
    cols = table.get('cols') or []
    for row in table.get('rows') or []:
        rec = dict(zip(cols, row))
        admin[rec.get('id')] = rec
    missing = [p['placeId'] for p in places
               if (p.get('meta') or {}).get('adminLevel') is None and p['placeId'] not in admin]
    admin.update(fetch_places(missing))
    for p in places:
        meta = dict(admin.get(p['placeId']) and {'displayName': admin[p['placeId']].get('display_name'),
                                                  'adminLevel': admin[p['placeId']].get('admin_level')} or {})
        meta.update({k: v for k, v in (p.get('meta') or {}).items() if v is not None})
        emit(p['placeId'], part_backup(data, places=[p]), {
            'kind': 'place', 'placeId': p['placeId'], 'name': meta.get('placeName') or f'Place {p["placeId"]}',
            'displayName': meta.get('displayName') or '', 'adminLevel': meta.get('adminLevel'),
            'species': rows(p.get('species')), 'records': rows(p.get('records')), 'lastSyncAt': meta.get('lastSyncAt'),
            'auto': p['placeId'] not in on_demand})
    if users:
        emit('users', part_backup(data, users=users, orphans=data.get('orphanVerifications')), {
            'kind': 'users', 'auto': True,
            'users': [{'username': u['username'], 'observations': rows(u.get('observations')),
                       'lastSyncAt': (u.get('meta') or {}).get('lastSyncAt')} for u in users]})

    summary = {
        'version': hashlib.sha1(''.join(p['version'] for p in parts).encode()).hexdigest()[:12],
        'exportedAt': data.get('exportedAt'),
        'builtAt': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
        'note': data.get('note') or '',
        'sharedBy': data.get('sharedBy') or '',
        'parts': parts,
    }
    write(INFO_JS, HEAD + 'window.ND_HIGHLIGHTS_STARTER = ' + json.dumps(summary, indent=1, ensure_ascii=False) + ';\n')

    print(f'starter {summary["version"]}, exported {summary["exportedAt"]}:')
    for p in parts:
        what = (f'{p["name"]} ({p["placeId"]}): {p["species"]:,} species' if p['kind'] == 'place'
                else f'{len(p["users"])} users: ' + ', '.join(u['username'] for u in p['users']))
        print(f'  {"automatic" if p["auto"] else "on demand"}  {p["bytes"] / 1e6:5.1f} MB  {what}')
    print('cloud backup settings removed. Next: python tools/sync_shared.py')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
