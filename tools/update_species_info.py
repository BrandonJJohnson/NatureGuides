"""Add reference information to every species in every guide.

    python tools/update_species_info.py                # fill in what's missing
    python tools/update_species_info.py --only Bird    # guides whose id contains "Bird"
    python tools/update_species_info.py --refresh      # fetch everything again

For each species it saves, in the dataset:
    "taxonId"   the iNaturalist taxon id (direct links to the species page)
    "status"    conservation status: {"iucn": "LC", "louisiana": "S3", "us": "Threatened"}
                (iucn = IUCN Red List code; louisiana = the Louisiana listing or NatureServe
                state rank iNaturalist holds; us = a federal listing). Only what exists is kept.
    "wiki"      {"title", "url", "summary"}: the English Wikipedia article and its first
                sentences (shown with a link back to Wikipedia, CC BY-SA)
    "ebird"     the eBird species code, for birds (links to eBird and the Macaulay Library)

All of it comes from public APIs (iNaturalist, Wikipedia, eBird's taxonomy) and is stored in the
dataset, so the guides show it offline too. Then run python tools/sync_shared.py.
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
from update_photos import MANIFEST, get, resolve_taxon  # noqa: E402

API_V1 = 'https://api.inaturalist.org/v1'
UA = 'NatureGuides-info-tool/1.0 (static field guides)'
BIRDS = 3   # iNaturalist taxon id of Aves
IUCN = {5: 'DD', 10: 'LC', 20: 'NT', 30: 'VU', 40: 'EN', 50: 'CR', 60: 'EW', 70: 'EX'}
LOUISIANA, US = 27, 1


def fetch_json(url, tries=4):
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'application/json'})
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None
            if e.code not in (429, 500, 502, 503, 504):
                raise
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            pass
        time.sleep(2 * 2 ** attempt)
    return None


# ───────────── iNaturalist: taxon id, conservation status ─────────────
def statuses(taxon):
    out = {}
    for c in taxon.get('conservation_statuses') or []:
        place = (c.get('place') or {}).get('id')
        code = (c.get('status') or '').strip()
        if not code:
            continue
        if not place and (c.get('authority') or '').startswith('IUCN'):
            out['iucn'] = IUCN.get(c.get('iucn')) or code.upper()
        elif place == LOUISIANA:
            out['louisiana'] = code if len(code) > 3 else code.upper()
        elif place == US and c.get('authority') and 'NatureServe' not in c['authority']:
            out['us'] = code[:1].upper() + code[1:]
    return out


def inat_taxa(ids):
    found = {}
    for i in range(0, len(ids), 30):
        chunk = ids[i:i + 30]
        data = get(f'{API_V1}/taxa/{",".join(map(str, chunk))}?per_page=30') or {}
        for t in data.get('results') or []:
            found[t['id']] = t
    return found


# ───────────── Wikipedia: article and first sentences ─────────────
def first_sentences(text, limit=320):
    parts = re.split(r'(?<=[.!?])\s+(?=[A-Z])', text.strip())
    out = ''
    for p in parts:
        if out and len(out) + len(p) + 1 > limit:
            break
        out = (out + ' ' + p).strip()
    return out


def wikipedia(title):
    url = 'https://en.wikipedia.org/api/rest_v1/page/summary/' + urllib.parse.quote(title.replace(' ', '_'))
    d = fetch_json(url)
    time.sleep(0.15)
    if not d or d.get('type') == 'disambiguation' or not d.get('extract'):
        return None
    # 'description' is only for about(); process() drops it before saving.
    return {'title': d.get('title'), 'url': (d.get('content_urls') or {}).get('desktop', {}).get('page'),
            'summary': first_sentences(d['extract']), 'description': d.get('description') or ''}


# A summary has to be about the animal: some common names are also ordinary words
# ("Sachem" is a skipper butterfly and an Algonquian political office). Accept an article whose
# short description or summary names the genus or uses a word for a kind of animal.
BIO_RE = re.compile(r'\b(species|genus|subspecies|family|clade|taxon|animal|bird|insect|butterfl|moth|mammal|amphibian|'
                    r'reptile|frog|toad|salamander|snake|lizard|turtle|tortoise|dragonfl|damselfl|wasp|ant|rodent|'
                    r'bat|duck|owl|hawk|vulture|kite|heron|egret|gull|plover|sparrow|warbler|woodpecker|migratory)', re.I)
def about(wiki, sp):
    text = wiki.get('description', '') + ' ' + wiki['title'] + ' ' + wiki['summary']
    return sp['sci'].split()[0].lower() in text.lower() or bool(BIO_RE.search(text))


def find_wiki(sp, t):
    titles = []
    if t and t.get('wikipedia_url'):
        titles.append(urllib.parse.unquote(t['wikipedia_url'].rsplit('/', 1)[-1]))
    titles += [sp['sci'], sp['name']]
    for title in titles:
        w = wikipedia(title)
        if w and about(w, sp):
            w.pop('description')
            return w
    return None


# ───────────── BugGuide: node ids, from Wikidata (BugGuide itself refuses scripts) ─────────────
def bugguide_ids(taxon_ids):
    """iNaturalist taxon id -> BugGuide node id, via Wikidata's API (P3151 iNat, P2464 BugGuide)."""
    out = {}
    ids = sorted({str(i) for i in taxon_ids})
    api = 'https://www.wikidata.org/w/api.php?format=json&action='
    for i in range(0, len(ids), 10):
        search = 'haswbstatement:' + '|'.join('P3151=' + x for x in ids[i:i + 10])
        d = fetch_json(api + 'query&list=search&srlimit=50&srsearch=' + urllib.parse.quote(search)) or {}
        items = [r['title'] for r in (d.get('query') or {}).get('search', [])]
        if not items:
            continue
        e = fetch_json(api + 'wbgetentities&props=claims&ids=' + '|'.join(items)) or {}
        for ent in (e.get('entities') or {}).values():
            claims = ent.get('claims') or {}
            def values(p):
                return [c['mainsnak'].get('datavalue', {}).get('value') for c in claims.get(p, [])]
            bg = [v for v in values('P2464') if v]
            for inat in values('P3151'):
                if bg and inat and inat.isdigit():
                    out[int(inat)] = bg[0]
        time.sleep(0.5)
    return out


