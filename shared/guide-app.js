/* The identification-key application. Every guide page is the same shell (written by
   tools/sync_shared.py) and loads, in order:

     data/<Guide>.js          window.GUIDE_DATA: the guide's text, species and key (see GUIDES.md)
     photos/<Guide>/photos.js PHOTOS, PHOTO_META (written by tools/update_photos.py; optional)
     shared/guide-app.js      this file: turns GUIDE_DATA into the page
     shared/guide.js          site-wide extras (search, live photos and counts, keyboard, ...)

   This file renders the page into <div id="nd-app"> from the <template> elements in
   shared/guide-templates.html (copied into every page), and defines the globals guide.js builds
   on: SPECIES, KEY, KEY_PHOTOS, OBS, AUDIO, history, currentNode, galleryBuilt, fcBuilt,
   TOTAL_OBS, PICKER_SORTS ... Change behaviour here once and every guide gets it. */

var GUIDE = window.GUIDE_DATA || {};
var PHOTOS = window.PHOTOS || {};          // guide.js fills in species that have no photo yet
var PHOTO_META = window.PHOTO_META || {};

window.ND_GUIDE = {
  id: GUIDE.id,
  ancestor: (GUIDE.inaturalist || {}).ancestor,
  placeId: (GUIDE.inaturalist || {}).placeId || 27,
  soundLabel: GUIDE.soundLabel || 'Play Sound'
};
var PLACE_ID = window.ND_GUIDE.placeId;
var SOUND_LABEL = window.ND_GUIDE.soundLabel;

/* ── Data the rest of the app works from ── */
var SPECIES = GUIDE.species || {};
var OBS = {};
Object.keys(SPECIES).forEach(function (k) { OBS[k] = SPECIES[k].records || 0; });
var AUDIO = {};

// The dataset lists each question's choices; the app addresses them by letter (a, b, c ...).
var LETTERS = 'abcdefgh';
var KEY = {}, KEY_PHOTOS = {};
Object.keys(GUIDE.key || {}).forEach(function (id) {
  var n = GUIDE.key[id], node = { q: n.q, tip: n.tip || '' }, photos = {};
  (n.choices || []).forEach(function (c, i) {
    var L = LETTERS[i];
    node[L] = c.species ? { text: c.text, result: c.species } : { text: c.text, next: c.next };
    if (c.photo) photos[L] = c.photo;
  });
  KEY[id] = node;
  KEY_PHOTOS[id] = photos;
});
function choiceLetters(nodeId) {
  var n = KEY[nodeId];
  return n ? LETTERS.split('').filter(function (L) { return n[L]; }) : [];
}

let history = [];
let currentNode = 'root';
let galleryBuilt = false;
let fcBuilt = false;
let TOTAL_OBS = Object.values(OBS).reduce(function (s, n) { return s + n; }, 0);
let pickerKey = null;
let pickerSortIdx = 0;

const PICKER_SORTS = [
  {label:'Most Favorited',  desc:'Top-voted research-grade',
   params:'quality_grade=research&order_by=votes&order=desc'},
  {label:'Most Voted On',   desc:'Highest community engagement',
   params:'quality_grade=any&order_by=votes&order=desc'},
  {label:'Most Recent',     desc:'Latest field observations',
   params:'quality_grade=research&order_by=observed_on&order=desc'},
  {label:'Most Data',       desc:'Best-documented records',
   params:'quality_grade=research&order_by=votes&order=desc&has[]=notes&identified=true'}
];
const PP_LICENSES = ['cc0','cc-by','cc-by-sa','cc-by-nc','cc-by-nc-sa'];

/* ════════════════ TEMPLATES ════════════════ */
// All markup lives in <template> elements: shared/guide-templates.html, which
// tools/sync_shared.py copies into every guide page. render() clones one and fills it in from
// a plain object (data-text, data-html, data-show, data-attr, data-class: see that file).
function render(id, data) {
  var t = document.getElementById(id);
  if (!t) throw new Error('This page has no <template id="' + id + '">: rebuild it with python tools/sync_shared.py');
  var frag = t.content.cloneNode(true), d = data || {};
  var val = function (k) { return d[k] == null ? '' : d[k]; };
  // Drop the template file's comments and line-break indentation (but keep single spaces).
  var walk = document.createTreeWalker(frag, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_COMMENT), drop = [];
  while (walk.nextNode()) { var n = walk.currentNode; if (n.nodeType === 8 || /^\s*\n\s*$/.test(n.data)) drop.push(n); }
  drop.forEach(function (n) { n.remove(); });
  frag.querySelectorAll('[data-show]').forEach(function (el) {
    var k = el.dataset.show, not = k.charAt(0) === '!', v = d[not ? k.slice(1) : k];
    if (not ? v : !v) el.remove(); else el.removeAttribute('data-show');
  });
  frag.querySelectorAll('[data-attr]').forEach(function (el) {
    el.dataset.attr.split(/\s+/).forEach(function (pair) {
      var i = pair.indexOf('='), v = d[pair.slice(i + 1)];
      if (v != null && v !== false && v !== '') el.setAttribute(pair.slice(0, i), v);
    });
    el.removeAttribute('data-attr');
  });
  frag.querySelectorAll('[data-class]').forEach(function (el) {
    String(val(el.dataset.class)).split(/\s+/).forEach(function (c) { if (c) el.classList.add(c); });
    el.removeAttribute('data-class');
  });
  frag.querySelectorAll('[data-text]').forEach(function (el) { el.textContent = val(el.dataset.text); el.removeAttribute('data-text'); });
  frag.querySelectorAll('[data-html]').forEach(function (el) { el.innerHTML = val(el.dataset.html); el.removeAttribute('data-html'); });
  return frag;
}
// A template with a single top-level element, as that element.
function one(id, data) { return render(id, data).firstElementChild; }
// The element a template marks data-slot="name", for adding repeated pieces to.
function slot(root, name) {
  var el = root.querySelector('[data-slot="' + name + '"]');
  if (el) el.removeAttribute('data-slot');
  return el;
}

