"""Pick the best freely licensed photo for every species in every guide and save it.

    python tools/update_photos.py                 # all guides, keep earlier picks
    python tools/update_photos.py --refresh       # re-pick everything not pinned
    python tools/update_photos.py --only Frog     # guides whose file name contains "Frog"

Where the photos live (the same for every guide, so a guide's HTML needs no photo code):
    photos/<guide file name without .html>/<species key>.jpg
    photos/<guide file name without .html>/photos.js   (generated: credits + PHOTOS lookup)
tools/sync_shared.py links photos.js into the guide, which gets PHOTOS[key] (the image URL)
and PHOTO_META[key] (photographer, license, source page) from it. Add a species to a guide's
SPECIES and run this tool: its photo is picked, saved and listed in photos.js automatically.

Where the photos come from, best first:
  1. iNaturalist taxon photos: the photos iNaturalist's curators chose to represent the
     species, in their order. Among the first few, a landscape, high-resolution photo wins
     over a portrait or small one, because the key's cards are wide and short.
  2. The most-favorited research-grade iNaturalist observation photos.
  3. The species' Wikipedia lead image from Wikimedia Commons (CC0, public domain,
     CC BY or CC BY-SA only).
Only reusable licenses are used: CC0, CC BY, CC BY-SA, CC BY-NC and CC BY-NC-SA (no
"no derivatives", no all-rights-reserved).

Each photo is resized (longest side 720 px) and re-encoded as a compact JPEG, so the guides
load quickly and keep working offline from a local copy of the site. Who took it, its license
and a link to its source go in PHOTO_META; shared/guide.js shows them as the credit. Each
image URL carries ?v=<content hash>, so browsers fetch a photo again only when it changes.

Curated photos of observations that observers annotated as not adult (egg, larva, pupa,
juvenile...) or as dead are skipped, and in insect guides ones annotated "Adult" are preferred.

Every pick is recorded in tools/photo_sources.json. A later run reuses those picks (so it
does not churn). To reject a photo, add its id to the entry's "exclude" list and re-pick
that species:  python tools/update_photos.py --only Butterfly --species silver_spotted_skipper
To choose a photo yourself, find its id (the number in an iNaturalist photo's URL) and pin it:
    python tools/update_photos.py --only Frog --pin cajun_chorus=650603160
A pinned entry ("pinned": true) is never replaced, even with --refresh.
To use a photo from somewhere else, save it as photos/<guide>/<key>.jpg and add a pinned entry
without "download" to photo_sources.json, e.g.
    "my_species": {"pinned": true, "by": "Jane Doe", "license": "cc-by", "page": "https://..."}
The file is then kept as it is and credited from that entry.
Downloads are cached in the system temp folder.
"""
import argparse, base64, glob, hashlib, io, json, os, re, subprocess, sys, tempfile, time
import urllib.parse, urllib.request

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, 'tools', 'photo_sources.json')
PHOTO_ROOT = os.path.join(ROOT, 'photos')
CACHE = os.path.join(tempfile.gettempdir(), 'nd-photo-cache')
API = 'https://api.inaturalist.org/v2'
UA = 'NatureGuides-photo-tool/1.0 (static field guides)'
USABLE = ['cc0', 'cc-by', 'cc-by-sa', 'cc-by-nc', 'cc-by-nc-sa']
MAX_SIDE, QUALITY = 720, 80
CURATED_CONSIDERED = 6

PHOTO_FIELDS = '(id:!t,url:!t,license_code:!t,attribution:!t,attribution_name:!t,original_dimensions:(width:!t,height:!t))'