def fill_bugguide(gid):
    """Guides that link to BugGuide: store each species' BugGuide node id."""
    data = guide_data.load(gid)
    if 'bugguide' not in (data.get('resources') or []):
        return
    species = data.get('species') or {}
    found = bugguide_ids(sp['taxonId'] for sp in species.values() if sp.get('taxonId'))
    for sp in species.values():
        if found.get(sp.get('taxonId')):
            sp['bugguide'] = found[sp['taxonId']]
    have = sum(1 for sp in species.values() if sp.get('bugguide'))
    if guide_data.save(data):
        print(f'{gid}: BugGuide ids for {have} of {len(species)} species', flush=True)


# ───────────── eBird: species codes ─────────────
_ebird = None
def ebird_code(sci, name):
    global _ebird
    if _ebird is None:
        rows = fetch_json('https://api.ebird.org/v2/ref/taxonomy/ebird?fmt=json&cat=species') or []
        _ebird = {'sci': {r['sciName'].lower(): r['speciesCode'] for r in rows},
                  'name': {r['comName'].lower(): r['speciesCode'] for r in rows}}
    return _ebird['sci'].get(sci.lower()) or _ebird['name'].get(name.lower())


def process(gid, refresh, manifest):
    data = guide_data.load(gid)
    ancestor = (data.get('inaturalist') or {}).get('ancestor')
    species = data.get('species') or {}
    todo = [k for k, sp in species.items() if refresh or 'taxonId' not in sp]
    # Species without a summary (or with one saved before the check above) get another try.
    recheck = [k for k, sp in species.items() if k not in todo and 'taxonId' in sp
               and (not sp.get('wiki') or not about(sp['wiki'], sp))]
    for k in recheck:
        sp, old = species[k], species[k].get('wiki')
        w = find_wiki(sp, None)
        if w:
            sp['wiki'] = w
        elif old:
            # Nothing better found (or the lookup failed): drop the old one only if Wikipedia
            # confirms it is about something else.
            again = wikipedia(old['title'])
            if again and not about(again, sp):
                sp.pop('wiki')
            w = sp.get('wiki')
        if (old or {}).get('title') != (w or {}).get('title'):
            print(f'    {k}: Wikipedia ' + (f'"{old["title"]}"' if old else 'none') + ' -> ' + (f'"{w["title"]}"' if w else 'none'), flush=True)
    if recheck and not todo and guide_data.save(data):
        print(f'{gid}: saved', flush=True)
    print(f'{gid}: {len(todo)} of {len(species)} species to fill in', flush=True)
    if not todo:
        return
    known = manifest.get(gid) or {}
    ids = {}
    for k in todo:
        sp, m = species[k], known.get(k) or {}
        ids[k] = (m.get('taxon_id') if m.get('sci') == sp['sci'] else None) or resolve_taxon(sp['sci'], ancestor)
    taxa = inat_taxa(sorted({i for i in ids.values() if i}))
    missing = []
    for k in todo:
        sp, t = species[k], taxa.get(ids[k])
        if not t:
            missing.append(k)
            continue
        sp['taxonId'] = t['id']
        st = statuses(t)
        if st:
            sp['status'] = st
        else:
            sp.pop('status', None)
        wiki = find_wiki(sp, t)
        if wiki:
            sp['wiki'] = wiki
        else:
            sp.pop('wiki', None)
        if ancestor == BIRDS or BIRDS in (t.get('ancestor_ids') or []):
            code = ebird_code(sp['sci'], sp['name'])
            if code:
                sp['ebird'] = code
    if guide_data.save(data):
        print(f'{gid}: saved', flush=True)
    if missing:
        print(f'{gid}: not found on iNaturalist: ' + ', '.join(missing), flush=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--only', help='only guides whose id contains this text')
    ap.add_argument('--refresh', action='store_true', help='fetch every species again')
    a = ap.parse_args()
    manifest = json.load(open(MANIFEST, encoding='utf-8')) if os.path.exists(MANIFEST) else {}
    for gid in guide_data.all_ids():
        if not a.only or a.only.lower() in gid.lower():
            process(gid, a.refresh, manifest)
            fill_bugguide(gid)
    print('Next: python tools/sync_shared.py')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
