/* The identification-key application. Every guide page is the same shell (written by
   tools/sync_shared.py) and loads, in order:

     data/<Guide>.js          window.GUIDE_DATA: the guide's text, species and key (see GUIDES.md)
     photos/<Guide>/photos.js PHOTOS, PHOTO_META (written by tools/update_photos.py; optional)
     shared/guide-app.js      this file: turns GUIDE_DATA into the page
     shared/guide.js          site-wide extras (search, live photos and counts, keyboard, ...)

   This file renders the page into <div id="nd-app"> and defines the globals guide.js builds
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

/* ════════════════ PAGE ════════════════ */
function renderPage() {
  var g = GUIDE, n = Object.keys(SPECIES).length;
  var sortSelect = function (id) {
    return '<label class="photo-controls-label" for="' + id + '">Sort:</label><select id="' + id + '" class="photo-sort-select" title="Photo source">'
      + PICKER_SORTS.map(function (s) { return '<option value="' + s.params.replace(/&/g, '&amp;') + '">' + s.label + '</option>'; }).join('')
      + '</select>';
  };
  var filters = (g.filters || []).map(function (f) {
    return '<button class="filter-btn" onclick="filterGallery(\'' + f.group + '\',this)">' + f.label + '</button>';
  }).join('');

  document.body.classList.add('nd-pattern-' + (g.headerPattern || 'waves'));
  document.getElementById('nd-app').innerHTML =
    '<header class="guide-header"><div class="header-inner">'
  + '<div class="hdr-eye">Field Identification Key · ' + n + ' Species</div>'
  + '<h1 class="hdr-title">' + g.title + '</h1>'
  + '<p class="hdr-sub">' + (g.subtitle || '') + '</p>'
  + '</div></header>'

  + '<nav class="tabs"><div class="tabs-inner">'
  + '<button class="tab-btn active" data-tab="key">' + (g.tabLabel || 'Key Out a Species') + '</button>'
  + '<button class="tab-btn" data-tab="gallery">Species Gallery</button>'
  + '<button class="tab-btn" data-tab="flowchart">Flow Chart</button>'
  + '</div></nav>'

  + '<section id="key" class="panel active"><div class="panel-inner"><div class="key-wrapper">'
  + '<div id="key-intro">'
  +   '<div class="key-intro-card"><h2>' + (g.introTitle || 'Identify Your Species') + '</h2>'
  +   '<p>' + (g.intro || '') + '</p>'
  +   '<button class="btn-start" onclick="startKey()">Begin Key</button>'
  +   '<div style="margin-top:.75rem"><button class="btn-chart" onclick="openFlowchart()">View Printable Flow Chart</button></div></div>'
  +   (g.introNote ? '<div class="key-intro-note">' + g.introNote + '</div>' : '')
  +   '<div style="text-align:center;margin-top:1rem"><button class="refresh-btn refresh-inat-btn" onclick="refreshInatData()">↻ Refresh iNaturalist Counts</button>'
  +   '<button class="refresh-btn" onclick="refreshAudio(this)" style="margin-left:.4rem">▶ Refresh Sounds</button>'
  +   '<span class="refresh-status" style="display:block;margin-top:.4rem"></span><div class="nd-counts-note"></div></div>'
  + '</div>'
  + '<div id="key-step" style="display:none">'
  +   '<div class="key-trail" id="key-trail"></div><div class="key-step-num" id="key-step-num"></div>'
  +   '<div class="question-card"><div class="question-text" id="q-text"></div><div class="question-tip" id="q-tip"></div>'
  +   '<div class="choices-hint"><span>&#x1F50D; Tap a photo to view it enlarged</span><span class="hint-sep">&middot;</span><span>&#x1F449; Tap a button below to choose your answer and continue</span></div>'
  +   '<div class="choices" id="choices-wrap"></div></div>'
  +   '<div class="key-nav"><button class="btn-back" onclick="goBack()">← Back</button>'
  +   '<button class="btn-restart" onclick="startKey()">Start Over</button>'
  +   '<button class="refresh-btn refresh-inat-btn" onclick="refreshInatData()" style="margin-left:auto">↻ Refresh Counts</button>'
  +   '<span class="photo-controls">' + sortSelect('photoSortKeynav')
  +   '<button class="refresh-btn refresh-photo-btn" onclick="refreshPhotos(this)" title="Fetch best CC-licensed photos from iNaturalist (requires internet)">↻ Refresh Photos</button></span>'
  +   '<span class="refresh-status" style="align-self:center"></span></div>'
  + '</div>'
  + '<div id="key-result" style="display:none"></div>'
  + '</div></div></section>'

  + '<section id="gallery" class="panel"><div class="panel-inner">'
  + '<div class="gallery-header"><h2>Species Gallery</h2><p>' + n + ' species · ' + (g.galleryNote || 'click any card for full details') + '</p>'
  + '<div class="nd-counts-note" style="text-align:inherit"></div></div>'
  + '<div class="filter-bar"><button class="filter-btn active" onclick="filterGallery(\'all\',this)">All Species</button>' + filters
  + '<button class="refresh-btn refresh-inat-btn" onclick="refreshInatData()">↻ Refresh iNat Counts</button>'
  + '<span class="photo-controls" style="margin-left:auto">' + sortSelect('photoSortGallery')
  + '<button class="refresh-btn refresh-photo-btn" onclick="refreshPhotos(this)" title="Fetch the best CC-licensed photo for each species from iNaturalist (requires internet)">↻ Refresh Photos</button></span>'
  + '<span class="refresh-status"></span></div>'
  + '<div class="gallery-grid" id="gallery-grid"></div>'
  + '</div></section>'

  + '<section id="flowchart" class="panel"><div class="panel-inner">'
  + '<div class="fc-header-bar"><h2 class="fc-title">Identification Key — Flow Chart</h2>'
  + '<div class="fc-subtabs"><button class="fc-sub on" onclick="fcShow(\'visual\')">Visual Chart</button><button class="fc-sub" onclick="fcShow(\'numbered\')">Numbered Key</button></div>'
  + '<button class="fc-print-btn" onclick="window.print()">&#128424; Print</button>'
  + '<p class="fc-hint" id="fc-hint">Scroll right to see the full tree — use Numbered Key tab for a compact printable version</p></div>'
  + '<div id="fc-visual" class="fc-sec on"></div><div id="fc-numbered" class="fc-sec" style="max-width:820px"></div>'
  + '</div></section>'

  + '<div class="modal-overlay hidden" id="modal" onclick="closeModal(event)"><div class="modal-box" id="modal-box"></div></div>'
  + '<div class="photo-lb hidden" id="photo-lb" onclick="closePhotoLb()"><img id="photo-lb-img" alt=""><div class="photo-lb-cap" id="photo-lb-cap"></div><div class="photo-lb-hint">Click anywhere or press Esc to close</div></div>'
  + '<div id="audio-bar"><audio id="audio-player" controls></audio><span id="audio-label"></span><button id="audio-close" onclick="stopAudio()" title="Close">&#x2715;</button></div>'
  + '<div class="photo-picker-overlay hidden" id="photo-picker" onclick="closePhotoPicker(event)"><div class="photo-picker-box" onclick="event.stopPropagation()">'
  + '<div class="picker-hdr"><h3 id="picker-title">Choose Photo</h3><div class="picker-hdr-btns"><button class="btn-picker-reset" onclick="resetPickerPhoto()">&#8635; Reset to Default</button><button class="btn-picker-close" onclick="closePhotoPicker()">&times;</button></div></div>'
  + '<div class="picker-sort-bar"><span class="picker-sort-label">Sort:</span>'
  + PICKER_SORTS.map(function (s, i) { return '<button class="picker-sort-btn' + (i ? '' : ' active') + '" onclick="setPickerSort(' + i + ',this)">' + s.label.replace('Voted On', 'Voted') + '</button>'; }).join('')
  + '</div><p class="picker-hint">Click a photo to use it everywhere this species appears. Your choice is saved in this browser.</p><div class="picker-grid" id="picker-grid"></div></div></div>'
  + '<footer class="guide-footer">' + (g.footer || '') + '</footer>';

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
  var total = spp.reduce(function (s, sp) { return s + (OBS[sp] || 0); }, 0);
  var pct = TOTAL_OBS > 0 ? total / TOTAL_OBS : 0;
  var label, cls;
  if      (pct >= 0.40) { label = 'Most likely';  cls = 'rc-vcommon';  }
  else if (pct >= 0.15) { label = 'Likely';        cls = 'rc-common';   }
  else if (pct >= 0.05) { label = 'Possible';      cls = 'rc-uncommon'; }
  else if (pct >= 0.01) { label = 'Less likely';   cls = 'rc-rare';     }
  else                  { label = 'Uncommon path'; cls = 'rc-vrare';    }
  return { label: label, cls: cls, total: total, pct: pct, count: spp.length };
}

