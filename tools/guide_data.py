"""Read, write and check the guide datasets in data/<GuideId>.js.

Each guide page is built in the browser by shared/guide-app.js from one dataset file. The file
is JSON wrapped as `window.GUIDE_DATA = {...};` so the guide still opens straight from disk
(browsers refuse to fetch() local .json files). GUIDES.md describes every field.

    python tools/guide_data.py            # check every dataset, print problems
    python tools/guide_data.py --format   # also rewrite them in the standard layout
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, 'data')
PREFIX = 'window.GUIDE_DATA = '

# Order of the top-level fields when a dataset is written out.
FIELDS = ['id', 'pageTitle', 'description', 'title', 'subtitle', 'tabLabel', 'introTitle', 'intro',
          'introNote', 'galleryNote', 'filters', 'againLabel', 'footer', 'headerPattern', 'soundLabel',
          'inaturalist', 'resources', 'card', 'seasonal', 'seasonUpdated', 'monthBaseline', 'species', 'key']
SPECIES_FIELDS = ['name', 'sci', 'family', 'length', 'features', 'habitats', 'note', 'groups', 'venomous',
                  'introduced', 'season', 'aka', 'records', 'months', 'taxonId', 'ebird', 'bugguide', 'status', 'wiki']
REQUIRED = ['id', 'title', 'species', 'key']
SPECIES_REQUIRED = ['name', 'sci']
KEY_RE = re.compile(r'[A-Za-z0-9_-]+')


def path_for(gid):
    return os.path.join(DATA_DIR, gid + '.js')


def all_ids():
    return sorted(f[:-3] for f in os.listdir(DATA_DIR) if f.endswith('.js')) if os.path.isdir(DATA_DIR) else []


def load(gid_or_path):
    p = gid_or_path if os.path.sep in gid_or_path or gid_or_path.endswith('.js') else path_for(gid_or_path)
    text = open(p, encoding='utf-8').read()
    i = text.index(PREFIX) + len(PREFIX)
    j = text.rindex(';')
    try:
        return json.loads(text[i:j])
    except json.JSONDecodeError as e:
        line = text[:i].count('\n') + e.lineno
        raise SystemExit(f'{os.path.basename(p)} line {line}: {e.msg} (the dataset must be valid JSON)')


def _ordered(d, order):
    return {k: d[k] for k in order if k in d} | {k: v for k, v in d.items() if k not in order}


def _dump(v, indent, inline_children=False, width=110):
    pad, sub = ' ' * indent, ' ' * (indent + 2)
    flat = json.dumps(v, ensure_ascii=False)
    if not isinstance(v, (dict, list)) or not v or (len(flat) + indent <= width and not inline_children):
        return flat
    if isinstance(v, list):
        if inline_children:
            items = [json.dumps(x, ensure_ascii=False) for x in v]
        else:
            items = [_dump(x, indent + 2) for x in v]
        return '[\n' + ',\n'.join(sub + x for x in items) + '\n' + pad + ']'
    items = []
    for k, x in v.items():
        items.append(sub + json.dumps(k, ensure_ascii=False) + ': ' + _dump(x, indent + 2, inline_children=k in ('choices', 'filters')))
    return '{\n' + ',\n'.join(items) + '\n' + pad + '}'


def dumps(data):
    data = _ordered(data, FIELDS)
    data['species'] = {k: _ordered(sp, SPECIES_FIELDS) for k, sp in data.get('species', {}).items()}
    data['key'] = {k: _ordered(n, ['q', 'tip', 'choices']) for k, n in data.get('key', {}).items()}
    return _dump(data, 0)


def save(data):
    gid = data['id']
    header = ('/* ' + data.get('title', gid) + ': the dataset ' + gid + '.html is built from.\n'
              '   Edit this file to change the guide (fields: GUIDES.md), then run\n'
              '   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay\n'
              '   valid JSON. */\n')
    os.makedirs(DATA_DIR, exist_ok=True)
    text = header + PREFIX + dumps(data) + ';\n'
    p = path_for(gid)
    old = open(p, encoding='utf-8').read() if os.path.exists(p) else None
    if text != old:
        with open(p, 'w', encoding='utf-8', newline='\n') as f:
            f.write(text)
        return True
    return False


# Link ids a dataset may list in "resources"; must match RESOURCES in shared/guide-app.js.
RESOURCE_IDS = {'ebird', 'ebirdmap', 'bugguidela', 'allaboutbirds', 'macaulay', 'bugguide', 'bamona', 'amphibiaweb',
                'reptiledb', 'adw'}


def _twelve(v):
    return isinstance(v, list) and len(v) == 12 and all(isinstance(x, int) and x >= 0 for x in v)


def problems(data):
    """Everything that would break or mislead in the built guide."""
    out = []
    for f in REQUIRED:
        if not data.get(f):
            out.append(f'missing "{f}"')
    species, key = data.get('species') or {}, data.get('key') or {}
    for k, sp in species.items():
        if not KEY_RE.fullmatch(k):
            out.append(f'species key "{k}": use only letters, digits, _ or - (it names the photo file)')
        for f in SPECIES_REQUIRED:
            if not sp.get(f):
                out.append(f'species "{k}": missing "{f}"')
        for f in ('features', 'habitats', 'groups'):
            if f in sp and not isinstance(sp[f], list):
                out.append(f'species "{k}": "{f}" must be a list')
        if 'months' in sp and not _twelve(sp['months']):
            out.append(f'species "{k}": "months" must be 12 record counts, January first')
    if 'monthBaseline' in data and not _twelve(data['monthBaseline']):
        out.append('"monthBaseline" must be 12 record counts, January first')
    res = data.get('resources')
    if res is not None and (not isinstance(res, list) or set(res) - RESOURCE_IDS):
        out.append('"resources" must be a list of: ' + ', '.join(sorted(RESOURCE_IDS)))
    if key and 'root' not in key:
        out.append('key: the first question must be called "root"')
    leaves = set()
    for nid, n in key.items():
        if not n.get('q'):
            out.append(f'key "{nid}": missing "q" (the question)')
        ch = n.get('choices') or []
        if len(ch) < 2:
            out.append(f'key "{nid}": needs at least 2 choices')
        if len(ch) > 8:
            out.append(f'key "{nid}": at most 8 choices')
        for i, c in enumerate(ch):
            where = f'key "{nid}" choice {i + 1}'
            if not c.get('text'):
                out.append(where + ': missing "text"')
            if ('next' in c) == ('species' in c):
                out.append(where + ': give either "next" (another question) or "species" (the answer)')
            if 'next' in c and c['next'] not in key:
                out.append(where + f': "next" points to unknown question "{c["next"]}"')
            if 'species' in c:
                if c['species'] not in species:
                    out.append(where + f': unknown species "{c["species"]}"')
                leaves.add(c['species'])
            if c.get('photo') and c['photo'] not in species:
                out.append(where + f': "photo" is not a species key: "{c["photo"]}"')
    if key:
        seen, todo = set(), ['root']
        while todo:
            n = todo.pop()
            if n in seen or n not in key:
                continue
            seen.add(n)
            todo += [c['next'] for c in key[n].get('choices') or [] if 'next' in c]
        for nid in key:
            if nid not in seen:
                out.append(f'key "{nid}": no choice leads to this question')
        for k in species:
            if k not in leaves:
                out.append(f'species "{k}": the key never reaches it')
    groups = {g for sp in species.values() for g in sp.get('groups') or []}
    for f in data.get('filters') or []:
        if f.get('group') not in groups:
            out.append(f'filter "{f.get("label")}": no species has group "{f.get("group")}"')
    card = data.get('card') or {}
    if card.get('cover') and card['cover'] not in species:
        out.append(f'card cover "{card["cover"]}" is not a species key')
    return out


def main():
    fmt = '--format' in sys.argv
    bad = 0
    for gid in all_ids():
        d = load(gid)
        if d.get('id') != gid:
            print(f'{gid}: "id" must be "{gid}" (the file name)')
            bad += 1
        ps = problems(d)
        for p in ps:
            print(f'{gid}: {p}')
        bad += len(ps)
        if fmt and save(d):
            print(f'{gid}: reformatted')
    print('OK' if not bad else f'{bad} problem(s)')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    sys.exit(main())
