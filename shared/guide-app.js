/* Default behaviour of every identification key: walking the key, the result card, the
   gallery, the flow chart, the photo lightbox and picker, sounds and live counts.

   Each guide page loads this before its own <script>, which holds the guide's data
   (SPECIES, KEY, KEY_PHOTOS, OBS ...) and only the functions it does differently: a function
   declared in the page replaces the one here with the same name. shared/guide.js then adds the
   site-wide features on top.

   The guide's own script declares the state these functions use (history, currentNode,
   galleryBuilt, fcBuilt, TOTAL_OBS, pickerKey, PICKER_SORTS ...). Photos come from
   photos/<guide>/photos.js (PHOTOS, PHOTO_META), written by tools/update_photos.py. */

// A guide without a photos folder yet still works: shared/guide.js fetches its photos.
var PHOTOS = window.PHOTOS || {};
var PHOTO_META = window.PHOTO_META || {};

function startKey() {
  history = [];
  currentNode = "root";
  document.getElementById("key-intro").style.display = "none";
  document.getElementById("key-result").style.display = "none";
  document.getElementById("key-step").style.display = "block";
  renderStep("root");
}

function rarity(obs) {
  if (!obs) return {label:"Records unavailable", cls:"rc-unknown"};
  if (obs >= 1000) return {label:"Very common",  cls:"rc-vcommon"};
  if (obs >= 200)  return {label:"Common",        cls:"rc-common"};
  if (obs >= 50)   return {label:"Uncommon",      cls:"rc-uncommon"};
  if (obs >= 10)   return {label:"Rare",          cls:"rc-rare"};
  return               {label:"Very rare",         cls:"rc-vrare"};
}

function openPhotoLb(spId) {
  document.getElementById("photo-lb-img").src = PHOTOS[spId];
  document.getElementById("photo-lb-cap").textContent = SPECIES[spId].name + ' — ' + SPECIES[spId].sci;
  document.getElementById("photo-lb").classList.remove("hidden");
}

function closePhotoLb() { document.getElementById("photo-lb").classList.add("hidden"); }

function collectSpecies(nodeId) {
  const node = KEY[nodeId];
  if (!node) return [];
  const found = [];
  for (const c of ['a','b']) {
    const br = node[c];
    if (br.result) found.push(br.result);
    else if (br.next) found.push(...collectSpecies(br.next));
  }
  return found;
}

function branchSpecies(nodeId, choice) {
  const br = KEY[nodeId][choice];
  if (!br) return [];
  if (br.result) return [br.result];
  if (br.next)   return collectSpecies(br.next);
  return [];
}

function branchLikelihood(nodeId, choice) {
  const spp   = branchSpecies(nodeId, choice);
  const total = spp.reduce((s, sp) => s + (OBS[sp] || 0), 0);
  const pct   = TOTAL_OBS > 0 ? total / TOTAL_OBS : 0;
  let label, cls;
  if      (pct >= 0.40) { label = 'Most likely';  cls = 'rc-vcommon';  }
  else if (pct >= 0.15) { label = 'Likely';        cls = 'rc-common';   }
  else if (pct >= 0.05) { label = 'Possible';      cls = 'rc-uncommon'; }
  else if (pct >= 0.01) { label = 'Less likely';   cls = 'rc-rare';     }
  else                  { label = 'Uncommon path'; cls = 'rc-vrare';    }
  return { label, cls, total, pct, count: spp.length };
}

function buildChoiceCard(choiceLetter, text, spId, nodeId) {
  const bl = branchLikelihood(nodeId, choiceLetter);
  const pctStr = bl.pct >= 0.005 ? Math.round(bl.pct * 100) + '% of LA records' : '<1% of LA records';
  const countStr = bl.count + (bl.count === 1 ? ' species' : ' species');

  let photoSection = '';
  if (spId && PHOTOS[spId]) {
    photoSection = '<div class="choice-photo-frame" onclick="openPhotoLb(\'' + spId + '\')">'
      + '<img class="choice-photo" data-species-photo="' + spId + '" src="' + PHOTOS[spId] + '" alt="' + SPECIES[spId].name + '">'
      + '<span class="photo-zoom-badge">&#x1F50D; View Photo</span>'
      + '</div>'
      + '<div class="choice-meta">'
      + '<span class="choice-caption">' + SPECIES[spId].name + ' (example)</span>';
  } else {
    photoSection = '<div class="choice-meta">';
  }
  photoSection += '<span class="choice-rarity ' + bl.cls + '">'
    + bl.label + ' &middot; ' + countStr + ' &middot; ' + pctStr
    + '</span></div>';

  return '<div class="choice-item">'
    + photoSection
    + '<button class="choice-btn" onclick="choose(\'' + choiceLetter + '\')">'
    + '<span class="choice-label">' + choiceLetter.toUpperCase() + '</span>'
    + text
    + '</button>'
    + '</div>';
}