function buildChoiceCard(choiceLetter, text, spId, nodeId) {
  var bl = branchLikelihood(nodeId, choiceLetter);
  var pctStr = bl.pct >= 0.005 ? Math.round(bl.pct * 100) + '% of LA records' : '<1% of LA records';
  var html = '';
  if (spId && PHOTOS[spId]) {
    html = '<div class="choice-photo-frame" onclick="openPhotoLb(\'' + spId + '\')">'
      + '<img class="choice-photo" data-species-photo="' + spId + '" src="' + PHOTOS[spId] + '" alt="' + SPECIES[spId].name + '">'
      + '<span class="photo-zoom-badge">&#x1F50D; View Photo</span></div>'
      + '<div class="choice-meta"><span class="choice-caption">' + SPECIES[spId].name + ' (example)</span>';
  } else {
    html = '<div class="choice-meta">';
  }
  html += '<span class="choice-rarity ' + bl.cls + '">' + bl.label + ' &middot; ' + bl.count + ' species &middot; ' + pctStr + '</span></div>';
  return '<div class="choice-item">' + html
    + '<button class="choice-btn" onclick="choose(\'' + choiceLetter + '\')">'
    + '<span class="choice-label">' + choiceLetter.toUpperCase() + '</span>' + text + '</button></div>';
}