# ───────────────────────── HTTP ─────────────────────────
_last = [0.0]
def get(url, binary=False, polite=True, tries=5):
    """GET with a 1 request/second pace for the API and retries on rate limits / errors."""
    for attempt in range(tries):
        if polite:
            wait = 1.05 - (time.time() - _last[0])
            if wait > 0:
                time.sleep(wait)
            _last[0] = time.time()
        req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': '*/*'})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
            return data if binary else json.loads(data)
        except urllib.error.HTTPError as e:
            if e.code == 404 or e.code == 422:
                return None if binary else {'results': []}
            if e.code not in (429, 500, 502, 503, 504):
                raise
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            pass
        time.sleep(3 * 2 ** attempt)
    raise RuntimeError('gave up on ' + url)


# ───────────────────────── guide parsing ─────────────────────────
def obj_span(text, name):
    """(start, end) of the object literal assigned by `const NAME = {...}`."""
    i = text.find('const ' + name)
    if i < 0:
        return None
    j = text.find('{', i)
    depth, k, quote, esc = 0, j, None, False
    while k < len(text):
        c = text[k]
        if quote:
            if esc: esc = False
            elif c == '\\': esc = True
            elif c == quote: quote = None
        elif c in '"\'`':
            quote = c
        elif c == '{':
            depth += 1
        elif c == '}':
            depth -= 1
            if depth == 0:
                return j, k + 1
        k += 1
    raise ValueError('unbalanced ' + name)


def js_object(src):
    """Evaluate a JS object literal (the guides' SPECIES aren't all strict JSON) with Node."""
    out = subprocess.run(['node', '-e', 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>'
                          'process.stdout.write(JSON.stringify(eval("("+s+")"))))'],
                         input=src.encode('utf-8'), capture_output=True, check=True)
    return json.loads(out.stdout.decode('utf-8'))


def guide_config(text):
    m = re.search(r'window\.ND_GUIDE = (\{[^}]*\})', text)
    return json.loads(m.group(1)) if m else {}


# ───────────────────────── choosing ─────────────────────────
def score(photo, rank):
    """Lower is better: curator order first, then penalties for shapes/sizes that look bad."""
    d = photo.get('original_dimensions') or {}
    w, h = d.get('width') or 0, d.get('height') or 0
    s = rank
    if w and h and h > w * 1.05:
        s += 2.5            # portrait: cropped hard in the key's wide cards
    if max(w, h) and max(w, h) < 800:
        s += 2              # low resolution
    return s


def credit_name(photo):
    name = photo.get('attribution_name')
    if not name:
        m = re.search(r'\(c\)\s*([^,]+)', photo.get('attribution') or '', re.I)
        name = m.group(1) if m else ''
    return re.sub(r'©|\(c\)', '', name, flags=re.I).strip()


def inat_pick(photo, taxon_id, src, obs_id=None, by=None):
    return {
        'src': src, 'taxon_id': taxon_id, 'photo_id': photo['id'],
        'license': photo['license_code'], 'by': by or credit_name(photo),
        'page': 'https://www.inaturalist.org/' + (f'observations/{obs_id}' if obs_id else f'photos/{photo["id"]}'),
        'download': re.sub(r'/(square|small|thumb|medium|original)\.', '/large.', photo['url']),
    }


def resolve_taxon(sci, ancestor):
    data = get(f'{API}/taxa?q={urllib.parse.quote(sci)}&per_page=10&fields=(id:!t,name:!t,rank:!t,'
               'is_active:!t,matched_term:!t,ancestor_ids:!t)')
    want = sci.lower().strip()
    res = [t for t in data.get('results', []) if not ancestor or ancestor in (t.get('ancestor_ids') or [])]
    term = lambda t: (t.get('matched_term') or '').lower()
    for test in (lambda t: t['name'].lower() == want,
                 lambda t: term(t) == want,
                 # an old name matched through a synonym, e.g. "Hyla cinerea" -> "Hyla cinerea cinerea"
                 lambda t: t.get('rank') == 'species' and term(t).startswith(want + ' '),
                 # a species since demoted to a subspecies, e.g. "Catocala charlottae" -> "Catocala praeclara charlottae"
                 lambda t: t.get('rank') == 'subspecies' and len(want.split()) == 2 and
                           t['name'].lower().split()[0] == want.split()[0] and t['name'].lower().split()[-1] == want.split()[-1],
                 # moved to another genus, e.g. "Troglodytes hiemalis" -> "Nannus hiemalis"
                 lambda t: t.get('rank') == 'species' and len(want.split()) == 2 and
                           t['name'].lower().split()[-1] == want.split()[-1] and
                           want.split()[0] in term(t).split() and term(t).split()[-1] == want.split()[-1]):
        hit = next((t for t in res if test(t)), None)
        if hit:
            return hit['id']
    return None


def taxon_photos(ids):
    out = {}
    for i in range(0, len(ids), 30):
        chunk = ids[i:i + 30]
        data = get(f'{API}/taxa/{",".join(map(str, chunk))}?fields=(id:!t,name:!t,wikipedia_url:!t,'
                   f'default_photo:{PHOTO_FIELDS},taxon_photos:(photo:{PHOTO_FIELDS}))')
        for t in data.get('results', []):
            photos = [tp['photo'] for tp in t.get('taxon_photos') or [] if tp.get('photo')]
            if not photos and t.get('default_photo'):
                photos = [t['default_photo']]
            out[t['id']] = {'photos': photos, 'wikipedia_url': t.get('wikipedia_url')}
    return out


def best_curated(photos, taxon_id, adult_ids=frozenset()):
    # A photo known to show an adult (from an observation annotated "Adult") beats one that
    # might be an egg or caterpillar nobody annotated.
    unconfirmed = 3 if any(p['id'] in adult_ids for p in photos[:CURATED_CONSIDERED]) else 0
    ok = [(score(p, i) + (0 if p['id'] in adult_ids else unconfirmed), i, p)
          for i, p in enumerate(photos[:CURATED_CONSIDERED]) if p.get('license_code') in USABLE]
    if not ok:  # nothing reusable in the first few: take the first reusable at all
        ok = [(i, i, p) for i, p in enumerate(photos) if p.get('license_code') in USABLE][:1]
    return inat_pick(min(ok)[2], taxon_id, 'inat-taxon') if ok else None


def top_observations(taxon_id, adult=False, per_page=20, research=True):
    return get(f'{API}/observations?taxon_id={taxon_id}' + ('&quality_grade=research' if research else '') +
               '&photos=true&order_by=votes'
               f'&photo_license={",".join(USABLE)}&per_page={per_page}' + ('&term_id=1&term_value_id=2' if adult else '') +
               f'&fields=(id:!t,user:(login:!t,name:!t),photos:{PHOTO_FIELDS})').get('results', [])


INSECTA = 47158
NON_ADULT = '3,4,5,6,7,8,16'   # Life Stage: teneral, pupa, nymph, larva, egg, juvenile, subimago
def annotated_photo_ids(taxon_id, terms):
    data = get(f'{API}/observations?taxon_id={taxon_id}&{terms}&photos=true&order_by=votes&per_page=200'
               '&fields=(id:!t,photos:(id:!t))')
    return {ph['id'] for o in data.get('results', []) for ph in o.get('photos') or []}


def not_typical_photo_ids(taxon_id):
    """Photo ids of the taxon's observations annotated as not adult, or as dead."""
    return annotated_photo_ids(taxon_id, f'term_id=1&term_value_id={NON_ADULT}') |         annotated_photo_ids(taxon_id, 'term_id=17&term_value_id=19')


def best_observation(taxon_id, results=None):
    if results is None:
        results = top_observations(taxon_id)
    cands = []
    for rank, o in enumerate(results):
        for p in (o.get('photos') or [])[:1]:
            if p.get('license_code') in USABLE:
                cands.append((score(p, rank), rank, p, o))
    if not cands:
        return None
    _, _, p, o = min(cands, key=lambda c: c[:2])
    u = o.get('user') or {}
    return inat_pick(p, taxon_id, 'inat-observation', obs_id=o['id'], by=credit_name(p) or u.get('name') or u.get('login'))


COMMONS_OK = re.compile(r'^(cc0|cc-zero|public domain|pd\b.*|cc by(-sa)? [0-9.]+.*|cc by(-sa)?)$', re.I)
def best_commons(sci, wikipedia_url):
    title = urllib.parse.unquote((wikipedia_url or '').rsplit('/', 1)[-1]) or sci
    s = get('https://en.wikipedia.org/api/rest_v1/page/summary/' + urllib.parse.quote(title.replace(' ', '_')), polite=False)
    img = (s or {}).get('originalimage', {}).get('source') if isinstance(s, dict) else None
    if not img:
        return None
    fname = urllib.parse.unquote(img.rsplit('/', 1)[-1])
    info = get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata'
               '&iiurlwidth=1024&titles=' + urllib.parse.quote('File:' + fname), polite=False)
    page = next(iter((info.get('query') or {}).get('pages', {}).values()), {})
    ii = (page.get('imageinfo') or [None])[0]
    if not ii:
        return None
    meta = ii.get('extmetadata') or {}
    lic = (meta.get('LicenseShortName') or {}).get('value', '')
    if not COMMONS_OK.match(lic.strip()):
        return None
    artist = re.sub(r'<[^>]+>', '', (meta.get('Artist') or {}).get('value', '')).strip()
    code = 'cc0' if re.match(r'cc0|cc-zero|public|pd', lic, re.I) else ('cc-by-sa' if 'sa' in lic.lower() else 'cc-by')
    return {'src': 'commons', 'license': code, 'license_label': lic, 'by': artist or 'Wikimedia Commons',
            'page': ii.get('descriptionurl'), 'download': ii.get('thumburl') or ii.get('url')}


# ───────────────────────── images ─────────────────────────
def fetch_image(url):
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, hashlib.sha1(url.encode()).hexdigest() + '.img')
    if not os.path.exists(path):
        data = get(url, binary=True, polite=False)
        if not data:
            return None
        with open(path, 'wb') as f:
            f.write(data)
    with open(path, 'rb') as f:
        return f.read()


def to_jpeg(raw):
    im = ImageOps.exif_transpose(Image.open(io.BytesIO(raw)))
    im = im.convert('RGB')
    im.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'JPEG', quality=QUALITY, optimize=True, progressive=True)
    return buf.getvalue()


def write_if_changed(path, data):
    """Write bytes unless the file already holds them; True if it was written."""
    if os.path.exists(path):
        with open(path, 'rb') as f:
            if f.read() == data:
                return False
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'wb') as f:
        f.write(data)
    return True


def photo_dir(gid):
    return os.path.join(PHOTO_ROOT, gid)


def write_photos_js(gid, meta):
    """photos/<gid>/photos.js: credits for every photo in the folder plus the PHOTOS lookup the
    guide uses. The lookup is built from the folder's own path, so the guide's HTML never
    lists photos itself."""
    d = photo_dir(gid)
    keys = sorted(f[:-4] for f in os.listdir(d) if f.endswith('.jpg')) if os.path.isdir(d) else []
    lines = []
    for k in keys:
        with open(os.path.join(d, k + '.jpg'), 'rb') as f:
            v = hashlib.sha1(f.read()).hexdigest()[:8]
        m = {'v': v}
        m.update({x: meta[k][x] for x in ('by', 'license', 'license_label', 'page', 'src') if (meta.get(k) or {}).get(x)})
        lines.append(json.dumps(k) + ':' + json.dumps(m, separators=(',', ':'), ensure_ascii=False))
    js = ('/* Photos for ' + gid + '.html, written by tools/update_photos.py. Do not edit by hand:\n'
          '   change tools/photo_sources.json or the .jpg files and re-run the tool.\n'
          '   PHOTO_META[key]: v (content hash), by, license, page (source), src.\n'
          '   PHOTOS[key]: the image URL, photos/' + gid + '/<key>.jpg?v=<v>. */\n'
          'var PHOTO_META = {\n' + ',\n'.join(lines) + '\n};\n'
          'var PHOTOS = (function (dir, meta) {\n'
          '  var p = {};\n'
          "  for (var k in meta) p[k] = dir + k + '.jpg?v=' + meta[k].v;\n"
          '  return p;\n'
          '})(' + json.dumps('photos/' + gid + '/') + ', PHOTO_META);\n')
    write_if_changed(os.path.join(d, 'photos.js'), js.encode('utf-8'))
    return keys