function renderStep(nodeId) {
  currentNode = nodeId;
  const node = KEY[nodeId];
  document.getElementById("q-text").textContent = node.q;
  document.getElementById("q-tip").textContent = node.tip;
  const kp = KEY_PHOTOS[nodeId] || {};
  document.getElementById("choices-wrap").innerHTML =
    buildChoiceCard("a", node.a.text, kp.a, nodeId) +
    buildChoiceCard("b", node.b.text, kp.b, nodeId);

  document.getElementById("key-step-num").textContent = "Step " + (history.length + 1);

  const trailEl = document.getElementById("key-trail");
  if (history.length === 0) {
    trailEl.style.display = "none";
  } else {
    trailEl.style.display = "flex";
    trailEl.innerHTML = history.map((h, i) => {
      const label = h.choice === "a" ? KEY[h.node].a.text : KEY[h.node].b.text;
      const short = label.length > 40 ? label.substring(0, 38) + "…" : label;
      return '<span class="trail-item">' + short + '</span>'
        + (i < history.length - 1 ? '<span class="trail-sep">›</span>' : '');
    }).join('');
  }
}

function choose(choice) {
  const node = KEY[currentNode];
  const branch = node[choice];
  history.push({ node: currentNode, choice: choice });
  if (branch.result) {
    showResult(branch.result);
  } else {
    renderStep(branch.next);
  }
}

function goBack() {
  if (history.length === 0) {
    document.getElementById("key-step").style.display = "none";
    document.getElementById("key-intro").style.display = "block";
    return;
  }
  const last = history.pop();
  renderStep(last.node);
  document.getElementById("key-result").style.display = "none";
  document.getElementById("key-step").style.display = "block";
}

function showResult(spId) {
  document.getElementById("key-step").style.display = "none";
  const el = document.getElementById("key-result");
  el.style.display = "block";
  el.innerHTML = buildResultHTML(spId, true);
}