/* ════════════════ PAGE ════════════════ */
function renderPage() {
  var g = GUIDE, n = Object.keys(SPECIES).length;
  var page = render('t-page', {
    count: n, title: g.title, subtitle: g.subtitle, tabLabel: g.tabLabel || 'Key Out a Species',
    introTitle: g.introTitle || 'Identify Your Species', intro: g.intro, introNote: g.introNote,
    galleryNote: g.galleryNote || 'click any card for full details', footer: g.footer
  });
  ['sort-keynav', 'sort-gallery'].forEach(function (name) {
    var sel = slot(page, name);
    PICKER_SORTS.forEach(function (s) { sel.add(new Option(s.label, s.params)); });
  });
  var bar = slot(page, 'filters'), after = bar.querySelector('.refresh-inat-btn');
  (g.filters || []).forEach(function (f) { bar.insertBefore(one('t-filter-btn', { group: f.group, label: f.label }), after); });
  if (seasonalKey()) bar.insertBefore(one('t-filter-btn', {
    group: '__now', cls: 'filter-season', title: 'Species in season or at their peak this month',
    label: 'In season now (' + MONTH_NAMES[NOW_MONTH] + ')'
  }), after);
  var sorts = slot(page, 'picker-sorts');
  PICKER_SORTS.forEach(function (s, i) {
    sorts.appendChild(one('t-picker-sort-btn', { index: i, cls: i ? '' : 'active', label: s.label.replace('Voted On', 'Voted') }));
  });

  document.body.classList.add('nd-pattern-' + (g.headerPattern || 'waves'));
  var app = document.getElementById('nd-app');
  app.textContent = '';
  app.appendChild(page);

  document.querySelectorAll('.tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
      document.querySelectorAll('.panel').forEach(function (p) { p.classList.remove('active'); });
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
      if (btn.dataset.tab === 'gallery') buildGallery();
      if (btn.dataset.tab === 'flowchart' && !fcBuilt) buildFlowchart();
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeModal(); closePhotoLb(); stopAudio(); } });
  document.getElementById('audio-player').onended = stopAudio;
}

/* ════════════════ KEY ════════════════ */
function startKey() {
  history = [];
  currentNode = 'root';
  document.getElementById('key-intro').style.display = 'none';
  document.getElementById('key-result').style.display = 'none';
  document.getElementById('key-step').style.display = 'block';
  renderStep('root');
}

function rarity(obs) {
  if (!obs) return {label:'Records unavailable', cls:'rc-unknown'};
  if (obs >= 1000) return {label:'Very common',  cls:'rc-vcommon'};
  if (obs >= 200)  return {label:'Common',        cls:'rc-common'};
  if (obs >= 50)   return {label:'Uncommon',      cls:'rc-uncommon'};
  if (obs >= 10)   return {label:'Rare',          cls:'rc-rare'};
  return               {label:'Very rare',         cls:'rc-vrare'};
}