def read_photos_js(gid):
    """PHOTO_META as last written (credits for photos kept without a manifest entry)."""
    p = os.path.join(photo_dir(gid), 'photos.js')
    if not os.path.exists(p):
        return {}
    text = open(p, encoding='utf-8').read()
    m = re.search(r'var PHOTO_META = (\{.*?\n\});', text, re.S)
    return json.loads(m.group(1)) if m else {}


def move_embedded_photos(path, text, gid):
    """Older guides carried their photos inline as base64 (`const PHOTOS = {...}` and
    `const PHOTO_META = {...}`). Save them as files and drop both from the page."""
    span = obj_span(text, 'PHOTOS')
    if not span:
        return text, {}
    ps, pe = span
    photos = json.loads(text[ps:pe])
    meta = {}
    ms = obj_span(text, 'PHOTO_META')
    if ms:
        meta = json.loads(text[ms[0]:ms[1]])
    for k, uri in photos.items():
        if not re.fullmatch(r'[\w-]+', k):
            raise SystemExit(f'{gid}: species key {k!r} is not usable as a file name')
        m = re.match(r'data:image/[\w+.-]+;base64,(.*)', uri or '', re.S)
        if m:
            write_if_changed(os.path.join(photo_dir(gid), k + '.jpg'), base64.b64decode(m.group(1)))
    # Remove the declarations (and the line each sat on).
    for name in ('PHOTO_META', 'PHOTOS'):
        span = obj_span(text, name)
        if not span:
            continue
        start = text.rfind('\n', 0, text.find('const ' + name)) + 1
        end = span[1] + (1 if text[span[1]:span[1] + 1] == ';' else 0)
        if text[end:end + 1] == '\n':
            end += 1
        text = text[:start] + text[end:]
    with open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(text)
    print(f'    moved {len(photos)} embedded photos to photos/{gid}/')
    return text, meta