function buildResultHTML(spId, fromKey) {
  const sp    = SPECIES[spId];
  const photo = PHOTOS[spId];
  const hasAudio = !!AUDIO[spId];
  const photoHTML = photo
    ? '<img class="result-photo" data-species-photo="' + spId + '" src="' + photo + '" alt="' + sp.name + '" loading="lazy" onclick="openPhotoLb(\'' + spId + '\')">'
    : '<div class="result-photo-missing">No photo available</div>';

  const invFlag   = sp.introduced;
  const badgeClass = invFlag ? "inv" : "native";
  const badgeText  = invFlag ? ("Introduced · " + sp.fam) : ("Native · " + sp.fam);

  const featsHTML = sp.feat.map(f => "<li>" + f + "</li>").join("");
  const habHTML   = sp.hab.map(h => '<span class="tag">' + h + '</span>').join("");
  const noteClass = invFlag ? "result-note inv-note" : "result-note";
  const noteHTML  = sp.note ? '<div class="' + noteClass + '">' + sp.note + '</div>' : "";
  const inatURL   = 'https://www.inaturalist.org/observations?taxon_name=' + encodeURIComponent(sp.sci) + '&place_id=27&quality_grade=research';
  const obs = OBS[spId] || 0;
  const r   = rarity(obs);
  const obsHTML = '<div style="width:100%;margin-top:.35rem">'
    + '<span class="choice-rarity ' + r.cls + '">' + r.label + (obs > 0 ? ' &middot; ' + obs.toLocaleString() + ' research-grade Louisiana records' : '') + '</span>'
    + '</div>';
  const creditHTML = '<div class="result-credit">Photo: ' + (sp.by || "unknown") + ' · iNaturalist · CC BY-NC</div>'
    + obsHTML
    + '<a class="inat-link" href="' + inatURL + '" target="_blank" rel="noopener">&#x1F50D; Louisiana observations on iNaturalist</a>';

  const backBtn = fromKey
    ? '<button class="btn-back-result" onclick="goBack()">← Back</button>'
    : '<button class="btn-back-result" onclick="closeModal()">Close</button>';

  return '<div class="result-card">'
    + '<div class="result-top">'
    + '<div class="result-photo-wrap">' + photoHTML + '</div>'
    + '<div>'
    + '<div class="result-sci">' + sp.sci + '</div>'
    + '<div class="result-name">' + sp.name + '</div>'
    + '<div class="result-badge ' + badgeClass + '">' + badgeText + '</div>'
    + (sp.season ? '<span class="season-badge">' + sp.season + '</span>' : '')
    + '<div class="result-len">Typical length: ' + sp.len + '</div>'
    + '<ul class="result-feats">' + featsHTML + '</ul>'
    + '</div></div>'
    + '<div class="result-bottom">' + habHTML + noteHTML + creditHTML + '</div>'
    + '<div class="result-actions">'
    + backBtn
    + (fromKey ? '<button class="btn-again" onclick="startKey()">Key Another Bird</button>' : '')
    + '<button class="play-call-btn" onclick="playCall(\'' + spId + '\')">'
    + '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>'
    + (hasAudio ? 'Play Call' : 'Play Call (needs internet)')
    + '</button>'
    + '</div>'
    + '</div>';
}

function buildGallery() {
  if (galleryBuilt) return;
  galleryBuilt = true;
  const grid  = document.getElementById("gallery-grid");
  const order = Object.keys(SPECIES);
  order.sort((a, b) => {
    if (SPECIES[a].introduced !== SPECIES[b].introduced) return SPECIES[a].introduced ? 1 : -1;
    return SPECIES[a].name.localeCompare(SPECIES[b].name);
  });
  grid.innerHTML = order.map(id => {
    const sp    = SPECIES[id];
    const photo = PHOTOS[id];
    const hasAudio = !!AUDIO[id];
    const photoHTML = photo
      ? '<img class="sp-photo" data-species-photo="' + id + '" src="' + photo + '" alt="' + sp.name + '" loading="lazy">'
      : '<div class="sp-photo-miss">No photo</div>';
    const badge = sp.introduced
      ? '<span class="sp-badge inv">Introduced</span>'
      : '<span class="sp-badge native">Native</span>';
    const r   = rarity(OBS[id]);
    const obs = OBS[id] || 0;
    const rarityBadge = '<span class="choice-rarity ' + r.cls + '" style="margin-top:.4rem;display:inline-block">'
      + r.label + (obs > 0 ? ' &middot; ' + obs.toLocaleString() + ' LA records' : '') + '</span>';
    const filters = sp.filter.join(" ");
    const inatURL = 'https://www.inaturalist.org/observations?taxon_name=' + encodeURIComponent(sp.sci) + '&place_id=27&quality_grade=research';
    return '<div class="sp-card ' + (sp.introduced ? "inv" : "native") + '" data-filter="' + filters + '" onclick="openModal(\'' + id + '\')">'
      + photoHTML
      + '<div class="sp-body">'
      + '<div class="sp-sci">' + sp.sci + '</div>'
      + '<div class="sp-name">' + sp.name + '</div>'
      + badge
      + (sp.season ? '<span class="season-badge">' + sp.season + '</span>' : '')
      + '<div>' + rarityBadge + '</div>'
      + '<div style="margin-top:.5rem"><a class="inat-link" href="' + inatURL + '" target="_blank" rel="noopener" onclick="event.stopPropagation()">&#x1F50D; LA observations</a></div>'
      + '<button class="sp-audio-btn" data-audio-key="' + id + '" onclick="event.stopPropagation();playCall(\'' + id + '\')">'
      + '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>'
      + '<span>' + (hasAudio ? 'Play Call' : 'Play Call (internet)') + '</span>'
      + '</button>'
      + '</div></div>';
  }).join("");
}

