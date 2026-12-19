"""Add month-by-month Louisiana records to the guides where the time of year helps with an ID.

    python tools/update_seasonality.py                 # every guide with "seasonal": true
    python tools/update_seasonality.py --only Bird     # guides whose id contains "Bird"
    python tools/update_seasonality.py --refresh       # fetch again even if already filled in

For each species it asks iNaturalist how many research-grade Louisiana observations there are
in each month (all years together), and saves the 12 numbers in the dataset as "months"
(January first). It also saves "monthBaseline": the same 12 numbers for every Louisiana
record of any species, a measure of how many people are out observing each month. The page
divides one by the other, so a species doesn't look "commoner in spring" just because more
people go out observing in spring. (The guide's own group would be the wrong yardstick for
insects: so few butterflies are about in winter that the odd winter record would look like a
peak.)

Which guides get it: set "seasonal": true in a dataset (see GUIDES.md), then run this tool and
python tools/sync_shared.py. Species are matched by scientific name, the same way the page's
live record counts and "Louisiana observations" links do. That way iNaturalist follows renames and
splits (e.g. "Larus argentatus" also finds the American Herring Gull, now split from it).
About one request a second, so a 130-species guide takes a couple of minutes.
"""
import argparse
import datetime
import os
import sys
import urllib.parse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import guide_data  # noqa: E402
from update_photos import get  # noqa: E402

API_V1 = 'https://api.inaturalist.org/v1'


def monthly(place_id, taxon_id=None, sci=None):
    who = {'taxon_id': taxon_id} if taxon_id else {'taxon_name': sci} if sci else {}
    q = urllib.parse.urlencode({**who, 'place_id': place_id, 'quality_grade': 'research',
                                'date_field': 'observed', 'interval': 'month_of_year'})
    res = (get(f'{API_V1}/observations/histogram?{q}').get('results') or {}).get('month_of_year') or {}
    return [int(res.get(str(m), 0)) for m in range(1, 13)]


_baselines = {}
def baseline(place_id):
    """All research-grade records in the place per month, any species (fetched once per run)."""
    if place_id not in _baselines:
        _baselines[place_id] = monthly(place_id)
    return _baselines[place_id]


def process(gid, refresh):
    data = guide_data.load(gid)
    nat = data.get('inaturalist') or {}
    ancestor, place = nat.get('ancestor'), nat.get('placeId') or 27
    if not ancestor:
        print(f'{gid}: no "inaturalist": {{"ancestor": ...}} in the dataset; skipped')
        return
    species = data.get('species') or {}
    todo = [k for k, sp in species.items() if refresh or len(sp.get('months') or []) != 12]
    print(f'{gid}: {len(todo)} of {len(species)} species to fetch')
    if refresh or len(data.get('monthBaseline') or []) != 12 or todo:
        data['monthBaseline'] = baseline(place)
    for k in todo:
        species[k]['months'] = monthly(place, sci=species[k]['sci'])
    if todo:
        data['seasonUpdated'] = datetime.date.today().isoformat()
    if guide_data.save(data):
        print(f'{gid}: saved')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--only', help='only guides whose id contains this text')
    ap.add_argument('--refresh', action='store_true', help='fetch every species again')
    a = ap.parse_args()
    gids = [g for g in guide_data.all_ids() if not a.only or a.only.lower() in g.lower()]
    picked = [g for g in gids if guide_data.load(g).get('seasonal')]
    if not picked:
        raise SystemExit('no guide with "seasonal": true' + (f' matches "{a.only}"' if a.only else ''))
    for gid in picked:
        process(gid, a.refresh)
    print('Next: python tools/sync_shared.py')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