# ───────────────────────── main ─────────────────────────
def pick_for(species, ancestor, keep):
    """species: {key: {sci,...}} needing a pick. Returns {key: pick}."""
    # Insects' eggs, caterpillars and pupae look nothing like the adults the keys describe, so
    # for insect guides a curated photo known to show an adult is preferred. (For vertebrates
    # that preference only pulls in weaker photos, e.g. a habitat shot from an adult record.)
    if not species:
        return {}
    insects = bool(ancestor) and INSECTA in (get(f'{API}/taxa/{ancestor}?fields=(ancestor_ids:!t)')
                                              .get('results') or [{}])[0].get('ancestor_ids', [])
    ids = {}
    for k, sp in species.items():
        tid = (keep.get(k) or {}).get('taxon_id') or resolve_taxon(sp['sci'], ancestor)
        if tid:
            ids[k] = tid
        else:
            print(f'    ! no iNaturalist taxon for {k} ({sp["sci"]})')
    taxa = taxon_photos(sorted(set(ids.values())))
    picks = {}
    for k, sp in species.items():
        tid = ids.get(k)
        t = taxa.get(tid) or {}
        p = None
        if tid:
            # Curators sometimes feature a caterpillar, tadpole, egg or a specimen. Photos of
            # observations annotated with a non-adult life stage, or as dead, are skipped.
            bad = not_typical_photo_ids(tid) | set((keep.get(k) or {}).get('exclude') or [])
            curated = t.get('photos') or []
            adult_ids = annotated_photo_ids(tid, 'term_id=1&term_value_id=2') if insects else frozenset()
            p = best_curated([ph for ph in curated if ph['id'] not in bad], tid, adult_ids)
            if not p:
                adults = top_observations(tid, adult=True)
                p = (best_observation(tid, adults) if adults else None) or best_curated(curated, tid) or best_observation(tid)                     or best_observation(tid, top_observations(tid, research=False))
        p = p or best_commons(sp['sci'], t.get('wikipedia_url'))
        if p:
            p['sci'] = sp['sci']
            if (keep.get(k) or {}).get('exclude'):
                p['exclude'] = keep[k]['exclude']
            picks[k] = p
        else:
            print(f'    ! no reusable photo anywhere for {k} ({sp["sci"]})')
    return picks