function filterGallery(filter, btn) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  if (!galleryBuilt) { buildGallery(); }
  document.querySelectorAll(".sp-card").forEach(card => {
    if (filter === "all") {
      card.classList.remove("hidden");
    } else {
      const filters = card.dataset.filter || "";
      card.classList.toggle("hidden", !filters.split(" ").includes(filter));
    }
  });
}

function openModal(spId) {
  const box = document.getElementById("modal-box");
  box.innerHTML = '<button class="modal-close" onclick="closeModal()">✕</button>' + buildResultHTML(spId, false);
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal(e) {
  if (!e || e.target === document.getElementById("modal")) {
    document.getElementById("modal").classList.add("hidden");
  }
}

function playCall(key) {
  const src = AUDIO[key];
  const player = document.getElementById('audio-player');
  const bar = document.getElementById('audio-bar');
  const label = document.getElementById('audio-label');
  if (src) {
    player.src = src; player.play();
    bar.style.display = 'flex';
    label.textContent = SPECIES[key].name + ' · ' + SPECIES[key].sci;
  } else { fetchAndPlayAudio(key); }
}

async function fetchAndPlayAudio(key) {
  const bar = document.getElementById('audio-bar');
  const label = document.getElementById('audio-label');
  bar.style.display = 'flex';
  label.textContent = 'Fetching call for ' + SPECIES[key].name + '…';
  try {
    const url = 'https://api.inaturalist.org/v1/observations?taxon_name='
      + encodeURIComponent(SPECIES[key].sci) + '&sounds=true&quality_grade=research&order_by=votes&order=desc&per_page=5';
    const data = await fetch(url).then(r => r.json());
    for (const obs of (data.results || [])) {
      const sound = (obs.sounds || [])[0];
      if (sound && sound.file_url) {
        const player = document.getElementById('audio-player');
        player.src = sound.file_url; player.play();
        AUDIO[key] = sound.file_url;
        document.querySelectorAll('[data-audio-key="' + key + '"] span').forEach(s => { s.textContent = 'Play Call'; });
        label.textContent = SPECIES[key].name + ' · ' + obs.user.login + ' (iNaturalist)';
        return;
      }
    }
    label.textContent = 'No call found online for ' + SPECIES[key].name;
  } catch(e) { label.textContent = 'Network error — no call available offline'; }
}

function stopAudio() {
  const p = document.getElementById('audio-player');
  p.pause(); p.src = '';
  document.getElementById('audio-bar').style.display = 'none';
}

async function refreshAudio(btn) {
  const statuses = document.querySelectorAll('.refresh-status');
  if (btn) { btn.disabled = true; btn.textContent = '▶ Fetching…'; }
  statuses.forEach(s => { s.textContent = 'Fetching audio…'; });
  const USABLE = new Set(['cc0','cc-by','cc-by-sa','cc-by-nc','cc-by-nc-sa']);
  const keys = Object.keys(SPECIES);
  let updated = 0, failed = 0;
  async function fetchOne(key) {
    try {
      const url = 'https://api.inaturalist.org/v1/observations?taxon_name='
        + encodeURIComponent(SPECIES[key].sci) + '&sounds=true&quality_grade=research&order_by=votes&order=desc&per_page=10';
      const r = await fetch(url); if (!r.ok) { failed++; return; }
      const data = await r.json();
      for (const obs of (data.results || [])) {
        for (const sound of (obs.sounds || [])) {
          if (sound.file_url && USABLE.has(sound.license_code)) {
            AUDIO[key] = sound.file_url;
            document.querySelectorAll('[data-audio-key="' + key + '"] span').forEach(s => { s.textContent = 'Play Call'; });
            updated++; return;
          }
        }
      }
      failed++;
    } catch(e) { failed++; }
  }
  const BATCH = 6;
  for (let i = 0; i < keys.length; i += BATCH) {
    await Promise.all(keys.slice(i, i + BATCH).map(fetchOne));
    statuses.forEach(s => { s.textContent = updated + '/' + keys.length + ' audio…'; });
  }
  if (btn) { btn.disabled = false; btn.textContent = '▶ Audio'; }
  const allFailed = failed === keys.length;
  statuses.forEach(s => {
    s.textContent = allFailed ? '✗ No connection'
      : (failed > 0 ? '⚠ ' + failed + ' failed · ' : '✓ ') + updated + '/' + keys.length + ' calls loaded';
  });
}

async function refreshInatData() {
  const btns     = document.querySelectorAll('.refresh-inat-btn');
  const statuses = document.querySelectorAll('.refresh-status');
  btns.forEach(b => { b.disabled = true; });
  statuses.forEach(s => { s.textContent = ''; });

  const entries = Object.entries(SPECIES);
  let done = 0, failed = 0;

  await Promise.all(entries.map(async ([id, sp]) => {
    try {
      const r = await fetch(
        'https://api.inaturalist.org/v1/observations?taxon_name='
        + encodeURIComponent(sp.sci)
        + '&place_id=27&quality_grade=research&per_page=1'
      );
      if (!r.ok) throw new Error();
      const d = await r.json();
      OBS[id] = d.total_results ?? OBS[id];
      done++;
    } catch { failed++; }
    const label = '↻ ' + (done + failed) + ' / ' + entries.length;
    btns.forEach(b => { b.textContent = label; });
  }));

  TOTAL_OBS = Object.values(OBS).reduce((s, n) => s + n, 0);
  galleryBuilt = false;
  document.getElementById('gallery-grid').innerHTML = '';
  buildGallery();
  const activeFilter = document.querySelector('.filter-btn.active');
  if (activeFilter) {
    const f = activeFilter.getAttribute('onclick').match(/'([^']+)'/)?.[1] || 'all';
    filterGallery(f, activeFilter);
  }
  btns.forEach(b => { b.disabled = false; b.textContent = '↻ Refresh iNat Counts'; });
  const msg = failed ? 'Updated (' + failed + ' failed — try from local file)' : 'Updated from iNaturalist';
  statuses.forEach(s => { s.textContent = msg; });
}