/* ════════════════ SEASON ════════════════ */
// Guides with "seasonal": true carry each species' Louisiana records per month ("months",
// January first) and the same for the whole group ("monthBaseline"), written by
// tools/update_seasonality.py. Dividing one by the other removes observer effort (far more
// people are out in April than in January), so the chart shows when the species itself is
// around. Levels are relative to the species' own best month.
var MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
var NOW_MONTH = new Date().getMonth();
var MIN_SEASON_RECORDS = 20;   // fewer than this and no season is claimed
var SEASON_LEVELS = [          // [lowest share of the peak, label, class]
  [0.6,  'Peak season',  'rc-vcommon'],
  [0.25, 'In season',    'rc-common'],
  [0.08, 'Scarce',       'rc-uncommon'],
  [1e-9, 'Rare',         'rc-rare'],
  [0,    'Not recorded', 'rc-vrare']
];
var _seasonCache = {};
function seasonOf(spId) {
  if (!GUIDE.seasonal) return null;
  if (spId in _seasonCache) return _seasonCache[spId];
  var sp = SPECIES[spId] || {}, m = sp.months, base = GUIDE.monthBaseline;
  var out = null;
  if (m && m.length === 12) {
    var total = m.reduce(function (a, b) { return a + b; }, 0);
    if (total < MIN_SEASON_RECORDS) out = { few: true, total: total };
    else {
      var r = m.map(function (x, i) { return base && base[i] ? x / base[i] : x; });
      var max = Math.max.apply(null, r) || 1;
      out = { total: total, rel: r.map(function (x) { return x / max; }),
              share: m.map(function (x) { return x / total; }) };
    }
  }
  return (_seasonCache[spId] = out);
}
function seasonLevel(rel) {
  for (var i = 0; i < SEASON_LEVELS.length; i++) if (rel >= SEASON_LEVELS[i][0]) return { label: SEASON_LEVELS[i][1], cls: SEASON_LEVELS[i][2] };
  return { label: SEASON_LEVELS[4][1], cls: SEASON_LEVELS[4][2] };
}
function inSeasonNow(spId) { var s = seasonOf(spId); return !!(s && s.rel && s.rel[NOW_MONTH] >= 0.25); }
// Month runs where rel >= min, wrapping round the year: "Nov–Feb", "Apr–May, Sep".
function monthRuns(rel, min) {
  var on = rel.map(function (x) { return x >= min; });
  if (on.every(Boolean)) return 'all year';
  var start = on.indexOf(false), runs = [], cur = null;
  for (var j = 1; j <= 12; j++) {
    var i = (start + j) % 12;
    if (on[i]) { if (cur) cur[1] = i; else cur = [i, i]; }
    else if (cur) { runs.push(cur); cur = null; }
  }
  if (cur) runs.push(cur);
  var ab = function (i) { return MONTH_NAMES[i].slice(0, 3); };
  return runs.map(function (x) { return x[0] === x[1] ? ab(x[0]) : ab(x[0]) + '–' + ab(x[1]); }).join(', ');
}
function seasonChart(spId) {
  var s = seasonOf(spId);
  if (!s) return null;
  if (s.few) return one('t-season-few', {
    foot: (s.total ? 'Only ' + s.total + ' dated research-grade Louisiana record' + (s.total === 1 ? '' : 's') : 'No research-grade Louisiana records')
      + ' on iNaturalist: too few to show a season.'
  });
  var lv = seasonLevel(s.rel[NOW_MONTH]), peak = monthRuns(s.rel, 0.6), around = monthRuns(s.rel, 0.08);
  var chart = one('t-season-chart', {
    cls: lv.cls, now: MONTH_NAMES[NOW_MONTH] + ': ' + lv.label,
    foot: (peak === 'all year' ? 'Seen all year' : 'Most often seen ' + peak
      + (around === 'all year' ? '; some records in every month' : around ? '; recorded ' + around : ''))
      + '. From ' + s.total.toLocaleString() + ' research-grade iNaturalist records, adjusted for how many people are out observing each month.'
  });
  var bars = slot(chart, 'bars');
  s.rel.forEach(function (x, i) {
    var l = seasonLevel(x), pct = Math.round(s.share[i] * 100);
    bars.appendChild(one('t-season-bar', {
      cls: i === NOW_MONTH ? 'now' : '', level: l.cls, initial: MONTH_NAMES[i].charAt(0),
      title: MONTH_NAMES[i] + ': ' + l.label.toLowerCase() + ' (' + (pct || (x > 0 ? '<1' : 0)) + '% of its records)',
      style: 'height:' + Math.max(x > 0 ? 6 : 0, Math.round(x * 100)) + '%'
    }));
  });
  return chart;
}
// The gallery card's small chart and this month's level (two elements, as a fragment).
function seasonMini(spId) {
  var s = seasonOf(spId);
  if (!s || s.few) return null;
  var lv = seasonLevel(s.rel[NOW_MONTH]);
  var frag = render('t-season-mini', { cls: lv.cls, now: MONTH_NAMES[NOW_MONTH].slice(0, 3) + ': ' + lv.label }), bars = slot(frag, 'bars');
  s.rel.forEach(function (x, i) {
    bars.appendChild(one('t-season-mini-bar', {
      cls: (i === NOW_MONTH ? 'now ' : '') + seasonLevel(x).cls,
      style: 'height:' + Math.max(x > 0 ? 10 : 0, Math.round(x * 100)) + '%'
    }));
  });
  return frag;
}
// Records expected this month: the year's records times the share that fall in this month.
// Species without enough data count as evenly spread over the year.
function obsThisMonth(spId) {
  var s = seasonOf(spId), obs = OBS[spId] || 0;
  return s && s.share ? obs * s.share[NOW_MONTH] : obs / 12;
}
function seasonalKey() { return !!GUIDE.seasonal && Object.keys(SPECIES).some(function (k) { var s = seasonOf(k); return s && s.share; }); }

function openPhotoLb(spId) {
  document.getElementById('photo-lb-img').src = PHOTOS[spId];
  document.getElementById('photo-lb-cap').textContent = SPECIES[spId].name + ' — ' + SPECIES[spId].sci;
  document.getElementById('photo-lb').classList.remove('hidden');
}
function closePhotoLb() { document.getElementById('photo-lb').classList.add('hidden'); }

function collectSpecies(nodeId) {
  var found = [];
  choiceLetters(nodeId).forEach(function (c) {
    var br = KEY[nodeId][c];
    if (br.result) found.push(br.result);
    else if (br.next) found.push.apply(found, collectSpecies(br.next));
  });
  return found;
}

function branchSpecies(nodeId, choice) {
  var br = KEY[nodeId][choice];
  if (!br) return [];
  if (br.result) return [br.result];
  if (br.next) return collectSpecies(br.next);
  return [];
}