def pin_photo(sp, entry, photo_id, ancestor):
    """Record a hand-chosen iNaturalist photo. iNaturalist has no look-up by photo id, so it is
    found among the species' curated photos and its most-favorited observations."""
    tid = (entry or {}).get('taxon_id') or resolve_taxon(sp['sci'], ancestor)
    curated = taxon_photos([tid]).get(tid, {}).get('photos') or []
    hit = next((inat_pick(ph, tid, 'inat-taxon') for ph in curated if ph['id'] == photo_id), None)
    for research in (True, False):
        for o in ([] if hit else top_observations(tid, per_page=200, research=research)):
            ph = next((x for x in o.get('photos') or [] if x['id'] == photo_id), None)
            if ph:
                u = o.get('user') or {}
                hit = inat_pick(ph, tid, 'inat-observation', obs_id=o['id'], by=credit_name(ph) or u.get('name') or u.get('login'))
                break
    if not hit or hit['license'] not in USABLE:
        raise SystemExit(f'photo {photo_id} is not a reusable photo of {sp["sci"]} that this tool can find')
    hit.update(sci=sp['sci'], pinned=True)
    if (entry or {}).get('exclude'):
        hit['exclude'] = entry['exclude']
    return hit


def process(path, manifest, refresh, only_species=None, pins=None):
    text = open(path, encoding='utf-8').read()
    cfg = guide_config(text)
    gid = os.path.splitext(os.path.basename(path))[0]
    text, embedded_meta = move_embedded_photos(path, text, gid)
    old_meta = {**embedded_meta, **read_photos_js(gid)}
    species = js_object(text[slice(*obj_span(text, 'SPECIES'))])
    bad_keys = [k for k in species if not re.fullmatch(r'[\w-]+', k)]
    if bad_keys:
        raise SystemExit(f'{gid}: species keys must be letters, digits, _ or - (they name the photo files): {bad_keys}')
    entries = manifest.setdefault(gid, {})

    need = {k: sp for k, sp in species.items()
            if sp.get('sci') and not (entries.get(k) or {}).get('pinned')
            and (k in only_species if only_species else (refresh or k not in entries))}
    print(f'{gid}: {len(species)} species, picking {len(need)}')
    for k, photo_id in (pins or {}).items():
        entries[k] = pin_photo(species[k], entries.get(k), photo_id, cfg.get('ancestor'))
        need.pop(k, None)
    entries.update(pick_for(need, cfg.get('ancestor'), entries))

    # Photos already in the folder without an entry (extra key-illustration photos, or files
    # added by hand) are kept with whatever credit they had.
    meta, changed = dict(old_meta), 0
    for k in species:
        e = entries.get(k)
        if not e:
            continue
        dest = os.path.join(photo_dir(gid), k + '.jpg')
        if e.get('download'):
            raw = fetch_image(e['download'])
            if not raw:
                print(f'    ! could not download {e["download"]}')
                continue
            changed += write_if_changed(dest, to_jpeg(raw))
        elif not os.path.exists(dest):
            print(f'    ! {k}: entry has no "download" and photos/{gid}/{k}.jpg does not exist')
            continue
        meta[k] = {x: e[x] for x in ('by', 'license', 'license_label', 'page', 'src') if e.get(x)}

    have = set(write_photos_js(gid, meta))
    missing = [k for k in species if k not in have]
    if missing:
        print('    ! still without a photo:', ', '.join(missing))
    print(f'    {changed} photos changed; {len(have)} photos in photos/{gid}/')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--refresh', action='store_true', help='re-pick photos that are not pinned')
    ap.add_argument('--only', help='only guides whose file name contains this text')
    ap.add_argument('--species', help='re-pick only these species keys (comma-separated)')
    ap.add_argument('--pin', action='append', default=[], metavar='KEY=PHOTO_ID',
                    help='use this iNaturalist photo for a species and keep it (with --only)')
    args = ap.parse_args()
    manifest = json.load(open(MANIFEST, encoding='utf-8')) if os.path.exists(MANIFEST) else {}
    guides = sorted(glob.glob(os.path.join(ROOT, 'Louisiana*IdentificationKey.html')))
    if args.only:
        guides = [g for g in guides if args.only.lower() in os.path.basename(g).lower()]
    for g in guides:
        pins = dict((k, int(v)) for k, v in (x.split('=') for x in args.pin))
        process(g, manifest, args.refresh, set(args.species.split(',')) if args.species else None, pins)
        with open(MANIFEST, 'w', encoding='utf-8', newline='\n') as f:   # saved after each guide
            json.dump(manifest, f, indent=1, ensure_ascii=False, sort_keys=True)
            f.write('\n')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