async function refreshPhotos(btn) {
  const statuses = document.querySelectorAll('.refresh-status');
  const sel = btn && btn.parentElement.querySelector('.photo-sort-select');
  const sortParams = sel ? sel.value : 'quality_grade=research&order_by=votes&order=desc';
  if (btn) { btn.disabled = true; btn.textContent = '↻ Refreshing…'; }
  statuses.forEach(s => { s.textContent = 'Connecting…'; });

  const USABLE = new Set(['cc0','cc-by','cc-by-sa','cc-by-nc','cc-by-nc-sa']);
  const keys = Object.keys(SPECIES);
  let updated = 0, failed = 0;

  async function fetchOne(key) {
    try {
      const url = 'https://api.inaturalist.org/v1/observations?taxon_name='
        + encodeURIComponent(SPECIES[key].sci)
        + '&' + sortParams + '&per_page=20&photos=true';
      const r = await fetch(url);
      if (!r.ok) { failed++; return; }
      const data = await r.json();
      for (const obs of (data.results || [])) {
        const photo = (obs.photos || []).find(p => USABLE.has(p.license_code));
        if (photo) {
          const med = photo.url.replace(/\/(square|small|large|original)\./, '/medium.');
          PHOTOS[key] = med;
          SPECIES[key].by = obs.user.login;
          updated++;
          return;
        }
      }
      failed++;
    } catch(e) { failed++; }
  }

  const BATCH = 6;
  for (let i = 0; i < keys.length; i += BATCH) {
    await Promise.all(keys.slice(i, i + BATCH).map(fetchOne));
    statuses.forEach(s => { s.textContent = updated + '/' + keys.length + ' updated…'; });
  }

  /* ── Apply photos two ways so one is guaranteed to work ── */

  /* 1. Directly patch every data-species-photo img already in the DOM */
  document.querySelectorAll('[data-species-photo]').forEach(img => {
    const k = img.getAttribute('data-species-photo');
    if (PHOTOS[k]) img.src = PHOTOS[k];
  });

  /* 2. Force-clear and rebuild the gallery grid so new cards use updated PHOTOS */
  const grid = document.getElementById('gallery-grid');
  if (grid && grid.children.length > 0) {
    galleryBuilt = false;
    grid.innerHTML = '';
    buildGallery();
    /* Re-apply whichever filter was active */
    const activeFilter = document.querySelector('.filter-btn.active');
    if (activeFilter) activeFilter.click();
  }

  /* 3. Re-render current key step so choice photos update */
  if (typeof currentNode !== 'undefined' && currentNode &&
      document.getElementById('key-step') &&
      document.getElementById('key-step').style.display !== 'none') {
    renderStep(currentNode);
  }

  if (btn) { btn.disabled = false; btn.textContent = '↻ Refresh Photos'; }
  const allFailed = (failed === keys.length);
  statuses.forEach(s => {
    s.textContent = allFailed
      ? '✗ No connection — open this file locally (not in an artifact)'
      : (failed > 0 ? '⚠ ' + failed + ' failed · ' : '✓ ') + updated + '/' + keys.length + ' photos updated';
  });
}