function branchLikelihood(nodeId, choice) {
  var spp = branchSpecies(nodeId, choice);
  var seasonal = seasonalKey(), weight = seasonal ? obsThisMonth : function (sp) { return OBS[sp] || 0; };
  var total = spp.reduce(function (s, sp) { return s + weight(sp); }, 0);
  var all = seasonal ? Object.keys(SPECIES).reduce(function (s, sp) { return s + weight(sp); }, 0) : TOTAL_OBS;
  var pct = all > 0 ? total / all : 0;
  var label, cls;
  if      (pct >= 0.40) { label = 'Most likely';  cls = 'rc-vcommon';  }
  else if (pct >= 0.15) { label = 'Likely';        cls = 'rc-common';   }
  else if (pct >= 0.05) { label = 'Possible';      cls = 'rc-uncommon'; }
  else if (pct >= 0.01) { label = 'Less likely';   cls = 'rc-rare';     }
  else                  { label = 'Uncommon path'; cls = 'rc-vrare';    }
  return { label: label, cls: cls, total: total, pct: pct, count: spp.length, seasonal: seasonal };
}

function buildChoiceCard(choiceLetter, text, spId, nodeId) {
  var bl = branchLikelihood(nodeId, choiceLetter), photo = spId && PHOTOS[spId];
  var pctStr = (bl.pct >= 0.005 ? Math.round(bl.pct * 100) + '%' : '<1%') + ' of LA records'
    + (bl.seasonal ? ' in ' + MONTH_NAMES[NOW_MONTH] : '');
  return one('t-choice', {
    letter: choiceLetter, LETTER: choiceLetter.toUpperCase(), text: text,
    sp: spId, photo: photo, name: photo ? SPECIES[spId].name : '',
    cls: bl.cls, likelihood: bl.label + ' · ' + bl.count + ' species · ' + pctStr
  });
}

function renderStep(nodeId) {
  currentNode = nodeId;
  var node = KEY[nodeId], kp = KEY_PHOTOS[nodeId] || {};
  document.getElementById('q-text').textContent = node.q;
  document.getElementById('q-tip').textContent = node.tip;
  var wrap = document.getElementById('choices-wrap');
  wrap.textContent = '';
  choiceLetters(nodeId).forEach(function (L) { wrap.appendChild(buildChoiceCard(L, node[L].text, kp[L] || node[L].result, nodeId)); });
  document.getElementById('key-step-num').textContent = 'Step ' + (history.length + 1);

  var trailEl = document.getElementById('key-trail');
  if (history.length === 0) { trailEl.style.display = 'none'; return; }
  trailEl.style.display = 'flex';
  trailEl.textContent = '';
  history.forEach(function (h, i) {
    var label = KEY[h.node][h.choice].text;
    if (i) trailEl.appendChild(one('t-trail-sep'));
    trailEl.appendChild(one('t-trail-item', { text: label.length > 40 ? label.substring(0, 38) + '…' : label }));
  });
}

function choose(choice) {
  var branch = KEY[currentNode][choice];
  history.push({ node: currentNode, choice: choice });
  if (branch.result) showResult(branch.result);
  else renderStep(branch.next);
}

function goBack() {
  if (history.length === 0) {
    document.getElementById('key-step').style.display = 'none';
    document.getElementById('key-intro').style.display = 'block';
    return;
  }
  var last = history.pop();
  renderStep(last.node);
  document.getElementById('key-result').style.display = 'none';
  document.getElementById('key-step').style.display = 'block';
}

function showResult(spId) {
  document.getElementById('key-step').style.display = 'none';
  var el = document.getElementById('key-result');
  el.style.display = 'block';
  el.textContent = '';
  el.appendChild(buildResult(spId, true));
}

/* ════════════════ SPECIES CARD ════════════════ */
// Badge and colour: species with "venomous" set get venomous / non-venomous, the rest native / introduced.
function statusOf(sp) {
  if (sp.venomous === true)  return { cls: 'v',  label: '⚠ Venomous',   note: 'v-note' };
  if (sp.venomous === false) return { cls: 'nv', label: 'Non-Venomous', note: 'safe-note' };
  if (sp.introduced)         return { cls: 'inv', label: 'Introduced',  note: 'inv-note' };
  return { cls: 'native', label: 'Native', note: '' };
}
function inatObsURL(sp) {
  return 'https://www.inaturalist.org/observations?taxon_name=' + encodeURIComponent(sp.sci) + '&place_id=' + PLACE_ID + '&quality_grade=research';
}
function soundLabel(spId, short) {
  return SOUND_LABEL + (AUDIO[spId] ? '' : short ? ' (internet)' : ' (needs internet)');
}

