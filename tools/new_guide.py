"""Start a new field guide from iNaturalist's Louisiana records for a group of organisms.

    python tools/new_guide.py "Dragonflies" --taxon Anisoptera --noun dragonfly --section Insects
    python tools/new_guide.py "Dragonflies" --taxon Anisoptera --dry-run   # print, write nothing

This writes data/Louisiana<Name>IdentificationKey.js with:
  - the most-recorded species of the taxon in Louisiana (research-grade iNaturalist
    observations; --limit, --min-records), each with name, scientific name, family, record
    count and a gallery filter per family;
  - a DRAFT key that only sorts by family, so the guide works straight away;
  - the page text (title, intro, labels), worded from --noun.
and adds the guide to shared/site.json (the site menu; --section picks or creates the menu
section). Then:

    python tools/update_photos.py --only <Name>    # pick and save a photo per species
    python tools/sync_shared.py                    # build the page and the home-page card

The draft is a starting point, not a field guide: rewrite the key's questions around features
people can see, and fill in each species' length, features, habitats and note (GUIDES.md).
"""
import argparse
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import guide_data  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'shared', 'site.json')
API = 'https://api.inaturalist.org/v1'
UA = 'NatureGuides-new-guide/1.0 (static field guides)'
PLACE_ID = 27          # Louisiana
MAX_CHOICES = 8        # most choices one key question may offer (shared/guide-app.js letters a-h)

_last = [0.0]
def get(path, **params):
    """GET an iNaturalist API path, at most one request a second, retrying on errors."""
    url = API + path + ('?' + urllib.parse.urlencode(params) if params else '')
    for attempt in range(5):
        wait = 1.05 - (time.time() - _last[0])
        if wait > 0:
            time.sleep(wait)
        _last[0] = time.time()
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'application/json'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.loads(r.read())
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503, 504):
                raise
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            pass
        time.sleep(3 * 2 ** attempt)
    raise SystemExit('iNaturalist did not answer: ' + url)


def find_taxon(name):
    """The taxon whose scientific or common name is `name` (an id is accepted too)."""
    if str(name).isdigit():
        res = get(f'/taxa/{name}')['results']
    else:
        res = get('/taxa', q=name, per_page=10, is_active='true')['results']
        exact = [t for t in res if name.lower() in (t['name'].lower(), (t.get('preferred_common_name') or '').lower())]
        res = exact or res
    if not res:
        raise SystemExit(f'no iNaturalist taxon called {name!r}')
    t = res[0]
    print(f"taxon: {t['name']} ({t.get('preferred_common_name') or t['rank']}), id {t['id']}", file=sys.stderr)
    return t


def louisiana_species(taxon_id, limit, min_records):
    """[(taxon, record count)] for the most-recorded species, most records first."""
    out, page = [], 1
    while len(out) < limit:
        res = get('/observations/species_counts', place_id=PLACE_ID, taxon_id=taxon_id,
                  quality_grade='research', per_page=200, page=page)
        rows = res['results']
        out += [(r['taxon'], r['count']) for r in rows if r['taxon']['rank'] == 'species' and r['count'] >= min_records]
        if len(rows) < 200 or rows[-1]['count'] < min_records:
            break
        page += 1
    return out[:limit]


def family_names(taxa):
    """{species taxon id: family name}, looked up from the species' ancestors."""
    ancestor_ids = sorted({a for t in taxa for a in t.get('ancestor_ids') or []})
    families = {}
    for i in range(0, len(ancestor_ids), 30):
        for t in get('/taxa/' + ','.join(map(str, ancestor_ids[i:i + 30])), per_page=30)['results']:
            if t['rank'] == 'family':
                families[t['id']] = t['name']
    return {t['id']: next((families[a] for a in t.get('ancestor_ids') or [] if a in families), 'Unknown family')
            for t in taxa}


def slug(text):
    return re.sub(r'[^a-z0-9]+', '_', text.lower()).strip('_')