function renderStep(nodeId) {
  currentNode = nodeId;
  var node = KEY[nodeId], kp = KEY_PHOTOS[nodeId] || {};
  document.getElementById('q-text').textContent = node.q;
  document.getElementById('q-tip').textContent = node.tip;
  document.getElementById('choices-wrap').innerHTML = choiceLetters(nodeId).map(function (L) {
    return buildChoiceCard(L, node[L].text, kp[L] || node[L].result, nodeId);
  }).join('');
  document.getElementById('key-step-num').textContent = 'Step ' + (history.length + 1);

  var trailEl = document.getElementById('key-trail');
  if (history.length === 0) { trailEl.style.display = 'none'; return; }
  trailEl.style.display = 'flex';
  trailEl.innerHTML = history.map(function (h, i) {
    var label = KEY[h.node][h.choice].text;
    var short = label.length > 40 ? label.substring(0, 38) + '…' : label;
    return '<span class="trail-item">' + short + '</span>' + (i < history.length - 1 ? '<span class="trail-sep">›</span>' : '');
  }).join('');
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
  el.innerHTML = buildResultHTML(spId, true);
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
function playButton(spId, cls, short) {
  return '<button class="' + cls + '" data-audio-key="' + spId + '" onclick="event.stopPropagation();playCall(\'' + spId + '\')">'
    + '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>'
    + '<span>' + SOUND_LABEL + (AUDIO[spId] ? '' : short ? ' (internet)' : ' (needs internet)') + '</span></button>';
}

function buildResultHTML(spId, fromKey) {
  var sp = SPECIES[spId], photo = PHOTOS[spId], st = statusOf(sp);
  var photoHTML = photo
    ? '<img class="result-photo" data-species-photo="' + spId + '" src="' + photo + '" alt="' + sp.name + '" loading="lazy" onclick="openPhotoLb(\'' + spId + '\')">'
    : '<div class="result-photo-missing">No photo available</div>';
  var featsHTML = (sp.features || []).map(function (f) { return '<li>' + f + '</li>'; }).join('');
  var habHTML = (sp.habitats || []).map(function (h) { return '<span class="tag">' + h + '</span>'; }).join('');
  var noteHTML = sp.note ? '<div class="result-note' + (st.note ? ' ' + st.note : '') + '">' + sp.note + '</div>' : '';
  var obs = OBS[spId] || 0, r = rarity(obs);
  var creditHTML = '<div class="result-credit">Photo: ' + (sp.by || 'unknown') + ' · iNaturalist · CC BY-NC</div>'
    + '<div style="width:100%;margin-top:.35rem"><span class="choice-rarity ' + r.cls + '">' + r.label
    + (obs > 0 ? ' &middot; ' + obs.toLocaleString() + ' research-grade Louisiana records' : '') + '</span></div>'
    + '<a class="inat-link" href="' + inatObsURL(sp) + '" target="_blank" rel="noopener">&#x1F50D; Louisiana observations on iNaturalist</a>';

  return '<div class="result-card"><div class="result-top">'
    + '<div class="result-photo-wrap">' + photoHTML + '</div><div>'
    + '<div class="result-sci">' + sp.sci + '</div>'
    + '<div class="result-name">' + sp.name + '</div>'
    + (sp.aka ? '<div class="result-aka">Also called: ' + sp.aka + '</div>' : '')
    + '<div class="result-badge ' + st.cls + '">' + st.label + (sp.family ? ' · ' + sp.family : '') + '</div>'
    + (sp.season ? '<span class="season-badge">' + sp.season + '</span>' : '')
    + (sp.length ? '<div class="result-len">Typical length: ' + sp.length + '</div>' : '')
    + '<ul class="result-feats">' + featsHTML + '</ul>'
    + '</div></div>'
    + '<div class="result-bottom">' + habHTML + noteHTML + creditHTML + '</div>'
    + '<div class="result-actions">'
    + (fromKey ? '<button class="btn-back-result" onclick="goBack()">← Back</button>'
               : '<button class="btn-back-result" onclick="closeModal()">Close</button>')
    + (fromKey ? '<button class="btn-again" onclick="startKey()">' + (GUIDE.againLabel || 'Key Another Species') + '</button>' : '')
    + playButton(spId, 'play-call-btn', false)
    + '</div></div>';
}

/* ════════════════ GALLERY ════════════════ */
function galleryRank(sp) { return sp.venomous === true ? 0 : sp.introduced ? 2 : 1; }

function buildGallery() {
  if (galleryBuilt) return;
  galleryBuilt = true;
  var order = Object.keys(SPECIES).sort(function (a, b) {
    return galleryRank(SPECIES[a]) - galleryRank(SPECIES[b]) || SPECIES[a].name.localeCompare(SPECIES[b].name);
  });
  document.getElementById('gallery-grid').innerHTML = order.map(function (id) {
    var sp = SPECIES[id], photo = PHOTOS[id], st = statusOf(sp), obs = OBS[id] || 0, r = rarity(obs);
    var photoHTML = photo
      ? '<img class="sp-photo" data-species-photo="' + id + '" src="' + photo + '" alt="' + sp.name + '" loading="lazy">'
      : '<div class="sp-photo-miss">No photo</div>';
    return '<div class="sp-card ' + st.cls + '" data-filter="' + (sp.groups || []).join(' ') + '" onclick="openModal(\'' + id + '\')">'
      + photoHTML + '<div class="sp-body">'
      + '<div class="sp-sci">' + sp.sci + '</div>'
      + '<div class="sp-name">' + sp.name + '</div>'
      + '<span class="sp-badge ' + st.cls + '">' + st.label + '</span>'
      + (sp.season ? '<span class="season-badge">' + sp.season + '</span>' : '')
      + '<div><span class="choice-rarity ' + r.cls + '" style="margin-top:.4rem;display:inline-block">' + r.label
      + (obs > 0 ? ' &middot; ' + obs.toLocaleString() + ' LA records' : '') + '</span></div>'
      + '<div style="margin-top:.5rem"><a class="inat-link" href="' + inatObsURL(sp) + '" target="_blank" rel="noopener" onclick="event.stopPropagation()">&#x1F50D; LA observations</a></div>'
      + playButton(id, 'sp-audio-btn', true)
      + '</div></div>';
  }).join('');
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
  document.getElementById('modal-box').innerHTML = '<button class="modal-close" onclick="closeModal()">✕</button>' + buildResultHTML(spId, false);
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
function buildFlowchart() {
  fcBuilt = true;
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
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
  var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">';
  Object.keys(qPos).forEach(function (id) {
    var p = qPos[id];
    choiceLetters(id).forEach(function (L) {
      var br = KEY[id][L], t = br.result ? rList.filter(function (r) { return r.id === br.result; })[0] : qPos[br.next];
      var bot = p.y + QH, my = (bot + t.y) / 2, lx = (p.cx + t.cx) / 2, ly = bot + (t.y - bot) * 0.38;
      s += '<path d="M' + p.cx + ',' + bot + 'C' + p.cx + ',' + my + ' ' + t.cx + ',' + my + ' ' + t.cx + ',' + t.y + '" fill="none" stroke="#BEA87C" stroke-width="1.2"/>'
        + '<circle cx="' + lx + '" cy="' + ly + '" r="6.5" fill="#9A7C24"/>'
        + '<text x="' + lx + '" y="' + (ly + 3.5) + '" text-anchor="middle" font-size="7.5" fill="white" font-weight="bold" font-family="sans-serif">' + L.toUpperCase() + '</text>';
    });
    var words = KEY[id].q.split(' '), lines = [], cur = '';
    words.forEach(function (w) { if (lines.length < 3) { var t = cur ? cur + ' ' + w : w; if (t.length > 20 && cur) { lines.push(cur); cur = w; } else cur = t; } });
    if (cur && lines.length < 3) lines.push(cur);
    s += '<rect x="' + p.x + '" y="' + p.y + '" width="' + QW + '" height="' + QH + '" rx="3" fill="#F4EDD8" stroke="#BEA87C"/>';
    var y0 = p.y + (QH - lines.length * 12) / 2 + 11;
    lines.forEach(function (l, i) { s += '<text x="' + p.cx + '" y="' + (y0 + i * 12) + '" text-anchor="middle" font-size="8" fill="#1A2A16" font-family="sans-serif">' + esc(l) + '</text>'; });
  });
  rList.forEach(function (r) {
    var sp = SPECIES[r.id], nm = sp.name.length > 17 ? sp.name.substring(0, 16) + '…' : sp.name;
    var sci = sp.sci.split(' '), abbr = sci.length > 1 ? sci[0][0] + '. ' + sci.slice(1).join(' ') : sp.sci;
    s += '<rect x="' + r.x + '" y="' + r.y + '" width="' + RW + '" height="' + RH + '" rx="' + (RH / 2) + '" fill="#E4F0E0" stroke="#3A6830"/>'
      + '<text x="' + r.cx + '" y="' + (r.y + 12) + '" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#1e4a1e" font-family="sans-serif">' + esc(nm) + '</text>'
      + '<text x="' + r.cx + '" y="' + (r.y + 23) + '" text-anchor="middle" font-size="6.5" font-style="italic" fill="#3A6830" font-family="sans-serif">' + esc(abbr) + '</text>';
  });
  document.getElementById('fc-visual').innerHTML = s + '</svg>';

  var num = {}, queue = ['root'], next = 1;
  while (queue.length) {
    var id = queue.shift();
    num[id] = next++;
    choiceLetters(id).forEach(function (L) { if (KEY[id][L].next) queue.push(KEY[id][L].next); });
  }
  var tk = '<p class="fc-note">At each couplet, choose one option. A bold number after → is the next couplet; a species name is the identification.</p>';
  Object.keys(num).sort(function (a, b) { return num[a] - num[b]; }).forEach(function (id) {
    tk += '<div class="fc-coup"><span class="fc-cn">' + num[id] + '</span><div class="fc-cb">'
      + choiceLetters(id).map(function (L) {
        var br = KEY[id][L];
        var to = br.result ? '<strong>' + SPECIES[br.result].name + '</strong> <em>' + SPECIES[br.result].sci + '</em>'
                           : '<strong class="fc-nr">→ ' + num[br.next] + '</strong>';
        return '<div class="fc-cr"><span class="fc-cl">' + L + '.</span><span class="fc-cq">' + br.text + '</span><span class="fc-ct">' + to + '</span></div>';
      }).join('') + '</div></div>';
  });
  document.getElementById('fc-numbered').innerHTML = tk;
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
  grid.innerHTML = '<div class="picker-loading">Fetching photos from iNaturalist…</div>';
  fetchPickerCandidates(sp.sci, sortIdx).then(function (photos) {
    if (!photos.length) { grid.innerHTML = '<div class="picker-loading">No CC-licensed photos found for this sort option.<br>Try a different sort.</div>'; return; }
    grid.innerHTML = '';
    photos.forEach(function (p) {
      var div = document.createElement('div');
      div.className = 'picker-option';
      div.innerHTML = '<div class="picker-checkmark">✓</div><img src="' + p.url + '" alt="' + sp.name + '" loading="lazy">'
        + '<div class="picker-label-bar"><div class="picker-label-name">' + PICKER_SORTS[sortIdx].desc + '</div>'
        + '<div class="picker-label-by">by ' + p.by + ' · ' + p.license + '</div></div>';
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