// The species card as an element (shared/guide.js wraps this to add similar species, links
// and the photo credit). buildResultHTML() is the same card as HTML.
function buildResult(spId, fromKey) {
  var sp = SPECIES[spId], st = statusOf(sp), obs = OBS[spId] || 0, r = rarity(obs);
  var card = one('t-result', {
    sp: spId, photo: PHOTOS[spId], name: sp.name, sci: sp.sci, aka: sp.aka, season: sp.season, length: sp.length,
    statusCls: st.cls, badge: st.label + (sp.family ? ' · ' + sp.family : ''),
    credit: 'Photo: ' + (sp.by || 'unknown') + ' · iNaturalist · CC BY-NC',
    rarityCls: r.cls, rarity: r.label + (obs > 0 ? ' · ' + obs.toLocaleString() + ' research-grade Louisiana records' : ''),
    inatUrl: inatObsURL(sp), fromKey: fromKey, againLabel: GUIDE.againLabel || 'Key Another Species', soundLabel: soundLabel(spId, false)
  });
  var feats = slot(card, 'feats');
  (sp.features || []).forEach(function (f) { feats.appendChild(one('t-feature', { html: f })); });
  var bottom = slot(card, 'bottom'), credit = bottom.firstElementChild;
  (sp.habitats || []).forEach(function (h) { bottom.insertBefore(one('t-tag', { text: h }), credit); });
  if (sp.note) bottom.insertBefore(one('t-note', { cls: st.note, html: sp.note }), credit);
  var chart = seasonChart(spId);
  if (chart) bottom.insertBefore(chart, credit);
  card.insertBefore(speciesInfo(spId), card.querySelector('.result-actions'));
  return card;
}
function buildResultHTML(spId, fromKey) { return buildResult(spId, fromKey).outerHTML; }