def draft_key(species):
    """A key that works but only sorts by family: questions with at most MAX_CHOICES choices,
    each choice leading to a family (or a group of families) and finally to a species."""
    key, counter = {}, [1]                     # the first question is "root"; the rest q2, q3 ...

    def node_id():
        counter[0] += 1
        return f'q{counter[0]}'

    def chunks(items, n):
        size = -(-len(items) // n)           # ceil
        return [items[i:i + size] for i in range(0, len(items), size)]

    def build(groups, question, nid=None):
        """groups: [(label, [species keys])]. Returns the id of the question built for them."""
        nid = nid or node_id()
        if len(groups) > MAX_CHOICES:          # too many: bundle neighbouring groups
            groups = [(' / '.join(g[0] for g in part) if len(part) <= 3 else f'{part[0][0]} … {part[-1][0]}',
                       [k for g in part for k in g[1]]) for part in chunks(groups, MAX_CHOICES)]
        node = {'q': question, 'tip': 'DRAFT: replace with features people can see.', 'choices': []}
        key[nid] = node
        for label, keys in groups:
            if len(keys) == 1:
                node['choices'].append({'text': species[keys[0]]['name'], 'species': keys[0]})
                continue
            fams = sorted({species[k]['family'] for k in keys})
            if len(fams) > 1:
                sub = [(f, [k for k in keys if species[k]['family'] == f]) for f in fams]
                q = 'Which family?'
            else:
                sub = [(species[k]['name'], [k]) for k in sorted(keys, key=lambda k: species[k]['name'])]
                q = f'Which {fams[0]}?'
            node['choices'].append({'text': f'{label} ({len(keys)} species)', 'next': build(sub, q)})
        return nid

    by_family = {}
    for k, sp in species.items():
        by_family.setdefault(sp['family'], []).append(k)
    groups = sorted(by_family.items())
    if len(groups) == 1:
        groups = [(species[k]['name'], [k]) for k in sorted(species, key=lambda k: species[k]['name'])]
    build(groups, 'Which family does it belong to?' if len(by_family) > 1 else 'Which species is it?', 'root')
    return key


def make_guide(title, taxon, noun, plural, limit, min_records):
    gid = 'Louisiana' + re.sub(r'[^A-Za-z0-9]', '', title.title()) + 'IdentificationKey'
    rows = louisiana_species(taxon['id'], limit, min_records)
    if len(rows) < 2:
        raise SystemExit(f'only {len(rows)} species with {min_records}+ research-grade Louisiana records; lower --min-records')
    fams = family_names([t for t, _ in rows])
    species = {}
    for t, count in rows:
        name = (t.get('preferred_common_name') or t['name']).strip()
        name = name[0].upper() + name[1:]
        k = slug(name)
        if k in species:
            k = slug(t['name'])
        family = fams[t['id']]
        species[k] = {'name': name, 'sci': t['name'], 'family': family, 'length': '', 'features': [],
                      'habitats': [], 'note': '', 'groups': [slug(family)], 'introduced': False, 'records': count}
    families = sorted({sp['family'] for sp in species.values()},
                      key=lambda f: -sum(sp['records'] for sp in species.values() if sp['family'] == f))
    n = len(species)
    Noun = noun[0].upper() + noun[1:]
    cover = max(species, key=lambda k: species[k]['records'])
    return {
        'id': gid,
        'pageTitle': f'Louisiana {title} Identification Key',
        'description': f'Interactive identification key and photo field guide to {n} species of Louisiana {plural}, with iNaturalist data.',
        'title': f'{title} of Louisiana',
        'subtitle': f'Interactive dichotomous key — answer questions step by step to identify any {noun} you encounter',
        'tabLabel': f'Key Out a {Noun}',
        'introTitle': f'Identify Your {Noun}',
        'intro': (f'This key guides you through a series of choices — each question narrows down the possibilities '
                  f'until you reach a species identification. This guide covers the {n} {plural} most often recorded in Louisiana.'),
        'introNote': 'DRAFT guide: the key below only sorts by family. Its questions and the species descriptions still need writing.',
        'galleryNote': 'click any card for full details · CC-licensed photos via iNaturalist',
        'filters': [{'label': f, 'group': slug(f)} for f in families[:8]] if len(families) > 1 else [],
        'againLabel': f'Key Another {Noun}',
        'footer': 'Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Record counts: research-grade iNaturalist observations in Louisiana',
        'headerPattern': 'waves',
        'soundLabel': 'Play Sound',
        'inaturalist': {'ancestor': taxon['id'], 'placeId': PLACE_ID},
        'card': {'title': title,
                 'description': f'Identify {n} species of Louisiana {plural} with a step-by-step key, photo gallery, and iNaturalist records.',
                 'cover': cover},
        'species': species,
        'key': draft_key(species),
    }


def register(gid, label, section):
    site = json.load(open(SITE, encoding='utf-8'))
    href = gid + '.html'
    if any(i['href'] == href for s in site['sections'] for i in s['items']):
        return False
    sec = next((s for s in site['sections'] if s['label'].lower() == section.lower()), None)
    if not sec:
        sec = {'label': section, 'items': []}
        inat = next((i for i, s in enumerate(site['sections']) if s['label'].startswith('iNaturalist')), len(site['sections']))
        site['sections'].insert(inat, sec)        # keep the iNaturalist reports last
    sec['items'].append({'label': label, 'href': href})
    with open(SITE, 'w', encoding='utf-8', newline='\n') as f:
        f.write(json.dumps(site, indent=2, ensure_ascii=False) + '\n')
    return True


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('title', help='the group, as the guide calls it, e.g. "Dragonflies"')
    ap.add_argument('--taxon', required=True, help='iNaturalist taxon: scientific or common name, or id')
    ap.add_argument('--noun', help='one of them, for labels such as "Key Out a <noun>" (default: from the title)')
    ap.add_argument('--plural', help='several of them, for the intro text (default: the title, lower-case)')
    ap.add_argument('--section', default='Other Guides', help='site menu section to list it in (made if missing)')
    ap.add_argument('--label', help='its label in the menu (default: the title)')
    ap.add_argument('--limit', type=int, default=60, help='most species to include (default 60)')
    ap.add_argument('--min-records', type=int, default=5, help='fewest Louisiana records a species needs (default 5)')
    ap.add_argument('--force', action='store_true', help='overwrite an existing dataset')
    ap.add_argument('--dry-run', action='store_true', help='print the dataset instead of writing anything')
    a = ap.parse_args()

    plural = a.plural or a.title.lower()
    noun = a.noun or re.sub(r'(?<=[^s])s$', '', re.sub(r'ies$', 'y', plural))
    data = make_guide(a.title, find_taxon(a.taxon), noun, plural, a.limit, a.min_records)
    issues = guide_data.problems(data)
    if issues:
        raise SystemExit('the draft has problems (please report):\n  ' + '\n  '.join(issues))
    if a.dry_run:
        print(guide_data.dumps(data))
        return
    if os.path.exists(guide_data.path_for(data['id'])) and not a.force:
        raise SystemExit(f"data/{data['id']}.js already exists (use --force to replace it)")
    guide_data.save(data)
    print(f"wrote data/{data['id']}.js: {len(data['species'])} species, {len(data['key'])} draft key questions")
    if register(data['id'], a.label or a.title, a.section):
        print(f'added it to shared/site.json under "{a.section}"')
    word = a.title.split()[0]
    print(f'next:\n  python tools/update_photos.py --only {word}\n  python tools/sync_shared.py\n'
          f"then open {data['id']}.html, and write the real key and species details in data/{data['id']}.js (GUIDES.md)")


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