function openFlowchart() {
  document.querySelector('[data-tab="flowchart"]').click();
}

function fcShow(tab) {
  document.querySelectorAll('.fc-sec').forEach(s => s.classList.remove('on'));
  document.querySelectorAll('.fc-sub').forEach(b => b.classList.remove('on'));
  document.getElementById('fc-' + tab).classList.add('on');
  document.querySelectorAll('.fc-sub')[tab === 'visual' ? 0 : 1].classList.add('on');
  const hint = document.getElementById('fc-hint');
  if (hint) hint.style.display = tab === 'visual' ? 'block' : 'none';
}

function buildFlowchart() {
  fcBuilt = true;
  const QW=130,QH=44,RW=110,RH=30,VGAP=56,HGAP=10;
  const qPos={},rList=[];let leaf=0;
  function lay(id,depth,asRes,resId){
    const y=depth*(QH+VGAP);
    if(asRes){const cx=leaf*(RW+HGAP)+RW/2;rList.push({id:resId,x:cx-RW/2,y,cx,w:RW,h:RH});leaf++;return cx;}
    const n=KEY[id];
    const aCx=n.a.result?lay(null,depth+1,true,n.a.result):lay(n.a.next,depth+1,false,null);
    const bCx=n.b.result?lay(null,depth+1,true,n.b.result):lay(n.b.next,depth+1,false,null);
    const cx=(aCx+bCx)/2;qPos[id]={x:cx-QW/2,y,cx};return cx;
  }
  lay('root',0,false,null);
  let svgW=20,svgH=20;
  Object.values(qPos).forEach(p=>{svgW=Math.max(svgW,p.x+QW+10);svgH=Math.max(svgH,p.y+QH+10);});
  rList.forEach(r=>{svgW=Math.max(svgW,r.x+RW+10);svgH=Math.max(svgH,r.y+RH+10);});
  function wrap(txt,mx,ml){
    const words=txt.split(' ');const lines=[];let cur='';
    for(const w of words){const t=cur?cur+' '+w:w;if(t.length>mx&&cur){lines.push(cur);cur=w;if(lines.length>=ml-1){cur+='…';break;}}else cur=t;}
    if(cur)lines.push(cur);return lines;
  }
  let s='<svg xmlns="http://www.w3.org/2000/svg" width="'+svgW+'" height="'+svgH+'" viewBox="0 0 '+svgW+' '+svgH+'">';
  const edgeDone=new Set();
  function edges(id){
    if(edgeDone.has(id))return;edgeDone.add(id);
    const n=KEY[id],p=qPos[id];
    for(const ch of['a','b']){
      const br=n[ch];let cCx,cTop;
      if(br.result){const r=rList.find(r=>r.id===br.result);cCx=r.cx;cTop=r.y;}
      else{cCx=qPos[br.next].cx;cTop=qPos[br.next].y;}
      const pBot=p.y+QH,my=(pBot+cTop)/2;
      s+='<path d="M'+p.cx+','+pBot+'C'+p.cx+','+my+' '+cCx+','+my+' '+cCx+','+cTop+'" fill="none" stroke="#BEA87C" stroke-width="1.2"/>';
      const lx=(p.cx+cCx)/2,ly=pBot+(cTop-pBot)*0.38;
      s+='<circle cx="'+lx+'" cy="'+ly+'" r="6.5" fill="#9A7C24"/>';
      s+='<text x="'+lx+'" y="'+(ly+3.5)+'" text-anchor="middle" font-size="7.5" fill="white" font-weight="bold" font-family="sans-serif">'+ch.toUpperCase()+'</text>';
      if(!br.result)edges(br.next);
    }
  }
  edges('root');
  for(const[id,p]of Object.entries(qPos)){
    const lines=wrap(KEY[id].q,20,3);
    s+='<rect x="'+p.x+'" y="'+p.y+'" width="'+QW+'" height="'+QH+'" rx="3" fill="#F4EDD8" stroke="#BEA87C" stroke-width="1"/>';
    const lh=12,startY=p.y+(QH-lines.length*lh)/2+lh-1;
    lines.forEach((l,i)=>{s+='<text x="'+p.cx+'" y="'+(startY+i*lh)+'" text-anchor="middle" font-size="8" fill="#1A2A16" font-family="sans-serif">'+l.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')+'</text>';});
  }
  rList.forEach(r=>{
    const sp=SPECIES[r.id];
    const nm=sp.name.length>17?sp.name.substring(0,16)+'…':sp.name;
    const sci=sp.sci.split(' ');const abbr=sci.length>1?sci[0][0]+'. '+sci.slice(1).join(' '):sp.sci;
    s+='<rect x="'+r.x+'" y="'+r.y+'" width="'+r.w+'" height="'+r.h+'" rx="'+(r.h/2)+'" fill="#E4F0E0" stroke="#3A6830" stroke-width="1"/>';
    s+='<text x="'+(r.x+r.w/2)+'" y="'+(r.y+12)+'" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#1e4a1e" font-family="sans-serif">'+nm+'</text>';
    s+='<text x="'+(r.x+r.w/2)+'" y="'+(r.y+23)+'" text-anchor="middle" font-size="6.5" font-style="italic" fill="#3A6830" font-family="sans-serif">'+abbr+'</text>';
  });
  s+='</svg>';
  document.getElementById('fc-visual').innerHTML=s;
  const nn={};const bfsQ=['root'];let num=1;
  while(bfsQ.length){
    const nid=bfsQ.shift();nn[nid]=num++;
    const nd=KEY[nid];
    if(nd.a.next)bfsQ.push(nd.a.next);
    if(nd.b.next)bfsQ.push(nd.b.next);
  }
  let tk='<p class="fc-note">At each couplet, choose option a or b. A bold number after → is the next couplet; a species name is the identification.</p>';
  Object.keys(nn).sort((a,b)=>nn[a]-nn[b]).forEach(id=>{
    const n=KEY[id],no=nn[id];
    const aRes=n.a.result?'<strong>'+SPECIES[n.a.result].name+'</strong> <em>'+SPECIES[n.a.result].sci+'</em>':'<strong class="fc-nr">→ '+nn[n.a.next]+'</strong>';
    const bRes=n.b.result?'<strong>'+SPECIES[n.b.result].name+'</strong> <em>'+SPECIES[n.b.result].sci+'</em>':'<strong class="fc-nr">→ '+nn[n.b.next]+'</strong>';
    tk+='<div class="fc-coup"><span class="fc-cn">'+no+'</span><div class="fc-cb"><div class="fc-cr"><span class="fc-cl">a.</span><span class="fc-cq">'+n.a.text+'</span><span class="fc-ct">'+aRes+'</span></div><div class="fc-cr"><span class="fc-cl">b.</span><span class="fc-cq">'+n.b.text+'</span><span class="fc-ct">'+bRes+'</span></div></div></div>';
  });
  document.getElementById('fc-numbered').innerHTML=tk;
}

async function fetchPickerCandidates(sciName, sortIdx) {
  const enc = encodeURIComponent(sciName);
  const q = PICKER_SORTS[sortIdx];
  const url = 'https://api.inaturalist.org/v1/observations?taxon_name=' + enc
    + '&' + q.params + '&photos=true&per_page=50';
  try {
    const r = await fetch(url);
    if (!r.ok) return [];
    const data = await r.json();
    const found = [];
    const seenUrls = new Set();
    for (const obs of (data.results || [])) {
      for (const photo of (obs.photos || [])) {
        if (PP_LICENSES.includes(photo.license_code)) {
          const med = photo.url.replace(/\/(square|small|large|original|medium)\./, '/medium.');
          if (!seenUrls.has(med)) {
            seenUrls.add(med);
            found.push({url: med, by: obs.user.login, license: photo.license_code, obs_id: obs.id});
            if (found.length >= 8) return found;
          }
        }
      }
    }
    return found;
  } catch(e) { return []; }
}

function openPhotoPicker(key, event) {
  if (event) { event.stopPropagation(); event.preventDefault(); }
  pickerKey = key;
  pickerSortIdx = 0;
  document.querySelectorAll('.picker-sort-btn').forEach((b,i) => b.classList.toggle('active', i===0));
  document.getElementById('picker-title').textContent = 'Choose Photo — ' + SPECIES[key].name;
  document.getElementById('photo-picker').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  loadPickerGrid(key, 0);
}

function setPickerSort(idx, btn) {
  pickerSortIdx = idx;
  document.querySelectorAll('.picker-sort-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  loadPickerGrid(pickerKey, idx);
}

function loadPickerGrid(key, sortIdx) {
  const grid = document.getElementById('picker-grid');
  grid.innerHTML = '<div class="picker-loading">Fetching photos from iNaturalist…</div>';
  const sp = SPECIES[key];
  const storedRaw = localStorage.getItem('pp:' + key);
  const storedUrl = storedRaw ? JSON.parse(storedRaw).url : null;
  fetchPickerCandidates(sp.sci, sortIdx).then(photos => {
    if (!photos.length) {
      grid.innerHTML = '<div class="picker-loading">No CC-licensed photos found for this sort option.<br>Try a different sort.</div>';
      return;
    }
    grid.innerHTML = '';
    photos.forEach(p => {
      const chosen = p.url === storedUrl;
      const div = document.createElement('div');
      div.className = 'picker-option' + (chosen ? ' chosen' : '');
      div.innerHTML = '<div class="picker-checkmark">✓</div>'
        + '<img src="' + p.url + '" alt="' + sp.name + '" loading="lazy" onerror="this.parentElement.querySelector(\'.picker-no-photo\')&&(this.style.display=\'none\')">'
        + '<div class="picker-label-bar">'
        + '<div class="picker-label-name">' + PICKER_SORTS[sortIdx].desc + '</div>'
        + '<div class="picker-label-by">by ' + p.by + ' · ' + p.license + '</div></div>';
      div.addEventListener('click', () => applyPickerChoice(key, p, div));
      grid.appendChild(div);
    });
  });
}

function applyPickerChoice(key, photo, div) {
  localStorage.setItem('pp:' + key, JSON.stringify({url: photo.url, by: photo.by, license: photo.license}));
  document.querySelectorAll('[data-species-photo="' + key + '"]').forEach(img => img.src = photo.url);
  document.querySelectorAll('.picker-option').forEach(el => el.classList.remove('chosen'));
  div.classList.add('chosen');
  setTimeout(closePhotoPicker, 650);
}

function resetPickerPhoto() {
  if (!pickerKey) return;
  localStorage.removeItem('pp:' + pickerKey);
  const def = PHOTOS[pickerKey] || '';
  document.querySelectorAll('[data-species-photo="' + pickerKey + '"]').forEach(img => img.src = def);
  closePhotoPicker();
}

function closePhotoPicker(e) {
  if (e && e.target !== document.getElementById('photo-picker')) return;
  document.getElementById('photo-picker').classList.add('hidden');
  document.body.style.overflow = '';
}

function applyStoredPhotoOverrides() {
  Object.keys(SPECIES).forEach(key => {
    try {
      const s = localStorage.getItem('pp:' + key);
      if (s) {
        const {url} = JSON.parse(s);
        document.querySelectorAll('[data-species-photo="' + key + '"]').forEach(img => img.src = url);
      }
    } catch(e) {}
  });
}