/* ════════════════ REFERENCE INFORMATION AND LINKS ════════════════ */
// Links on every species card. Every guide gets iNaturalist and Wikipedia (the card already
// links to the Louisiana observations);
// a dataset's "resources" adds the ones that suit its group (see GUIDES.md). taxonId, ebird
// and wiki come from tools/update_species_info.py.
function sciParts(sp) { var p = String(sp.sci).split(/\s+/); return { genus: p[0], species: p[1] || '' }; }
var RESOURCES = {
  inaturalist: { label: 'iNaturalist', title: 'Species page: photos, range map and similar species',
    url: function (sp) { return sp.taxonId ? 'https://www.inaturalist.org/taxa/' + sp.taxonId : 'https://www.inaturalist.org/taxa/search?q=' + encodeURIComponent(sp.sci); } },
  wikipedia: { label: 'Wikipedia', title: 'Encyclopedia article',
    url: function (sp) { return sp.wiki && sp.wiki.url || 'https://en.wikipedia.org/wiki/Special:Search?search=' + encodeURIComponent(sp.sci); } },
  ebird: { label: 'eBird', title: 'eBird species page for Louisiana: recent sightings, hotspots and when it is seen',
    url: function (sp) { return sp.ebird ? 'https://ebird.org/species/' + sp.ebird + '/US-LA' : null; } },
  ebirdmap: { label: 'eBird: Louisiana sightings', title: 'Map of every eBird sighting in Louisiana',
    url: function (sp) { return sp.ebird ? 'https://ebird.org/map/' + sp.ebird + '?env.minX=-94.05&env.minY=28.85&env.maxX=-88.75&env.maxY=33.05' : null; } },
  allaboutbirds: { label: 'All About Birds', title: 'Identification guide from the Cornell Lab of Ornithology',
    url: function (sp) { return 'https://www.allaboutbirds.org/guide/' + sp.name.replace(/['’]/g, '').replace(/\s+/g, '_') + '/id'; } },
  macaulay: { label: 'Macaulay Library', title: 'Top-rated photos, sounds and video',
    url: function (sp) { return sp.ebird ? 'https://search.macaulaylibrary.org/catalog?taxonCode=' + sp.ebird + '&sort=rating_rank_desc' : null; } },
  bugguide: { label: 'BugGuide', title: 'Identification help and photos of North American insects and spiders',
    url: function (sp) { return sp.bugguide ? 'https://bugguide.net/node/view/' + sp.bugguide : 'https://bugguide.net/index.php?q=search&keys=' + encodeURIComponent(sp.sci); } },
  bugguidela: { label: 'BugGuide: Louisiana sightings', title: 'BugGuide photos taken in Louisiana',
    url: function (sp) { return sp.bugguide ? 'https://bugguide.net/adv_search/bgimage.php?location[]=LA&taxon=' + sp.bugguide : null; } },
  bamona: { label: 'Butterflies & Moths of N. America', title: 'Species account, range and flight times',
    url: function (sp) { return 'https://www.butterfliesandmoths.org/species/' + String(sp.sci).replace(/\s+/g, '-'); } },
  amphibiaweb: { label: 'AmphibiaWeb', title: 'Species account: description, range, life history',
    url: function (sp) { var p = sciParts(sp); return 'https://amphibiaweb.org/cgi/amphib_query?where-genus=' + p.genus + '&where-species=' + p.species; } },
  reptiledb: { label: 'Reptile Database', title: 'Taxonomy, description and distribution',
    url: function (sp) { var p = sciParts(sp); return 'https://reptile-database.reptarium.cz/species?genus=' + p.genus + '&species=' + p.species; } },
  adw: { label: 'Animal Diversity Web', title: 'Species account from the University of Michigan',
    url: function (sp) { return 'https://animaldiversity.org/accounts/' + String(sp.sci).replace(/\s+/g, '_') + '/'; } }
};
var IUCN_NAMES = { LC: 'Least Concern', NT: 'Near Threatened', VU: 'Vulnerable', EN: 'Endangered', CR: 'Critically Endangered',
  EW: 'Extinct in the Wild', EX: 'Extinct', DD: 'Data Deficient' };
var STATE_RANKS = { 1: 'critically imperiled in Louisiana', 2: 'imperiled in Louisiana', 3: 'rare or uncommon in Louisiana',
  4: 'apparently secure in Louisiana', 5: 'secure in Louisiana' };
// Chips for each listing; the colour says how worried to be.
function statusChips(st) {
  var out = [];
  if (st.iucn) out.push({ text: 'IUCN: ' + (IUCN_NAMES[st.iucn] || st.iucn), title: 'Global IUCN Red List status',
    cls: { LC: 'rc-common', NT: 'rc-uncommon', DD: 'rc-unknown' }[st.iucn] || 'rc-vrare' });
  if (st.louisiana) {
    var m = /^S(\d)/i.exec(st.louisiana), rank = m ? +m[1] : null;
    out.push({ text: 'Louisiana: ' + st.louisiana, cls: rank == null ? 'rc-unknown' : rank >= 4 ? 'rc-common' : rank === 3 ? 'rc-uncommon' : 'rc-vrare',
      title: rank ? 'State rank ' + st.louisiana + ': ' + STATE_RANKS[rank] + ' (NatureServe / Louisiana Natural Heritage Program; B = breeding, N = non-breeding)'
        : /^SNA/i.test(st.louisiana) ? 'Not a conservation target in Louisiana (e.g. introduced or only passing through)' : 'Louisiana listing' });
  }
  if (st.us) out.push({ text: 'US: ' + st.us, cls: 'rc-vrare', title: 'Federal listing (U.S. Fish & Wildlife Service)' });
  return out;
}
function speciesInfo(spId) {
  var sp = SPECIES[spId], wiki = sp.wiki || {};
  var box = one('t-sp-info', { wiki: wiki.summary, wikiUrl: wiki.url });
  var status = slot(box, 'status'), chips = statusChips(sp.status || {});
  if (chips.length) chips.forEach(function (c) { status.appendChild(one('t-status-chip', c)); });
  else status.remove();
  var links = slot(box, 'links');
  ['inaturalist', 'wikipedia'].concat(GUIDE.resources || []).forEach(function (id) {
    var r = RESOURCES[id], url = r && r.url(sp);
    if (url) links.appendChild(one('t-resource-link', { url: url, label: r.label, title: r.title }));
  });
  return box;
}

/* ════════════════ GALLERY ════════════════ */
function galleryRank(sp) { return sp.venomous === true ? 0 : sp.introduced ? 2 : 1; }

function buildGallery() {
  if (galleryBuilt) return;
  galleryBuilt = true;
  var order = Object.keys(SPECIES).sort(function (a, b) {
    return galleryRank(SPECIES[a]) - galleryRank(SPECIES[b]) || SPECIES[a].name.localeCompare(SPECIES[b].name);
  });
  var grid = document.getElementById('gallery-grid');
  grid.textContent = '';
  order.forEach(function (id) {
    var sp = SPECIES[id], st = statusOf(sp), obs = OBS[id] || 0, r = rarity(obs);
    var card = one('t-gallery-card', {
      sp: id, photo: PHOTOS[id], name: sp.name, sci: sp.sci, season: sp.season,
      statusCls: st.cls, badge: st.label, filter: (sp.groups || []).concat(inSeasonNow(id) ? ['__now'] : []).join(' '),
      rarityCls: r.cls, rarity: r.label + (obs > 0 ? ' · ' + obs.toLocaleString() + ' LA records' : ''),
      inatUrl: inatObsURL(sp), soundLabel: soundLabel(id, true)
    });
    var body = slot(card, 'body'), link = slot(card, 'link'), mini = seasonMini(id);
    if (mini) body.insertBefore(mini, link);
    grid.appendChild(card);
  });
}

function filterGallery(filter, btn) {
  document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
  btn.classList.add('active');
  buildGallery();
  document.querySelectorAll('.sp-card').forEach(function (card) {
    card.classList.toggle('hidden', filter !== 'all' && (card.dataset.filter || '').split(' ').indexOf(filter) < 0);
  });
}

function openModal(spId) {
  var box = document.getElementById('modal-box');
  box.textContent = '';
  box.appendChild(one('t-modal-close'));
  box.appendChild(buildResult(spId, false));
  document.getElementById('modal').classList.remove('hidden');
}
function closeModal(e) {
  if (!e || e.target === document.getElementById('modal')) document.getElementById('modal').classList.add('hidden');
}

/* ════════════════ FLOW CHART ════════════════ */
function openFlowchart() { document.querySelector('[data-tab="flowchart"]').click(); }

function fcShow(tab) {
  document.querySelectorAll('.fc-sec').forEach(function (s) { s.classList.remove('on'); });
  document.querySelectorAll('.fc-sub').forEach(function (b) { b.classList.remove('on'); });
  document.getElementById('fc-' + tab).classList.add('on');
  document.querySelectorAll('.fc-sub')[tab === 'visual' ? 0 : 1].classList.add('on');
  var hint = document.getElementById('fc-hint');
  if (hint) hint.style.display = tab === 'visual' ? 'block' : 'none';
}

// Plain SVG tree and numbered key. shared/guide.js replaces this with its interactive chart.
function svgEl(tag, attrs, text) {
  var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.keys(attrs).forEach(function (a) { el.setAttribute(a, attrs[a]); });
  if (text != null) el.textContent = text;
  return el;
}
function buildFlowchart() {
  fcBuilt = true;
  var QW = 130, QH = 44, RW = 110, RH = 30, VGAP = 56, HGAP = 10, qPos = {}, rList = [], leaf = 0;
  function lay(id, depth) {
    var y = depth * (QH + VGAP);
    var xs = choiceLetters(id).map(function (L) {
      var br = KEY[id][L];
      if (br.result) {
        var cx = leaf * (RW + HGAP) + RW / 2;
        rList.push({ id: br.result, x: cx - RW / 2, y: y + QH + VGAP, cx: cx });
        leaf++;
        return cx;
      }
      return lay(br.next, depth + 1);
    });
    var c = (xs[0] + xs[xs.length - 1]) / 2;
    qPos[id] = { x: c - QW / 2, y: y, cx: c };
    return c;
  }
  lay('root', 0);
  var W = 20, H = 20;
  Object.values(qPos).forEach(function (p) { W = Math.max(W, p.x + QW + 10); H = Math.max(H, p.y + QH + 10); });
  rList.forEach(function (r) { W = Math.max(W, r.x + RW + 10); H = Math.max(H, r.y + RH + 10); });
  var svg = svgEl('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H });
  var font = { 'text-anchor': 'middle', 'font-family': 'sans-serif' };
  var txt = function (x, y, extra, text) { return svgEl('text', Object.assign({ x: x, y: y }, font, extra), text); };
  Object.keys(qPos).forEach(function (id) {
    var p = qPos[id];
    choiceLetters(id).forEach(function (L) {
      var br = KEY[id][L], t = br.result ? rList.filter(function (r) { return r.id === br.result; })[0] : qPos[br.next];
      var bot = p.y + QH, my = (bot + t.y) / 2, lx = (p.cx + t.cx) / 2, ly = bot + (t.y - bot) * 0.38;
      svg.appendChild(svgEl('path', { d: 'M' + p.cx + ',' + bot + 'C' + p.cx + ',' + my + ' ' + t.cx + ',' + my + ' ' + t.cx + ',' + t.y, fill: 'none', stroke: '#BEA87C', 'stroke-width': 1.2 }));
      svg.appendChild(svgEl('circle', { cx: lx, cy: ly, r: 6.5, fill: '#9A7C24' }));
      svg.appendChild(txt(lx, ly + 3.5, { 'font-size': 7.5, fill: 'white', 'font-weight': 'bold' }, L.toUpperCase()));
    });
    var words = KEY[id].q.split(' '), lines = [], cur = '';
    words.forEach(function (w) { if (lines.length < 3) { var t = cur ? cur + ' ' + w : w; if (t.length > 20 && cur) { lines.push(cur); cur = w; } else cur = t; } });
    if (cur && lines.length < 3) lines.push(cur);
    svg.appendChild(svgEl('rect', { x: p.x, y: p.y, width: QW, height: QH, rx: 3, fill: '#F4EDD8', stroke: '#BEA87C' }));
    var y0 = p.y + (QH - lines.length * 12) / 2 + 11;
    lines.forEach(function (l, i) { svg.appendChild(txt(p.cx, y0 + i * 12, { 'font-size': 8, fill: '#1A2A16' }, l)); });
  });
  rList.forEach(function (r) {
    var sp = SPECIES[r.id], nm = sp.name.length > 17 ? sp.name.substring(0, 16) + '…' : sp.name;
    var sci = sp.sci.split(' '), abbr = sci.length > 1 ? sci[0][0] + '. ' + sci.slice(1).join(' ') : sp.sci;
    svg.appendChild(svgEl('rect', { x: r.x, y: r.y, width: RW, height: RH, rx: RH / 2, fill: '#E4F0E0', stroke: '#3A6830' }));
    svg.appendChild(txt(r.cx, r.y + 12, { 'font-size': 7.5, 'font-weight': 'bold', fill: '#1e4a1e' }, nm));
    svg.appendChild(txt(r.cx, r.y + 23, { 'font-size': 6.5, 'font-style': 'italic', fill: '#3A6830' }, abbr));
  });
  var vis = document.getElementById('fc-visual');
  vis.textContent = '';
  vis.appendChild(svg);

  var num = {}, queue = ['root'], next = 1;
  while (queue.length) {
    var id = queue.shift();
    num[id] = next++;
    choiceLetters(id).forEach(function (L) { if (KEY[id][L].next) queue.push(KEY[id][L].next); });
  }
  var box = document.getElementById('fc-numbered');
  box.textContent = '';
  box.appendChild(one('t-fc-note'));
  Object.keys(num).sort(function (a, b) { return num[a] - num[b]; }).forEach(function (id) {
    var coup = one('t-fc-couplet', { num: num[id] }), rows = slot(coup, 'rows');
    choiceLetters(id).forEach(function (L) {
      var br = KEY[id][L], sp = br.result && SPECIES[br.result];
      rows.appendChild(one('t-fc-row', { letter: L + '.', text: br.text, species: sp && sp.name, sci: sp && sp.sci, next: br.next && num[br.next] }));
    });
    box.appendChild(coup);
  });
}

/* ════════════════ SOUNDS, PHOTOS, COUNTS ════════════════
   Simple versions; shared/guide.js replaces them with ones that cache, retry and work offline. */
function playCall(key) {
  if (AUDIO[key]) {
    var player = document.getElementById('audio-player');
    player.src = AUDIO[key]; player.play();
    document.getElementById('audio-bar').style.display = 'flex';
    document.getElementById('audio-label').textContent = SPECIES[key].name + ' · ' + SPECIES[key].sci;
  } else fetchAndPlayAudio(key);
}
async function fetchAndPlayAudio(key) {
  var label = document.getElementById('audio-label');
  document.getElementById('audio-bar').style.display = 'flex';
  label.textContent = 'Fetching sound for ' + SPECIES[key].name + '…';
  try {
    var data = await fetch('https://api.inaturalist.org/v1/observations?taxon_name=' + encodeURIComponent(SPECIES[key].sci)
      + '&sounds=true&quality_grade=research&order_by=votes&order=desc&per_page=5').then(function (r) { return r.json(); });
    for (var obs of (data.results || [])) {
      var sound = (obs.sounds || [])[0];
      if (sound && sound.file_url) { AUDIO[key] = sound.file_url; playCall(key); return; }
    }
    label.textContent = 'No sound found online for ' + SPECIES[key].name;
  } catch (e) { label.textContent = 'Network error — no sound available offline'; }
}
function stopAudio() {
  var p = document.getElementById('audio-player');
  if (p) { p.pause(); p.removeAttribute('src'); }
  var bar = document.getElementById('audio-bar');
  if (bar) bar.style.display = 'none';
}
async function refreshAudio() {}
async function refreshPhotos() {}
async function refreshInatData() {}

/* ════════════════ PHOTO PICKER ════════════════ */
async function fetchPickerCandidates(sciName, sortIdx) {
  try {
    var r = await fetch('https://api.inaturalist.org/v1/observations?taxon_name=' + encodeURIComponent(sciName)
      + '&' + PICKER_SORTS[sortIdx].params + '&photos=true&per_page=50');
    if (!r.ok) return [];
    var data = await r.json(), found = [], seen = new Set();
    for (var obs of (data.results || [])) {
      for (var photo of (obs.photos || [])) {
        if (PP_LICENSES.indexOf(photo.license_code) < 0) continue;
        var med = photo.url.replace(/\/(square|small|large|original|medium)\./, '/medium.');
        if (seen.has(med)) continue;
        seen.add(med);
        found.push({ url: med, by: obs.user.login, license: photo.license_code, obs_id: obs.id });
        if (found.length >= 8) return found;
      }
    }
    return found;
  } catch (e) { return []; }
}

function openPhotoPicker(key, event) {
  if (event) { event.stopPropagation(); event.preventDefault(); }
  pickerKey = key;
  pickerSortIdx = 0;
  document.querySelectorAll('.picker-sort-btn').forEach(function (b, i) { b.classList.toggle('active', i === 0); });
  document.getElementById('picker-title').textContent = 'Choose Photo — ' + SPECIES[key].name;
  document.getElementById('photo-picker').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  loadPickerGrid(key, 0);
}
function setPickerSort(idx, btn) {
  pickerSortIdx = idx;
  document.querySelectorAll('.picker-sort-btn').forEach(function (b) { b.classList.remove('active'); });
  btn.classList.add('active');
  loadPickerGrid(pickerKey, idx);
}
function loadPickerGrid(key, sortIdx) {
  var grid = document.getElementById('picker-grid'), sp = SPECIES[key];
  var say = function (text) { grid.textContent = ''; grid.appendChild(one('t-picker-message', { text: text })); };
  say('Fetching photos from iNaturalist…');
  fetchPickerCandidates(sp.sci, sortIdx).then(function (photos) {
    if (!photos.length) { say('No CC-licensed photos found for this sort option. Try a different sort.'); return; }
    grid.textContent = '';
    photos.forEach(function (p) {
      var div = one('t-picker-option', { url: p.url, name: sp.name, desc: PICKER_SORTS[sortIdx].desc, by: p.by, license: p.license });
      div.addEventListener('click', function () { applyPickerChoice(key, p, div); });
      grid.appendChild(div);
    });
  });
}
function applyPickerChoice(key, photo, div) {
  localStorage.setItem('pp:' + key, JSON.stringify({ url: photo.url, by: photo.by, license: photo.license }));
  document.querySelectorAll('[data-species-photo="' + key + '"]').forEach(function (img) { img.src = photo.url; });
  document.querySelectorAll('.picker-option').forEach(function (el) { el.classList.remove('chosen'); });
  div.classList.add('chosen');
  setTimeout(closePhotoPicker, 650);
}
function resetPickerPhoto() {}
function closePhotoPicker(e) {
  if (e && e.target !== document.getElementById('photo-picker')) return;
  document.getElementById('photo-picker').classList.add('hidden');
  document.body.style.overflow = '';
}
function applyStoredPhotoOverrides() {}

/* ════════════════ START ════════════════ */
renderPage();
