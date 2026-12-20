/* Shared field-guide runtime, loaded after shared/guide-app.js. It replaces or extends
   that file's functions so every guide behaves the same:
     - live Louisiana iNaturalist counts (auto, cached) drive the key's likelihoods
     - safe photo loading: broken remote photos fall back to the guide's own photo file (photos/<guide>/)
     - safe audio: one player, cancelled/failed loads never throw or leave junk
     - polite iNaturalist requests: limited concurrency, retries on 429/5xx
   Config comes from window.ND_GUIDE = {id, ancestor, placeId, soundLabel}. Markup comes from
   the <template>s in shared/guide-templates.html, filled with guide-app.js's render(), one()
   and slot(); the flow chart's SVG is built as elements with svgEl(). */
(function () {
  'use strict';
  var CFG = window.ND_GUIDE || {};
  var PLACE = CFG.placeId || 27;
  var NS = 'nd:' + (CFG.id || location.pathname) + ':';
  var COUNT_TTL = 12 * 60 * 60 * 1000;           // refresh counts twice a day
  var SOUND = CFG.soundLabel || 'Play Sound';
  var USABLE = { 'cc0': 1, 'cc-by': 1, 'cc-by-sa': 1, 'cc-by-nc': 1, 'cc-by-nc-sa': 1 };
  var API = 'https://api.inaturalist.org/v1/';

  /* ── storage that never throws (private mode, blocked storage, quota) ── */
  var store = {
    get: function (k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
    raw: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ── connectivity: resolves when the browser is back online, or after maxMs ── */
  function waitOnline(maxMs) {
    return new Promise(function (resolve) {
      var done = false;
      function finish() { if (done) return; done = true; window.removeEventListener('online', finish); resolve(); }
      window.addEventListener('online', finish);
      if (maxMs != null) setTimeout(finish, maxMs);
    });
  }
  var REQUEST_TIMEOUT_MS = 20000;
  function fetchWithTimeout(url) {
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, REQUEST_TIMEOUT_MS) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal } : undefined).then(
      function (r) { clearTimeout(timer); return r; },
      function (e) { clearTimeout(timer); throw e; });
  }

  /* ── iNaturalist request queue: max 3 in flight. Retries rate limits (which reach the
     browser as network errors, because iNaturalist's 429 replies carry no CORS headers),
     server errors, timeouts and dropped connections with backoff; while the browser is
     offline it waits for the connection instead of burning retries. ── */
  var queue = [], active = 0, MAX = 3, MAX_ATTEMPTS = 5;
  function inat(path) {
    return new Promise(function (resolve, reject) { queue.push({ url: API + path, resolve: resolve, reject: reject }); pump(); });
  }
  function pump() {
    while (active < MAX && queue.length) {
      var job = queue.shift(); active++;
      run(job).then(function () { active--; pump(); });
    }
  }
  function run(job) {
    var attempt = 0;
    function retry(err) {
      if (navigator.onLine === false) return waitOnline().then(go);          // offline: wait, don't count it
      if (++attempt >= MAX_ATTEMPTS) { job.reject(err); return; }
      return sleep(1500 * Math.pow(2, attempt - 1)).then(go);                 // 1.5s, 3s, 6s, 12s
    }
    function go() {
      return fetchWithTimeout(job.url).then(function (r) {
        if (r.ok) return r.json().then(job.resolve);
        if (r.status === 429 || r.status >= 500) return retry(new Error('HTTP ' + r.status));
        job.reject(new Error('HTTP ' + r.status));
      }, retry);
    }
    return go().catch(job.reject);
  }
  window.ndInat = inat;

  function sciOf(k) { return SPECIES[k] && SPECIES[k].sci; }
  function nameOf(k) { return (SPECIES[k] && SPECIES[k].name) || k; }
  function setStatus(msg) { $$('.refresh-status').forEach(function (s) { s.textContent = msg; }); }

  /* ════════════════ PHOTOS ════════════════ */
  var ORIGINAL = {};
  Object.keys(PHOTOS).forEach(function (k) { ORIGINAL[k] = PHOTOS[k]; });
  var refreshedKey = function (k) { return NS + 'photo:' + k; };
  var autoKey = function (k) { return NS + 'autophoto:' + k; };
  // Who took each built-in photo, its license and source page (written by tools/update_photos.py).
  var META = (typeof PHOTO_META !== 'undefined' && PHOTO_META) || {};

  function chosenPhoto(k) {                    // photo picked by the user
    var p = store.get('pp:' + k);
    return p && p.url ? p : null;
  }
  // A photo fetched automatically for a species the page has no photo of. Only used while
  // that's still true, so a photo added to the page later takes over.
  function autoPhoto(k) {
    var p = ORIGINAL[k] ? null : store.get(autoKey(k));
    return p && p.url ? p : null;
  }
  function effectivePhoto(k) {
    return chosenPhoto(k) || store.get(refreshedKey(k)) || autoPhoto(k) || null;
  }
  // Credit for the photo actually shown: { by, license, page, src }.
  function photoInfo(k) {
    var p = effectivePhoto(k);
    if (p && PHOTOS[k] === p.url) return { by: p.by, license: p.license, page: p.page || (p.obs_id ? 'https://www.inaturalist.org/observations/' + p.obs_id : ''), src: p.src || 'inat' };
    if (PHOTOS[k] && PHOTOS[k] === ORIGINAL[k] && META[k]) return META[k];
    return null;
  }
  function syncBy(k) { var i = photoInfo(k); if (i && i.by && SPECIES[k]) SPECIES[k].by = i.by; }
  // Apply saved choices/refreshes so every later render uses them.
  Object.keys(SPECIES).forEach(function (k) {
    var p = effectivePhoto(k);
    if (p) PHOTOS[k] = p.url;
    syncBy(k);
  });
  // Older Frog-guide cache keys are superseded by the shared cache.
  Object.keys(SPECIES).forEach(function (k) { if (store.raw('frog_photo:' + k)) store.del('frog_photo:' + k); });

  function paint(k) {
    syncBy(k);
    $$('[data-species-photo="' + k + '"]').forEach(function (img) { if (img.getAttribute('src') !== PHOTOS[k]) img.src = PHOTOS[k]; });
  }
  function keyForUrl(url) {
    for (var k in PHOTOS) if (PHOTOS[k] === url) return k;
    return null;
  }
  // Any remote species photo that fails to load falls back to the guide's own photo file
  // (photos/<guide>/<key>.jpg). If that file is missing, the species is treated as having no
  // photo, so one is fetched from iNaturalist like for any other species without one.
  var refillTimer = null, retried = {};
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    var src = img.getAttribute('src') || '';
    if (!src || src.indexOf('data:') === 0) return;
    var k = img.getAttribute('data-species-photo') || keyForUrl(src);
    if (!k || !ORIGINAL[k]) return;
    if (ORIGINAL[k] === src) {
      if (/^(https?:)?\/\//i.test(src) || !SPECIES[k]) return;
      var shown = PHOTOS[k] === src;
      if (!retried[k]) {            // likely a dropped connection: ask once more, with a fresh URL
        retried[k] = true;
        ORIGINAL[k] = src + (src.indexOf('?') < 0 ? '?' : '&') + 'retry=1';
        if (shown) { PHOTOS[k] = ORIGINAL[k]; paint(k); }
        return;
      }
      delete ORIGINAL[k];
      if (shown) delete PHOTOS[k];
      clearTimeout(refillTimer);
      refillTimer = setTimeout(autoFillMissingPhotos, 50);
      return;
    }
    if (PHOTOS[k] === src) { PHOTOS[k] = ORIGINAL[k]; fellBack[k] = src; }   // saved choices stay
    img.src = ORIGINAL[k];
  }, true);

  // Photos that fell back because the connection was down come back by themselves once it
  // returns (or when the tab is shown again) — no reload needed.
  var fellBack = {};
  function restoreRemotePhotos() {
    Object.keys(fellBack).forEach(function (k) {
      var url = fellBack[k];
      delete fellBack[k];
      var probe = new Image();
      probe.onload = function () { if (PHOTOS[k] === ORIGINAL[k]) { PHOTOS[k] = url; paint(k); } };
      probe.onerror = function () { if (navigator.onLine === false) fellBack[k] = url; };   // still offline: try next time
      probe.src = url;
    });
  }
  window.addEventListener('online', restoreRemotePhotos);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') restoreRemotePhotos(); });

  window.applyStoredPhotoOverrides = function () { Object.keys(SPECIES).forEach(paint); };

  if (typeof window.applyPickerChoice === 'function') {
    var origApply = window.applyPickerChoice;
    window.applyPickerChoice = function (key, photo, div) {
      store.set('pp:' + key, { url: photo.url, by: photo.by, license: photo.license, page: photoPage(photo) });
      PHOTOS[key] = photo.url;
      try { origApply(key, photo, div); } catch (e) {}
      paint(key);
    };
  }
  window.resetPickerPhoto = function () {
    var k = (typeof pickerKey !== 'undefined') ? pickerKey : null;
    if (!k) return;
    store.del('pp:' + k);
    var r = effectivePhoto(k);
    PHOTOS[k] = r ? r.url : ORIGINAL[k];
    paint(k);
    if (typeof closePhotoPicker === 'function') closePhotoPicker();
  };

  // Photo picker: the built-in version shows "No CC-licensed photos found" when iNaturalist
  // can't be reached, which looks like a real (empty) answer. This one keeps trying while the
  // picker stays open for that species, and says it's reconnecting.
  if (typeof window.fetchPickerCandidates === 'function' && typeof PICKER_SORTS !== 'undefined') {
    window.fetchPickerCandidates = function (sciName, sortIdx) {
      var key = (typeof pickerKey !== 'undefined') ? pickerKey : null;
      var q = PICKER_SORTS[sortIdx];
      var licenses = (typeof PP_LICENSES !== 'undefined') ? PP_LICENSES : Object.keys(USABLE);
      function stillOpen() {
        var box = $('#photo-picker');
        return box && !box.classList.contains('hidden') && (typeof pickerKey === 'undefined' || pickerKey === key);
      }
      function attempt(n) {
        return inat('observations?taxon_name=' + encodeURIComponent(sciName) + '&' + q.params + '&photos=true&per_page=50').then(function (data) {
          var found = [], seen = {};
          (data.results || []).some(function (obs) {
            return (obs.photos || []).some(function (photo) {
              if (licenses.indexOf(photo.license_code) < 0) return false;
              var med = photo.url.replace(/\/(square|small|thumb|large|original|medium)\./, '/medium.');
              if (seen[med]) return false;
              seen[med] = true;
              found.push({ url: med, by: obs.user ? obs.user.login : '', license: photo.license_code, obs_id: obs.id });
              return found.length >= 8;
            });
          });
          return found;
        }, function () {
          if (!stillOpen()) return [];
          var grid = $('#picker-grid');
          if (grid) pickerMessage(grid, 'Can’t reach iNaturalist right now — reconnecting automatically…');
          return waitOnline(Math.min(30000, 5000 * (n + 1))).then(function () { return stillOpen() ? attempt(n + 1) : []; });
        });
      }
      return attempt(0);
    };
  }

  // Species iNaturalist couldn't be reached for are retried automatically (when the connection
  // returns, or after a pause), so a flaky connection doesn't leave the refresh half done.
  window.refreshPhotos = function (btn) {
    var sel = btn && btn.parentElement && btn.parentElement.querySelector('.photo-sort-select');
    var sort = sel ? sel.value : FEATURED;
    if (sort === FEATURED) return refreshFeaturedPhotos();
    var all = Object.keys(SPECIES), updated = 0, noPhoto = 0;
    $$('.refresh-photo-btn').forEach(function (b) { b.disabled = true; });
    setStatus('Fetching photos…');
    function pass(keys, round) {
      var unreachable = [], done = 0;
      return Promise.all(keys.map(function (k) {
        return inat('observations?taxon_name=' + encodeURIComponent(sciOf(k)) + '&' + sort + '&per_page=20&photos=true')
          .then(function (d) {
            var res = d.results || [];
            for (var i = 0; i < res.length; i++) {
              var ph = (res[i].photos || []).filter(function (p) { return USABLE[p.license_code]; })[0];
              if (ph) {
                var url = ph.url.replace(/\/(square|small|thumb|large|original)\./, '/medium.');
                var by = res[i].user ? res[i].user.login : '';
                store.set(refreshedKey(k), { url: url, by: by, license: ph.license_code, page: 'https://www.inaturalist.org/observations/' + res[i].id });
                if (!chosenPhoto(k)) { PHOTOS[k] = url; SPECIES[k].by = by; }
                updated++; return;
              }
            }
            noPhoto++;
          }, function () { unreachable.push(k); })
          .then(function () { done++; setStatus((round ? 'Retrying: ' : '') + done + '/' + keys.length + ' photos checked…'); });
      })).then(function () {
        keys.forEach(paint);
        rerender();
        if (unreachable.length && round < 3) {
          setStatus('✓ ' + updated + ' photos updated · ' + unreachable.length + ' couldn’t be reached — retrying automatically…');
          return waitOnline(15000 * (round + 1)).then(function () { return pass(unreachable, round + 1); });
        }
        return unreachable.length;
      });
    }
    return pass(all, 0).then(function (stillUnreachable) {
      $$('.refresh-photo-btn').forEach(function (b) { b.disabled = false; });
      var parts = ['✓ ' + updated + '/' + all.length + ' photos updated'];
      if (noPhoto) parts.push(noPhoto + ' without a usable photo');
      if (stillUnreachable) parts.push(stillUnreachable + ' couldn’t be reached (built-in photos kept)');
      setStatus(updated || noPhoto ? parts.join(' · ') : 'Could not reach iNaturalist — showing built-in photos');
    });
  };

  /* ════════════════ AUDIO ════════════════ */
  if (typeof window.AUDIO === 'undefined' && typeof AUDIO === 'undefined') window.AUDIO = {};
  var SOUNDS = (typeof AUDIO !== 'undefined') ? AUDIO : window.AUDIO;
  var soundBy = {};
  var soundKey = function (k) { return NS + 'sound:' + k; };
  Object.keys(SPECIES).forEach(function (k) {
    var s = store.get(soundKey(k));
    if (s && s.url && !SOUNDS[k]) { SOUNDS[k] = s.url; soundBy[k] = s.by; }
  });
  var token = 0, playingKey = null;
  function player() { return $('#audio-bar audio'); }
  function bar(show, text) {
    var b = $('#audio-bar'), l = $('#audio-label');
    if (b) b.style.display = show ? 'flex' : 'none';
    if (l && text != null) l.textContent = text;
  }
  var badSounds = {};                       // recordings that failed to load this visit
  function findSound(k) {
    return inat('observations?taxon_name=' + encodeURIComponent(sciOf(k)) + '&sounds=true&quality_grade=research&order_by=votes&order=desc&per_page=10')
      .then(function (d) {
        var res = d.results || [];
        for (var i = 0; i < res.length; i++) {
          var snd = (res[i].sounds || []).filter(function (s) { return s.file_url && USABLE[s.license_code] && !badSounds[s.file_url]; })[0];
          if (snd) {
            var by = res[i].user ? res[i].user.login : '';
            SOUNDS[k] = snd.file_url; soundBy[k] = by;
            store.set(soundKey(k), { url: snd.file_url, by: by });
            markSoundButtons(k);
            return snd.file_url;
          }
        }
        return null;
      });
  }
  function markSoundButtons(k) {
    $$('[data-audio-key="' + k + '"] span').forEach(function (s) { s.textContent = SOUND; });
  }
  window.stopAudio = function () {
    token++; playingKey = null;
    var p = player();
    if (p) { p.pause(); p.removeAttribute('src'); try { p.load(); } catch (e) {} }
    bar(false);
  };
  window.playCall = function (k) {
    var t = ++token, p = player();
    if (!p) return;
    p.pause();
    playingKey = k;
    bar(true, (SOUNDS[k] ? 'Loading ' : 'Searching iNaturalist for ') + nameOf(k) + '…');
    var get = SOUNDS[k] ? Promise.resolve(SOUNDS[k]) : findSound(k);
    get.then(function (src) {
      if (t !== token) return;
      if (!src) { bar(true, 'No recording on iNaturalist for ' + nameOf(k)); return; }
      p.src = src;
      var pr = p.play();
      bar(true, nameOf(k) + ' · ' + (soundBy[k] ? soundBy[k] + ' (iNaturalist)' : sciOf(k)));
      if (pr && pr.catch) pr.catch(function (err) {
        if (t !== token || (err && err.name === 'AbortError')) return;
        if (err && err.name === 'NotAllowedError') bar(true, 'Press ▶ to play ' + nameOf(k));
      });
    }, function () {
      if (t !== token) return;
      // Couldn't reach iNaturalist: keep the request alive and play as soon as it can.
      bar(true, 'Can’t reach iNaturalist right now — ' + nameOf(k) + ' will play as soon as the connection is back…');
      waitOnline(15000).then(function () { if (t === token) window.playCall(k); });
    });
  };
  window.fetchAndPlayAudio = window.playCall;
  (function wirePlayer() {
    var p = player();
    if (!p) return;
    p.onended = function () { window.stopAudio(); };
    p.onerror = function () {
      if (!p.getAttribute('src') || !playingKey) return;     // cleared on purpose
      var k = playingKey, bad = p.getAttribute('src');
      if (navigator.onLine === false) {                         // connection dropped mid-load
        bar(true, 'Connection lost — ' + nameOf(k) + ' will play when it’s back…');
        waitOnline().then(function () { if (playingKey === k) window.playCall(k); });
        return;
      }
      badSounds[bad] = true;                                    // dead file: forget it, try the next recording
      delete SOUNDS[k]; store.del(soundKey(k));
      var tried = Object.keys(badSounds).length;
      if (tried <= 20) { bar(true, 'That recording is unavailable — trying another…'); window.playCall(k); }
      else bar(true, 'Recordings aren’t loading right now — try again later');
    };
  })();
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') window.stopAudio(); });

  window.refreshAudio = function (btn) {
    var keys = Object.keys(SPECIES), found = 0, failed = 0, done = 0;
    if (btn) btn.disabled = true;
    setStatus('Fetching sounds…');
    return Promise.all(keys.map(function (k) {
      return findSound(k).then(function (u) { if (u) found++; }, function () { failed++; })
        .then(function () { done++; setStatus(done + '/' + keys.length + ' sounds checked…'); });
    })).then(function () {
      if (btn) btn.disabled = false;
      setStatus(failed === keys.length ? 'Could not reach iNaturalist — sounds will be looked up when you play them'
        : '✓ ' + found + '/' + keys.length + ' species have recordings on iNaturalist' + (failed ? ' · ' + failed + ' couldn\u2019t be checked yet (looked up again when played)' : ''));
    });
  };

  /* ════════════════ LIVE COUNTS / LIKELIHOODS ════════════════ */
  var countsKey = NS + 'counts';
  function fmtDate(t) {
    var d = new Date(t);
    return d.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  }
  function noteText(state, t) {
    var total = Object.keys(OBS).reduce(function (s, k) { return s + (OBS[k] || 0); }, 0);
    var base = 'Likelihoods use ' + total.toLocaleString() + ' research-grade Louisiana iNaturalist records';
    if (state === 'busy') return 'Updating likelihoods from iNaturalist…';
    if (state === 'live') return base + ' · updated ' + fmtDate(t);
    if (state === 'retry') return base + ' · built-in counts — can’t reach iNaturalist right now, will update automatically';
    if (state === 'retry-saved') return base + ' · saved ' + fmtDate(t) + ' — can’t reach iNaturalist right now, will update automatically';
    return base;
  }
  function note(state, t) {
    $$('.nd-counts-note').forEach(function (n) {
      n.textContent = noteText(state, t);
      n.classList.toggle('nd-busy', state === 'busy');
    });
  }
  function applyCounts(counts) {
    Object.keys(counts).forEach(function (k) { if (k in SPECIES && typeof counts[k] === 'number') OBS[k] = counts[k]; });
    TOTAL_OBS = Object.keys(OBS).reduce(function (s, k) { return s + (OBS[k] || 0); }, 0);
    rerender();
  }
  function fetchCounts() {
    var byName = {}, counts = {}, missed = 0;
    function page(n) {
      return inat('observations/species_counts?place_id=' + PLACE + '&quality_grade=research&taxon_id=' + CFG.ancestor + '&per_page=500&page=' + n)
        .then(function (d) {
          (d.results || []).forEach(function (r) { byName[r.taxon.name] = r.count; });
          if ((d.results || []).length === 500 && n < 6) return page(n + 1);
        });
    }
    return (CFG.ancestor ? page(1) : Promise.resolve()).then(function () {
      var missing = Object.keys(SPECIES).filter(function (k) {
        if (sciOf(k) in byName) { counts[k] = byName[sciOf(k)]; return false; }
        return true;
      });
      // Names not matched (taxonomy renames, genus-level entries) are looked up one by one.
      return Promise.all(missing.map(function (k) {
        return inat('observations?taxon_name=' + encodeURIComponent(sciOf(k)) + '&place_id=' + PLACE + '&quality_grade=research&per_page=1')
          .then(function (d) { if (typeof d.total_results === 'number') counts[k] = d.total_results; else missed++; }, function (err) {
            // A 4xx means iNaturalist rejected that name — retrying won't help. Anything else
            // (network, rate limit, timeout) is worth another try later.
            if (!/^HTTP 4/.test(err && err.message || '')) missed++;
          });
      }));
    }).then(function () { return { counts: counts, missed: missed }; });
  }
  // A count of 0 is real data (no research-grade LA records), not a missing value.
  if (typeof window.rarity === 'function') {
    var origRarity = window.rarity;
    window.rarity = function (obs) {
      if (obs === 0) return { label: 'No LA records yet', cls: 'rc-vrare' };
      return origRarity.apply(this, arguments);
    };
  }
  // If an update fails (offline, rate-limited, iNaturalist down) the guide keeps working on the
  // built-in or saved counts and tries again on its own: when the connection comes back, when
  // the tab is shown again, and on a backoff timer — so it never needs a manual reload.
  var PARTIAL_TTL = 30 * 60 * 1000;          // some species missing: try again sooner
  var RETRY_DELAYS = [20000, 60000, 180000, 600000, 1800000];
  var retryCount = 0, retryTimer = null;
  function scheduleCountsRetry() {
    clearTimeout(retryTimer);
    var delay = RETRY_DELAYS[Math.min(retryCount, RETRY_DELAYS.length - 1)];
    retryCount++;
    retryTimer = setTimeout(function () { updateCounts(false); }, delay);
  }
  function retryCountsNow() {
    if (!retryTimer) return;
    clearTimeout(retryTimer); retryTimer = null;
    updateCounts(false);
  }
  window.addEventListener('online', retryCountsNow);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') retryCountsNow(); });

  var inflight = null;
  function updateCounts(force) {
    if (inflight) return inflight;
    var cached = store.get(countsKey);
    if (cached && cached.counts) applyCounts(cached.counts);
    var ttl = cached && cached.partial ? PARTIAL_TTL : COUNT_TTL;
    if (!force && cached && Date.now() - cached.t < ttl) { note('live', cached.t); return Promise.resolve(); }
    clearTimeout(retryTimer); retryTimer = null;
    note('busy');
    $$('.refresh-inat-btn').forEach(function (b) { b.disabled = true; });
    inflight = fetchCounts().then(function (res) {
      if (!Object.keys(res.counts).length) throw new Error('no data');
      // Species that didn't answer this time keep their previously saved count.
      var counts = Object.assign({}, cached && cached.counts, res.counts);
      var t = Date.now();
      store.set(countsKey, { t: t, counts: counts, partial: res.missed > 0 });
      applyCounts(counts);
      note('live', t);
      if (res.missed > 0) scheduleCountsRetry();     // fill in the species that didn't answer (backing off)
      else retryCount = 0;
      if (force) setStatus(res.missed ? '✓ Counts updated (' + res.missed + ' species will be retried automatically)' : '✓ Counts updated from iNaturalist');
    }).catch(function () {
      note(cached ? 'retry-saved' : 'retry', cached && cached.t);
      scheduleCountsRetry();
      if (force) setStatus('Could not reach iNaturalist — using saved counts and retrying automatically');
    }).then(function () {
      inflight = null;
      $$('.refresh-inat-btn').forEach(function (b) { b.disabled = false; });
    });
    return inflight;
  }
  window.refreshInatData = function () { return updateCounts(true); };

  /* ════════════════ RE-RENDER WHATEVER IS ON SCREEN ════════════════ */
  var lastResult = null;
  if (typeof window.showResult === 'function') {
    var origShow = window.showResult;
    window.showResult = function (k) { lastResult = k; return origShow.apply(this, arguments); };
  }
  function visible(id) { var el = document.getElementById(id); return el && el.style.display !== 'none'; }
  function rerender() {
    var grid = $('#gallery-grid');
    if (grid && grid.children.length && typeof buildGallery === 'function') {
      try {
        galleryBuilt = false; grid.textContent = ''; buildGallery();
        var active = $('.filter-btn.active');
        if (active) active.click();
      } catch (e) {}
    }
    try {
      if (visible('key-step') && typeof currentNode !== 'undefined' && currentNode && typeof renderStep === 'function') renderStep(currentNode);
      else if (visible('key-result') && lastResult && typeof buildResult === 'function') {
        var res = $('#key-result');
        res.textContent = '';
        res.appendChild(buildResult(lastResult, true));
      }
    } catch (e) {}
    try { refreshFlowTree(); } catch (e) {}
  }

  /* ════════════════ KEY STRUCTURE ════════════════
     Couplet numbers (the same numbering as the printed key), parents and species paths, so
     every view can say where a species sits in the key and link between them. */
  // Guides store their key in one of two shapes: {root:{q,tip,a:{…},b:{…}}, …} or (Frog)
  // {nodes:{n1:{q,hint,choices:[{label:'A',text,next|result}]}}}. NK is the first shape for
  // both, with lower-case choice letters; the h*/doChoose helpers speak each guide's own state.
  var KEY_FMT = typeof KEY === 'undefined' || !KEY ? null : KEY.root ? 'ab' : KEY.nodes ? 'list' : null;
  var NK = {}, ROOT = 'root';
  if (KEY_FMT === 'ab') NK = KEY;
  else if (KEY_FMT === 'list') {
    ROOT = Object.keys(KEY.nodes)[0];
    Object.keys(KEY.nodes).forEach(function (id) {
      var n = KEY.nodes[id], m = { q: n.q, tip: n.tip || n.hint };
      (n.choices || []).forEach(function (ch) { m[String(ch.label).toLowerCase()] = { text: ch.text, next: ch.next, result: ch.result, label: ch.label }; });
      NK[id] = m;
    });
  }
  var HAS_KEY = !!NK[ROOT];
  function hNode(h) { return h.node != null ? h.node : h.nodeId; }
  function hChoice(h) {
    if (h.choice != null) return h.choice;
    var n = NK[hNode(h)] || {};
    return Object.keys(n).filter(function (c) { return /^[a-z]$/.test(c) && n[c] && n[c].text === h.text; })[0] || 'a';
  }
  function mkHist(node, c) { return KEY_FMT === 'list' ? { nodeId: node, text: NK[node][c].text } : { node: node, choice: c }; }
  function doChoose(c) { if (KEY_FMT === 'list') choose(currentNode, NK[currentNode][c].label); else choose(c); }
  var scratch = document.createElement('div');
  function plain(s) { scratch.innerHTML = String(s == null ? '' : s); return scratch.textContent; }
  function choicesOf(n) { return n ? Object.keys(n).filter(function (c) { return /^[a-z]$/.test(c) && n[c] && n[c].text != null; }) : []; }
  var NUM = {}, PARENT = {}, LEAVES = {};
  if (HAS_KEY) {
    var bfs = [ROOT], nextNum = 1;
    while (bfs.length) {
      var nid = bfs.shift();
      if (NUM[nid] || !NK[nid]) continue;
      NUM[nid] = nextNum++;
      choicesOf(NK[nid]).forEach(function (c) {
        var br = NK[nid][c];
        if (br.next && NK[br.next]) { if (!PARENT[br.next]) PARENT[br.next] = { node: nid, choice: c }; bfs.push(br.next); }
        if (br.result) (LEAVES[br.result] = LEAVES[br.result] || []).push({ node: nid, choice: c });
      });
    }
  }
  function pathToNode(id) { var p = [], guard = 0; while (PARENT[id] && guard++ < 200) { p.unshift(PARENT[id]); id = PARENT[id].node; } return p; }
  function pathToSpecies(k) { var leaf = (LEAVES[k] || [])[0]; return leaf ? pathToNode(leaf.node).concat([leaf]) : []; }
  function speciesUnder(id) {
    var out = [], seen = {};
    (function walk(n, d) {
      if (!NK[n] || d > 60) return;
      choicesOf(NK[n]).forEach(function (c) {
        var br = NK[n][c];
        if (br.result) { if (!seen[br.result]) { seen[br.result] = 1; out.push(br.result); } }
        else if (br.next) walk(br.next, d + 1);
      });
    })(id, 0);
    return out;
  }
  function branchSpp(id, c) { var br = NK[id][c]; return br.result ? [br.result] : speciesUnder(br.next); }
  function byCommon(a, b) { return (OBS[b] || 0) - (OBS[a] || 0); }
  function keyHist() { try { return (typeof history !== 'undefined' && Array.isArray(history)) ? history : null; } catch (e) { return null; } }
  function goToTab(t) { var b = $('.tab-btn[data-tab="' + t + '"]'); if (b && !b.classList.contains('active')) b.click(); }
  function overlayOpen() {
    return ['#modal', '#photo-lb', '#photo-picker'].some(function (s) { var el = $(s); return el && !el.classList.contains('hidden'); });
  }
  window.ndOpenSpecies = function (k) { if (SPECIES[k] && typeof openModal === 'function') openModal(k); };
  function rarityChip(k) {
    var r = rarity(OBS[k]), n = OBS[k] || 0;
    return one('t-rarity-chip', { cls: r.cls, text: r.label + (n > 0 ? ' · ' + n.toLocaleString() + ' LA records' : '') });
  }
  // A species as a small photo button; tapping it opens the species (see the click handler).
  function mini(k) { return one('t-mini', { sp: k, photo: PHOTOS[k], name: nameOf(k) }); }
  function fill(el, nodes) { el.textContent = ''; nodes.forEach(function (n) { el.appendChild(n); }); return el; }
  function pickerMessage(grid, text) { fill(grid, [one('t-picker-message', { text: text })]); }

  /* ════════════════ INTERACTIVE KEY ════════════════ */
  // Jump straight to any couplet (from the flow chart or the trail), with the history the
  // key would have had if you'd answered your way there.
  function startKeyAt(id) {
    var h = keyHist();
    if (!h || !NK[id] || typeof renderStep !== 'function') return;
    goToTab('key');
    h.length = 0;
    pathToNode(id).forEach(function (s) { h.push(mkHist(s.node, s.choice)); });
    ['key-intro', 'key-result'].forEach(function (x) { var el = document.getElementById(x); if (el) el.style.display = 'none'; });
    var st = document.getElementById('key-step'); if (st) st.style.display = 'block';
    renderStep(id);
    pushKeyState();
    var top = $('#key'); if (top) top.scrollIntoView({ block: 'start' });
  }
  window.ndStartKeyAt = startKeyAt;

  function jumpTo(i) {
    var h = keyHist();
    if (!h || i < 0 || i >= h.length) return;
    var target = hNode(h[i]);
    h.splice(i);
    var res = document.getElementById('key-result'); if (res) res.style.display = 'none';
    var st = document.getElementById('key-step'); if (st) st.style.display = 'block';
    renderStep(target);
    replaceKeyState();
  }

  function enhanceStep(id) {
    var h = keyHist() || [];
    var left = speciesUnder(id).sort(byCommon);
    var num = $('#key-step-num');
    if (num) fill(num, [render('t-step-num', { step: h.length + 1, meta: ' · couplet ' + (NUM[id] || '?') + ' · ' + left.length + ' species still possible' })]);
    var trail = $('#key-trail');
    if (trail) {
      if (!h.length) trail.style.display = 'none';
      else {
        trail.style.display = 'flex';
        fill(trail, [one('t-trail-lead')]);
        h.forEach(function (s, i) {
          var node = hNode(s), c = hChoice(s), full = plain((NK[node] && NK[node][c] || {}).text), t = full.length > 48 ? full.slice(0, 46) + '…' : full;
          if (i) trail.appendChild(one('t-trail-sep'));
          trail.appendChild(one('t-trail-btn', { index: i, title: 'Back to this question: ' + full, code: (NUM[node] || '') + c, text: t }));
        });
      }
    }
    var choices = choicesOf(NK[id]);
    $$('#choices-wrap .choice-item').forEach(function (item, idx) {
      var c = choices[idx];
      if (!c || $('.nd-leads', item)) return;
      var spp = branchSpp(id, c).slice().sort(byCommon);
      item.appendChild(one('t-leads', spp.length === 1 ? { one: nameOf(spp[0]) } : {
        many: 'Leads to ' + spp.length + ' species: ' + spp.slice(0, 3).map(nameOf).join(', ') + (spp.length > 3 ? ', +' + (spp.length - 3) + ' more' : '')
      }));
    });
    // The species still in play, most frequently recorded first.
    var card = $('#key-step .question-card');
    if (!card) return;
    var strip = $('#nd-possible');
    if (!strip) {
      strip = one('t-possible');
      if (store.get(NS + 'possibleOpen')) strip.open = true;
      strip.addEventListener('toggle', function () { store.set(NS + 'possibleOpen', strip.open); });
      card.parentNode.insertBefore(strip, card.nextSibling);
    }
    $('summary', strip).textContent = left.length + ' species still possible — tap to compare them';
    fill($('.nd-mini-grid', strip), left.map(mini));
    if (!$('#nd-key-hint')) strip.parentNode.insertBefore(one('t-key-hint'), strip.nextSibling);
  }
  if (HAS_KEY && typeof window.renderStep === 'function') {
    var origRender = window.renderStep;
    window.renderStep = function (id) {
      var r = origRender.apply(this, arguments);
      try { enhanceStep(id); } catch (e) {}
      return r;
    };
  }

  // The phone / browser Back button steps back through the key instead of leaving the page.
  function keyDepth() { var h = keyHist(); return h ? h.length : 0; }
  function keyState() { return { ndKey: keyDepth(), ndRes: visible('key-result') }; }
  function pushKeyState() { try { window.history.pushState(keyState(), ''); } catch (e) {} }
  function replaceKeyState() { try { window.history.replaceState(keyState(), ''); } catch (e) {} }
  var origGoBack = typeof window.goBack === 'function' ? window.goBack : null;
  if (HAS_KEY && origGoBack) {
    ['startKey', 'choose'].forEach(function (fn) {
      var orig = window[fn];
      if (typeof orig !== 'function') return;
      window[fn] = function () {
        var r = orig.apply(this, arguments);
        var st = window.history.state;
        if (fn === 'startKey' && st && st.ndKey != null) replaceKeyState(); else pushKeyState();
        return r;
      };
    });
    window.goBack = function () {
      var st = window.history.state;
      if (st && st.ndKey != null) { window.history.back(); return; }   // popstate does the work
      return origGoBack.apply(this, arguments);
    };
    window.addEventListener('popstate', function (e) {
      var st = e.state, target = st && st.ndKey != null ? st.ndKey : -1, guard = 0;
      if (target === -1) {
        if (visible('key-step') || visible('key-result')) {
          var h = keyHist(); if (h) h.length = 0;
          ['key-step', 'key-result'].forEach(function (x) { var el = document.getElementById(x); if (el) el.style.display = 'none'; });
          var intro = document.getElementById('key-intro'); if (intro) intro.style.display = 'block';
        }
        return;
      }
      while (guard++ < 200 && (keyDepth() > target || (keyDepth() === target && visible('key-result') && !st.ndRes))) origGoBack();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || overlayOpen()) return;
    var t = e.target;
    if (t && (/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName) || t.isContentEditable)) return;
    var key = $('#key');
    if (!key || !key.classList.contains('active')) return;
    if (visible('key-step')) {
      var k = e.key.toLowerCase();
      var choices = choicesOf(NK[currentNode]);
      var idx = k.length === 1 ? (k >= 'a' && k <= 'z' ? choices.indexOf(k) : (k >= '1' && k <= '9' ? +k - 1 : -1)) : -1;
      if (idx >= 0 && choices[idx]) { e.preventDefault(); doChoose(choices[idx]); return; }
    }
    if ((e.key === 'Backspace' || e.key === 'ArrowLeft') && (visible('key-step') || visible('key-result'))) { e.preventDefault(); goBack(); }
  });

  /* ════════════════ SPECIES DETAILS ════════════════ */
  var LICENSE_LABEL = { 'cc0': 'CC0', 'cc-by': 'CC BY', 'cc-by-sa': 'CC BY-SA', 'cc-by-nc': 'CC BY-NC', 'cc-by-nc-sa': 'CC BY-NC-SA' };
  // "Photo: <name> · iNaturalist · CC BY-NC", linked to the photo's source page.
  function credit(k) {
    var i = photoInfo(k);
    if (!i) return null;
    return render('t-credit', { by: i.by || 'unknown', page: i.page, source: i.src === 'commons' ? 'Wikimedia Commons' : 'iNaturalist',
      license: i.license_label || LICENSE_LABEL[i.license] || String(i.license || '').toUpperCase() });
  }
  function lookalikes(k) {
    var leaf = (LEAVES[k] || [])[0], out = [], cur = leaf && leaf.node, guard = 0;
    while (cur && out.length < 4 && guard++ < 8) {
      speciesUnder(cur).sort(byCommon).forEach(function (s) { if (s !== k && out.indexOf(s) < 0 && out.length < 4) out.push(s); });
      cur = PARENT[cur] && PARENT[cur].node;
    }
    return out;
  }
  // Similar species, how the key gets here, and links: put above the card's buttons.
  function speciesExtras(k) {
    var frag = document.createDocumentFragment(), path = pathToSpecies(k), sim = lookalikes(k);
    if (sim.length) {
      var box = one('t-similar');
      fill(slot(box, 'grid'), sim.map(mini));
      frag.appendChild(box);
    }
    if (path.length) {
      var kp = one('t-keypath', { summary: 'How the key reaches this species (' + path.length + ' step' + (path.length === 1 ? '' : 's') + ')' });
      fill(slot(kp, 'steps'), path.map(function (s) { return one('t-keypath-step', { code: NUM[s.node] + s.choice, text: plain(NK[s.node][s.choice].text) }); }));
      frag.appendChild(kp);
    }
    if (path.length) frag.appendChild(one('t-sp-links', { sp: k }));
    return frag;
  }
  if (typeof window.buildResult === 'function') {
    var origResult = window.buildResult;
    window.buildResult = function (k) {
      var card = origResult.apply(this, arguments);
      var missing = $('.result-photo-missing', card);
      if (missing) missing.replaceWith(one('t-no-photo', { url: 'https://www.inaturalist.org/taxa/search?q=' + encodeURIComponent(sciOf(k)) }));
      var line = $('.result-credit', card), c = PHOTOS[k] ? credit(k) : document.createDocumentFragment();
      if (line && c) fill(line, [c]);
      var actions = $('.result-actions', card);
      if (actions && !$('.nd-similar, .nd-keypath', card)) actions.parentNode.insertBefore(speciesExtras(k), actions);
      return card;
    };
  }

  /* ════════════════ GALLERY: SEARCH, SORT, PHOTO BUTTON ════════════════ */
  function cardKey(card) {
    if (card.dataset.ndkey) return card.dataset.ndkey;
    var m = /openModal\('([^']+)'\)/.exec(card.getAttribute('onclick') || '');
    if (m) card.dataset.ndkey = m[1];
    return m ? m[1] : null;
  }
  var gal = { q: '', sort: store.get(NS + 'galSort') || 'name' };
  function applyGallery() {
    var grid = $('#gallery-grid');
    if (!grid) return;
    var cards = $$('.sp-card', grid);
    var q = gal.q.trim().toLowerCase();
    var cmp = {
      name: function (a, b) { return nameOf(a).localeCompare(nameOf(b)); },
      common: function (a, b) { return byCommon(a, b) || nameOf(a).localeCompare(nameOf(b)); },
      rare: function (a, b) { return (OBS[a] || 0) - (OBS[b] || 0) || nameOf(a).localeCompare(nameOf(b)); },
      sci: function (a, b) { return String(sciOf(a)).localeCompare(String(sciOf(b))); },
      family: function (a, b) { return String(SPECIES[a].family || '').localeCompare(String(SPECIES[b].family || '')) || nameOf(a).localeCompare(nameOf(b)); },
      // seasonal guides: most likely to be seen this month first (see seasonOf in guide-app.js)
      season: typeof obsThisMonth === 'function' ? function (a, b) { return obsThisMonth(b) - obsThisMonth(a) || nameOf(a).localeCompare(nameOf(b)); } : null,
    }[gal.sort] || null;
    if (cmp) cards.slice().sort(function (x, y) { return cmp(cardKey(x), cardKey(y)); }).forEach(function (c) { grid.appendChild(c); });
    var shown = 0;
    cards.forEach(function (c) {
      var k = cardKey(c), sp = SPECIES[k] || {};
      var hay = (nameOf(k) + ' ' + sciOf(k) + ' ' + (sp.family || '')).toLowerCase();
      c.classList.toggle('nd-hide', !!q && hay.indexOf(q) < 0);
      if (!c.classList.contains('hidden') && !c.classList.contains('nd-hide')) shown++;
    });
    var count = $('#nd-gal-count');
    if (count) count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' species';
    var none = $('#nd-gal-none');
    if (none) none.style.display = shown ? 'none' : 'block';
  }
  function galleryTools() {
    var grid = $('#gallery-grid');
    if (!grid || $('#nd-gal-tools')) return;
    grid.parentNode.insertBefore(one('t-gal-tools', { seasonLabel: seasonalKey() ? 'Most seen in ' + MONTH_NAMES[NOW_MONTH] : '' }), grid);
    grid.parentNode.insertBefore(one('t-gal-none'), grid.nextSibling);
    $('#nd-gal-sort').value = gal.sort;
    if ($('#nd-gal-sort').value !== gal.sort) gal.sort = $('#nd-gal-sort').value = 'name';
    $('#nd-gal-q').addEventListener('input', function (e) { gal.q = e.target.value; applyGallery(); });
    $('#nd-gal-sort').addEventListener('change', function (e) { gal.sort = e.target.value; store.set(NS + 'galSort', gal.sort); applyGallery(); });
  }
  if (typeof window.buildGallery === 'function') {
    var galleryWithAudio = window.buildGallery;
    window.buildGallery = function () {
      var r = galleryWithAudio.apply(this, arguments);
      try {
        galleryTools();
        $$('#gallery-grid .sp-card').forEach(function (card) {
          var k = cardKey(card), body = $('.sp-body', card) || card;
          if (!k || $('.nd-card-photo-btn', card) || !$('#photo-picker')) return;
          var b = one('t-card-photo-btn', { title: 'Choose a different photo for ' + nameOf(k) });
          b.addEventListener('click', function (e) { e.stopPropagation(); openPhotoPicker(k, e); });
          body.appendChild(b);
        });
        applyGallery();
      } catch (e) {}
      return r;
    };
  }
  if (typeof window.filterGallery === 'function') {
    var origFilter = window.filterGallery;
    window.filterGallery = function () { var r = origFilter.apply(this, arguments); applyGallery(); return r; };
  }

  /* ════════════════ PHOTO SELECTION ════════════════ */
  // "Featured" uses the photos iNaturalist's curators chose to represent each species: the
  // most reliably good, typical-looking image. Observation sorts remain for variety.
  var FEATURED = '__featured';
  var idCache = store.get(NS + 'taxonIds') || {};
  function medium(url) { return String(url || '').replace(/\/(square|small|thumb|large|original)\./, '/medium.'); }
  function photoPage(p) {
    if (p.page) return p.page;
    if (p.obs_id) return 'https://www.inaturalist.org/observations/' + p.obs_id;
    return p.photo_id ? 'https://www.inaturalist.org/photos/' + p.photo_id : '';
  }
  // The best default among curator-ordered photos: curators' order first, but a portrait or
  // low-resolution photo gives way to a later landscape one, because the key's photo cards are
  // wide and short. (tools/update_photos.py makes the same choice for the built-in photos.)
  function photoScore(p, rank) {
    var w = p.w || 0, h = p.h || 0, s = rank;
    if (w && h && h > w * 1.05) s += 2.5;
    if (Math.max(w, h) && Math.max(w, h) < 800) s += 2;
    return s;
  }
  function bestOf(list) {
    var best = null, bestScore = Infinity;
    (list || []).slice(0, 6).forEach(function (p, i) { var sc = photoScore(p, i); if (sc < bestScore) { best = p; bestScore = sc; } });
    return best || (list || [])[0] || null;
  }
  function resolveTaxonIds(keys) {
    var need = keys.filter(function (k) { return !idCache[k] && sciOf(k); });
    return Promise.all(need.map(function (k) {
      return inat('taxa?q=' + encodeURIComponent(sciOf(k)) + '&per_page=10').then(function (d) {
        var sci = String(sciOf(k)).toLowerCase(), res = d.results || [];
        var parts = sci.split(' ');
        var hit = res.filter(function (t) { return String(t.name).toLowerCase() === sci; })[0] ||
          res.filter(function (t) { return String(t.matched_term || '').toLowerCase() === sci; })[0] ||
          // an old name matched through a synonym ("Hyla cinerea" -> "Hyla cinerea cinerea")
          res.filter(function (t) { return t.rank === 'species' && String(t.matched_term || '').toLowerCase().indexOf(sci + ' ') === 0; })[0] ||
          // a species since demoted to a subspecies ("Catocala charlottae" -> "Catocala praeclara charlottae")
          res.filter(function (t) {
            var n = String(t.name).toLowerCase().split(' ');
            return t.rank === 'subspecies' && parts.length === 2 && n[0] === parts[0] && n[n.length - 1] === parts[1];
          })[0] ||
          // moved to another genus ("Troglodytes hiemalis" -> "Nannus hiemalis")
          res.filter(function (t) {
            var n = String(t.name).toLowerCase().split(' '), m = String(t.matched_term || '').toLowerCase().split(' ');
            return t.rank === 'species' && parts.length === 2 && n[n.length - 1] === parts[1] && m.indexOf(parts[0]) >= 0 && m[m.length - 1] === parts[1];
          })[0];
        if (hit) idCache[k] = hit.id;
      }, function () {});
    })).then(function () { store.set(NS + 'taxonIds', idCache); return idCache; });
  }
  function photoCredit(ph) {
    var name = ph.attribution_name;
    if (!name) { var m = /\(c\)\s*([^,]+)/i.exec(ph.attribution || ''); name = m ? m[1] : ''; }
    return String(name).replace(/©|\(c\)/gi, '').trim();
  }
  function featuredPhotos(keys) {           // -> { key: [photo, …] }
    return resolveTaxonIds(keys).then(function () {
      var ids = keys.map(function (k) { return idCache[k]; }).filter(Boolean), out = {}, chunks = [];
      for (var i = 0; i < ids.length; i += 30) chunks.push(ids.slice(i, i + 30));
      return Promise.all(chunks.map(function (ch) {
        return inat('taxa/' + ch.join(',')).then(function (d) {
          (d.results || []).forEach(function (t) {
            var k = keys.filter(function (x) { return idCache[x] === t.id; })[0];
            if (!k) return;
            var list = (t.taxon_photos || []).map(function (tp) { return tp.photo; });
            if (!list.length && t.default_photo) list = [t.default_photo];
            out[k] = list.filter(function (p) { return p && USABLE[p.license_code]; }).map(function (p) {
              var d = p.original_dimensions || {};
              return { url: medium(p.url || p.medium_url), by: photoCredit(p), license: p.license_code, taxon_id: t.id,
                photo_id: p.id, page: p.id ? 'https://www.inaturalist.org/photos/' + p.id : '', w: d.width, h: d.height };
            });
          });
        });
      })).then(function () { return out; });
    });
  }
  function refreshFeaturedPhotos() {
    var all = Object.keys(SPECIES), updated = 0;
    $$('.refresh-photo-btn').forEach(function (b) { b.disabled = true; });
    setStatus('Fetching featured photos from iNaturalist…');
    return featuredPhotos(all).then(function (got) {
      all.forEach(function (k) {
        var p = bestOf(got[k]);
        if (!p) return;
        store.set(refreshedKey(k), { url: p.url, by: p.by, license: p.license, page: photoPage(p) });
        if (!chosenPhoto(k)) { PHOTOS[k] = p.url; SPECIES[k].by = p.by; }
        updated++;
      });
      all.forEach(paint);
      rerender();
      var missing = all.length - updated;
      setStatus('✓ ' + updated + '/' + all.length + ' featured photos' + (missing ? ' · ' + missing + ' kept their current photo (none featured with a reusable license)' : ''));
    }, function () {
      setStatus('Could not reach iNaturalist — photos unchanged. Try again when you’re online.');
    }).then(function () { $$('.refresh-photo-btn').forEach(function (b) { b.disabled = false; }); });
  }

  // Every species gets a photo: any the page has no photo of are fetched in the background
  // (iNaturalist's featured photos, else the most-favorited research-grade observation photo)
  // and saved, so this happens once per browser.
  function topObservationPhoto(k) {
    var taxon = idCache[k] ? 'taxon_id=' + idCache[k] : 'taxon_name=' + encodeURIComponent(sciOf(k));
    return inat('observations?' + taxon + '&quality_grade=research&photos=true&order_by=votes&order=desc' +
      '&photo_license=' + Object.keys(USABLE).join(',') + '&per_page=20').then(function (d) {
      var list = [];
      (d.results || []).forEach(function (o) {
        var p = (o.photos || []).filter(function (x) { return USABLE[x.license_code]; })[0];
        if (!p) return;
        var dim = p.original_dimensions || {};
        list.push({ url: medium(p.url), by: photoCredit(p) || (o.user ? o.user.login : ''), license: p.license_code,
          page: 'https://www.inaturalist.org/observations/' + o.id, w: dim.width, h: dim.height });
      });
      return bestOf(list);
    });
  }
  function autoFillMissingPhotos() {
    var missing = Object.keys(SPECIES).filter(function (k) { return !PHOTOS[k] && sciOf(k); });
    if (!missing.length) return;
    function use(k, p) {
      if (!p || PHOTOS[k]) return;
      store.set(autoKey(k), { url: p.url, by: p.by, license: p.license, page: photoPage(p) });
      PHOTOS[k] = p.url;
    }
    featuredPhotos(missing).then(function (got) {
      missing.forEach(function (k) { use(k, bestOf(got[k])); });
      return Promise.all(missing.filter(function (k) { return !PHOTOS[k]; }).map(function (k) {
        return topObservationPhoto(k).then(function (p) { use(k, p); }, function () {});
      }));
    }).then(function () {
      if (missing.some(function (k) { return PHOTOS[k]; })) { missing.forEach(paint); rerender(); }
    }, function () {});
  }
  setTimeout(autoFillMissingPhotos, 0);

  // Photo picker: featured photos first, a Louisiana-only choice, an adults / living filter,
  // more photos per page with "Show more", and a link to each source observation.
  var ND_SORTS = [
    { label: 'Featured', desc: 'Chosen by iNaturalist curators', featured: true },
    { label: 'Most Favorited', desc: 'Top-voted research-grade', params: 'quality_grade=research&order_by=votes&order=desc' },
    { label: 'From Louisiana', desc: 'Top-voted Louisiana records', params: 'quality_grade=research&place_id=' + PLACE + '&order_by=votes&order=desc' },
    { label: 'Most Recent', desc: 'Latest research-grade', params: 'quality_grade=research&order_by=observed_on&order=desc' },
  ];
  var ANNOT = { any: '', adult: '&term_id=1&term_value_id=2', alive: '&term_id=17&term_value_id=18' };
  var picker = { key: null, sort: 0, page: 1, seen: {}, token: 0 };
  function pickerSetup() {
    var box = $('#photo-picker .photo-picker-box');
    if (!box || $('#nd-picker-opts')) return;
    var bar = $('.picker-sort-bar', box);
    if (bar) {
      fill(bar, [one('t-picker-show-label')].concat(ND_SORTS.map(function (s, i) {
        return one('t-nd-picker-sort', { index: i, cls: i ? '' : 'active', desc: s.desc, label: s.label });
      })));
      bar.addEventListener('click', function (e) {
        var b = e.target.closest('[data-nd-sort]');
        if (!b) return;
        $$('.picker-sort-btn', bar).forEach(function (x) { x.classList.toggle('active', x === b); });
        loadPicker(picker.key, +b.dataset.ndSort, true);
      });
    }
    var opts = one('t-picker-opts');
    (bar || box).parentNode === box ? box.insertBefore(opts, (bar || box).nextSibling) : box.appendChild(opts);
    var sel = $('#nd-picker-annot', opts);
    sel.value = store.get('nd:pickerAnnot') || 'any';
    sel.addEventListener('change', function () { store.set('nd:pickerAnnot', sel.value); loadPicker(picker.key, picker.sort, true); });
  }
  function pickerCard(k, p, desc) {
    var stored = chosenPhoto(k);
    var div = one('t-nd-picker-option', {
      cls: (stored ? stored.url === p.url : PHOTOS[k] === p.url) ? 'chosen' : '', url: p.url, name: nameOf(k), desc: desc,
      by: p.by, license: LICENSE_LABEL[p.license] || p.license || '',
      obsUrl: p.obs_id ? 'https://www.inaturalist.org/observations/' + p.obs_id : ''
    });
    $('img', div).addEventListener('error', function () { div.remove(); });
    div.addEventListener('click', function (e) { if (e.target.closest('a')) return; applyPickerChoice(k, p, div); });
    return div;
  }
  function loadPicker(k, sortIdx, reset) {
    if (!k) return;
    var grid = $('#picker-grid');
    if (!grid) return;
    var tok = ++picker.token;
    if (reset) { picker.page = 1; picker.seen = {}; pickerMessage(grid, 'Fetching photos from iNaturalist…'); }
    picker.key = k; picker.sort = sortIdx;
    var s = ND_SORTS[sortIdx], annot = ANNOT[($('#nd-picker-annot') || {}).value || 'any'] || '';
    var more = $('#nd-picker-more'); if (more) more.remove();
    function stillHere() { var box = $('#photo-picker'); return tok === picker.token && box && !box.classList.contains('hidden'); }
    var req = s.featured
      ? featuredPhotos([k]).then(function (got) { return { photos: got[k] || [], more: false }; })
      : inat('observations?taxon_name=' + encodeURIComponent(sciOf(k)) + '&' + s.params + annot + '&photos=true&per_page=30&page=' + picker.page).then(function (d) {
          var photos = [];
          (d.results || []).forEach(function (obs) {
            (obs.photos || []).filter(function (p) { return USABLE[p.license_code]; }).slice(0, 2).forEach(function (p) {
              var url = medium(p.url);
              if (picker.seen[url]) return;
              picker.seen[url] = 1;
              photos.push({ url: url, by: obs.user ? obs.user.login : '', license: p.license_code, obs_id: obs.id });
            });
          });
          return { photos: photos, more: (d.results || []).length === 30 && picker.page < 10 };
        });
    req.then(function (res) {
      if (!stillHere()) return;
      if (reset) grid.textContent = '';
      res.photos.forEach(function (p) { grid.appendChild(pickerCard(k, p, s.desc)); });
      if (!grid.children.length) {
        pickerMessage(grid, s.featured ? 'iNaturalist has no featured photo with a reusable license for this species. Try “Most Favorited”.' : 'No photos with a reusable license match these settings. Try another option above.');
      }
      if (res.more) {
        var b = one('t-picker-more');
        b.addEventListener('click', function () { picker.page++; b.disabled = true; b.textContent = 'Loading…'; loadPicker(k, sortIdx, false); });
        grid.parentNode.appendChild(b);
      }
    }, function () {
      if (!stillHere()) return;
      if (reset) pickerMessage(grid, 'Can’t reach iNaturalist right now — reconnecting automatically…');
      waitOnline(10000).then(function () { if (stillHere()) loadPicker(k, sortIdx, reset); });
    });
  }
  if (typeof window.openPhotoPicker === 'function') {
    var origOpenPicker = window.openPhotoPicker;
    window.openPhotoPicker = function (k) {
      pickerSetup();
      var r = origOpenPicker.apply(this, arguments);   // sets title/visibility and calls loadPickerGrid
      return r;
    };
    window.loadPickerGrid = function (k) {
      pickerSetup();
      $$('#photo-picker .picker-sort-btn').forEach(function (b, i) { b.classList.toggle('active', i === 0); });
      loadPicker(k, 0, true);
    };
    window.setPickerSort = function (idx) { loadPicker(picker.key, idx, true); };
  }

  /* ════════════════ TAB BAR: FIND A SPECIES + DATA MENU ════════════════ */
  function tabTools() {
    var inner = $('.tabs .tabs-inner') || $('.tabs-inner');
    if (!inner || $('#nd-tabtools')) return;
    var oldSel = $('.photo-sort-select');
    var names = Object.keys(SPECIES).sort(function (a, b) { return nameOf(a).localeCompare(nameOf(b)); });
    var wrap = one('t-tabtools', { featured: FEATURED });
    var list = slot(wrap, 'names'), sources = slot(wrap, 'sources');
    names.forEach(function (k) { list.appendChild(one('t-find-option', { name: nameOf(k), sci: sciOf(k) })); });
    if (oldSel) Array.prototype.forEach.call(oldSel.options, function (o) { sources.add(new Option(o.text, o.value)); });
    inner.appendChild(wrap);
    var find = $('#nd-find');
    function pick() {
      var v = find.value.trim().toLowerCase();
      if (!v) return;
      var k = names.filter(function (x) { return nameOf(x).toLowerCase() === v || String(sciOf(x)).toLowerCase() === v; })[0];
      if (!k) { var hits = names.filter(function (x) { return (nameOf(x) + ' ' + sciOf(x)).toLowerCase().indexOf(v) >= 0; }); if (hits.length === 1) k = hits[0]; }
      if (k) { find.value = ''; find.blur(); window.ndOpenSpecies(k); }
    }
    find.addEventListener('change', pick);
    find.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); pick(); } });
    $('#nd-reset-photos').addEventListener('click', function () {
      var n = 0;
      Object.keys(SPECIES).forEach(function (k) {
        if (!chosenPhoto(k)) return;
        store.del('pp:' + k); n++;
        var r = effectivePhoto(k);
        PHOTOS[k] = r ? r.url : ORIGINAL[k];
        paint(k);
      });
      rerender();
      setStatus(n ? '✓ Undid ' + n + ' photo choice' + (n === 1 ? '' : 's') : 'You haven’t chosen any photos in this guide.');
    });
    document.addEventListener('click', function (e) {
      var m = $('#nd-data-menu');
      if (m && m.open && !m.contains(e.target)) m.open = false;
    });
  }

  /* ════════════════ FLOW CHART: TREE, CHART AND NUMBERED KEY ════════════════ */
  var fc = { view: store.get(NS + 'fcView') || 'tree', zoom: null, hl: null, built: false };
  function fcHeader() {
    var bar = $('.fc-header-bar');
    if (!bar || $('#nd-fc-tools')) return;
    var subs = $('.fc-subtabs', bar);
    if (subs) fill(subs, [['tree', 'Tree'], ['visual', 'Chart'], ['numbered', 'Numbered key']].map(function (v) {
      return one('t-fc-subtab', { view: v[0], label: v[1] });
    }));
    var tools = one('t-fc-tools');
    bar.appendChild(tools);
    var tree = one('t-fc-tree');
    var vis = $('#fc-visual');
    vis.parentNode.insertBefore(tree, vis);
    // Views go in a main column; wide screens also get the species panel beside them.
    var layout = one('t-fc-layout'), main = $('.fc-main', layout);
    vis.parentNode.insertBefore(layout, tree);
    [tree, vis, $('#fc-numbered')].forEach(function (s) { if (s) main.appendChild(s); });
    fill($('#fc-aside', layout), [one('t-fc-aside-empty')]);
    var full = $('#nd-fc-full'), fcPanel = $('#flowchart');
    if (!fcPanel.requestFullscreen) full.remove();
    else full.addEventListener('click', function () {
      if (document.fullscreenElement) document.exitFullscreen(); else fcPanel.requestFullscreen();
    });
    document.addEventListener('fullscreenchange', function () {
      full.textContent = document.fullscreenElement ? '✕ Exit full screen' : '⛶ Full screen';
      if (fc.view === 'visual') requestAnimationFrame(updateMini);
    });
    var find = $('#nd-fc-find');
    function go() {
      var v = find.value.trim().toLowerCase();
      if (!v) return;
      var k = Object.keys(SPECIES).filter(function (x) { return nameOf(x).toLowerCase() === v || String(sciOf(x)).toLowerCase() === v; })[0];
      if (!k) { var hits = Object.keys(SPECIES).filter(function (x) { return (nameOf(x) + ' ' + sciOf(x)).toLowerCase().indexOf(v) >= 0; }); if (hits.length === 1) k = hits[0]; }
      if (k) highlight(k, true);
    }
    find.addEventListener('change', go);
    find.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    $('#nd-fc-clear').addEventListener('click', function () { find.value = ''; highlight(null); });
  }
  var HINTS = {
    tree: 'Open a branch to follow the key. Each answer shows how many species it leads to; tap a species for details, or “Key from here” to continue in the interactive key.',
    visual: 'Read left to right. Drag to move around (or use the overview in the corner); − / + or Ctrl + scroll to zoom. Tap a question to key from there, or a species for details.',
    numbered: 'A traditional printed key: at each couplet choose a or b, then follow “→” to the next couplet. Tap numbers and names to jump.',
  };
  window.fcShow = function (view) {
    if (!/^(tree|visual|numbered)$/.test(view)) view = 'tree';
    fc.view = view;
    store.set(NS + 'fcView', view);
    $$('.fc-sec').forEach(function (s) { s.classList.toggle('on', s.id === 'fc-' + view); });
    $$('.fc-sub').forEach(function (b) { b.classList.toggle('on', b.dataset.fcView === view); });
    $$('.nd-fc-only').forEach(function (s) { s.style.display = s.dataset.for === view ? '' : 'none'; });
    var hint = $('#fc-hint');
    if (hint) { hint.style.display = 'block'; hint.textContent = HINTS[view]; }
    if (view === 'visual') requestAnimationFrame(function () { if (fc.zoom == null) zoom('read'); else updateMini(); });
  };
  // Wide screens: a tapped species shows in the panel beside the chart, and its path lights up.
  function asideOn() { var a = $('#fc-aside'); return !!(a && a.getClientRects().length); }
  function showInAside(k) {
    var a = $('#fc-aside');
    fill(a, [one('t-fc-aside-head', { sp: k }), buildResult(k)]);
    a.scrollTop = 0;
    highlight(k, false);
  }

  function leaf(k) {
    var b = one('t-fct-leaf', { sp: k, photo: PHOTOS[k], name: nameOf(k), sci: sciOf(k) });
    slot(b, 'text').appendChild(rarityChip(k));
    return b;
  }
  function treeNode(id, depth) {
    var n = NK[id];
    var node = one('t-fct-node', { id: id, num: NUM[id], numId: 'fct-' + NUM[id], q: plain(n.q), tip: n.tip ? plain(n.tip) : '' });
    var branches = slot(node, 'branches');
    choicesOf(n).forEach(function (c) {
      var br = n[c], head = render('t-fct-head', { letter: c.toUpperCase(), text: plain(br.text) }), el;
      if (br.result) {
        el = one('t-fct-leaf-branch', { id: id, choice: c });
        slot(el, 'head').appendChild(head);
        el.appendChild(leaf(br.result));
      } else {
        el = one('t-fct-branch', { id: id, choice: c, count: speciesUnder(br.next).length + ' species' });
        var sum = slot(el, 'head');
        sum.insertBefore(head, sum.firstChild);
        el.open = depth < 1;
        el.appendChild(treeNode(br.next, depth + 1));
      }
      branches.appendChild(el);
    });
    return node;
  }
  function renderTree() {
    var box = $('#fc-tree');
    if (!box || !HAS_KEY) return;
    var top = one('t-fct');
    top.appendChild(treeNode(ROOT, 0));
    fill(box, [top]);
  }
  function refreshFlowTree() {
    if (!fc.built) return;
    var open = $$('#fc-tree details.fct-br[open]').map(function (d) { return d.dataset.node + ':' + d.dataset.choice; });
    renderTree();
    $$('#fc-tree details.fct-br').forEach(function (d) { d.open = open.indexOf(d.dataset.node + ':' + d.dataset.choice) >= 0; });
    if (fc.hl) highlight(fc.hl, false);
  }

  // Left-to-right chart: every question and answer is shown in full (wrapped, never cut off).
  function wrapText(t, max) {
    var words = plain(t).split(/\s+/), lines = [], cur = '';
    words.forEach(function (w) {
      if (!w) return;
      var next = cur ? cur + ' ' + w : w;
      if (next.length > max && cur) { lines.push(cur); cur = w; } else cur = next;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function renderChart() {
    var box = $('#fc-visual');
    if (!box || !HAS_KEY) return;
    var QW = 230, LW = 190, RW = 170, COL = QW + LW + 40, LH = 14, ROWGAP = 14;
    var nodes = {}, order = [], leaves = [], edges = [], y = 0, maxDepth = 0;
    // Each subtree owns a horizontal band [start, y); a question taller than its children's
    // band widens it, so boxes in the same column can never overlap.
    function lay(id, depth) {
      var n = NK[id], lines = wrapText(n.q, 34);
      var h = lines.length * LH + 30;
      var startY = y, leafStart = leaves.length, nodeStart = order.length;
      maxDepth = Math.max(maxDepth, depth);
      var kids = choicesOf(n).map(function (c) {
        var br = n[c], label = wrapText(br.text, 28), lh = label.length * 12 + 10, child;
        if (br.result) {
          var nm = wrapText(nameOf(br.result), 24), rh = nm.length * 14 + 26, slot = Math.max(rh, lh) + ROWGAP;
          child = { leaf: br.result, x: (depth + 1) * COL, y: y + (slot - rh) / 2, h: rh, nm: nm, cy: y + slot / 2 };
          leaves.push(child);
          y += slot;
        } else child = lay(br.next, depth + 1);
        edges.push({ from: id, c: c, label: label, lh: lh, to: child });
        return child;
      });
      var need = h + ROWGAP - (y - startY);
      if (need > 0) {
        var d = need / 2;
        leaves.slice(leafStart).forEach(function (r) { r.y += d; r.cy += d; });
        order.slice(nodeStart).forEach(function (k) { nodes[k].y += d; nodes[k].cy += d; });
        y += need;
      }
      var cy = (kids[0].cy + kids[kids.length - 1].cy) / 2;
      var top = Math.max(startY, Math.min(cy - h / 2, y - h));
      nodes[id] = { id: id, x: depth * COL, y: top, h: h, lines: lines, cy: top + h / 2 };
      order.push(id);
      return nodes[id];
    }
    lay(ROOT, 0);
    var W = (maxDepth + 1) * COL + RW + 20, H = y + 20;
    Object.keys(nodes).forEach(function (id) { H = Math.max(H, nodes[id].y + nodes[id].h + 20); });
    var svg = svgEl('svg', { class: 'fcv', viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, 'data-w': W, 'data-h': H, 'data-root-y': nodes[ROOT].cy, 'font-family': 'Trebuchet MS, Arial, sans-serif' });
    var add = function (parent, tag, attrs, text) { return parent.appendChild(svgEl(tag, attrs, text)); };
    edges.forEach(function (e) {
      var p = nodes[e.from], x1 = p.x + QW, y1 = p.cy, x2 = e.to.x, y2 = e.to.cy;
      add(svg, 'path', { class: 'fcv-edge', 'data-node': e.from, 'data-choice': e.c, fill: 'none',
        d: 'M' + x1 + ',' + y1 + ' C' + (x1 + 26) + ',' + y1 + ' ' + (x1 + 4) + ',' + y2 + ' ' + (x1 + 30) + ',' + y2 + ' L' + x2 + ',' + y2 });
      var lx = x1 + 26, ly = y2 - e.lh / 2;
      var g = add(svg, 'g', { class: 'fcv-label', 'data-node': e.from, 'data-choice': e.c });
      add(g, 'title', {}, plain(NK[e.from][e.c].text));
      add(g, 'rect', { x: lx, y: ly, width: LW, height: e.lh, rx: 4 });
      add(g, 'circle', { cx: lx + 11, cy: ly + 11, r: 7 });
      add(g, 'text', { class: 'fcv-letter', x: lx + 11, y: ly + 14.5, 'text-anchor': 'middle' }, e.c.toUpperCase());
      e.label.forEach(function (l, i) { add(g, 'text', { x: lx + 23, y: ly + 14 + i * 12 }, l); });
    });
    Object.keys(nodes).forEach(function (id) {
      var n = nodes[id];
      var g = add(svg, 'g', { class: 'fcv-q', 'data-start': id, 'data-node': id, tabindex: 0, role: 'button', 'aria-label': 'Key from question ' + NUM[id] });
      add(g, 'title', {}, 'Tap to continue the interactive key from here');
      add(g, 'rect', { x: n.x, y: n.y, width: QW, height: n.h, rx: 6 });
      add(g, 'text', { class: 'fcv-num', x: n.x + 10, y: n.y + 16 }, NUM[id]);
      n.lines.forEach(function (l, i) { add(g, 'text', { x: n.x + 10, y: n.y + 32 + i * LH }, l); });
    });
    leaves.forEach(function (r) {
      var sci = String(sciOf(r.leaf));
      var g = add(svg, 'g', { class: 'fcv-leaf', 'data-sp': r.leaf, 'data-leaf': r.leaf, tabindex: 0, role: 'button', 'aria-label': nameOf(r.leaf) });
      add(g, 'title', {}, nameOf(r.leaf) + ' — ' + sci);
      add(g, 'rect', { x: r.x, y: r.y, width: RW, height: r.h, rx: Math.min(14, r.h / 2) });
      r.nm.forEach(function (l, i) { add(g, 'text', { class: 'fcv-name', x: r.x + RW / 2, y: r.y + 16 + i * 14, 'text-anchor': 'middle' }, l); });
      add(g, 'text', { class: 'fcv-sci', x: r.x + RW / 2, y: r.y + 16 + r.nm.length * 14, 'text-anchor': 'middle' }, sci.length > 28 ? sci.slice(0, 27) + '…' : sci);
    });
    var wrapEl = document.createElement('div');
    wrapEl.className = 'fcv-wrap';
    wrapEl.id = 'fcv-wrap';
    wrapEl.appendChild(svg);
    var stage = document.createElement('div');
    stage.className = 'fcv-stage';
    stage.appendChild(wrapEl);
    var mini = one('t-fcv-mini');
    mini.insertBefore(svg.cloneNode(true), mini.firstChild);
    stage.appendChild(mini);
    fill(box, [stage]);
    fc.zoom = null;
    dragScroll(wrapEl);
    wrapEl.addEventListener('scroll', updateMini, { passive: true });
    window.addEventListener('resize', updateMini);
    // Ctrl/⌘ + wheel zooms around the pointer; a plain wheel scrolls as usual.
    wrapEl.addEventListener('wheel', function (e) {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      var r = wrapEl.getBoundingClientRect();
      zoom(e.deltaY < 0 ? 1 : -1, { x: e.clientX - r.left, y: e.clientY - r.top }, e.deltaY < 0 ? 1.1 : 1 / 1.1);
    }, { passive: false });
    var drag = false;
    function jump(e) {
      var m = mini.getBoundingClientRect(), s = +mini.dataset.scale || 1, z = fc.zoom || 1;
      wrapEl.scrollLeft = (e.clientX - m.left) / s * z - wrapEl.clientWidth / 2;
      wrapEl.scrollTop = (e.clientY - m.top) / s * z - wrapEl.clientHeight / 2;
    }
    mini.addEventListener('pointerdown', function (e) { drag = true; mini.setPointerCapture(e.pointerId); jump(e); });
    mini.addEventListener('pointermove', function (e) { if (drag) jump(e); });
    mini.addEventListener('pointerup', function () { drag = false; });
  }
  // dir: 'fit' (whole chart), 'read' (readable size, from the top left), or ±1 (step).
  // A step keeps the point under `at` (or the middle of the view) in place.
  function zoom(dir, at, step) {
    var svg = $('#fcv-wrap svg'), wrap = $('#fcv-wrap');
    if (!svg || !wrap || !wrap.clientWidth) return;
    var W = +svg.dataset.w, H = +svg.dataset.h;
    var fit = Math.min(1, Math.max(0.1, Math.min((wrap.clientWidth - 8) / W, (wrap.clientHeight - 8) / H)));
    var old = fc.zoom == null ? fit : fc.zoom, z;
    if (dir === 'fit') z = fit;
    else if (dir === 'read') z = Math.max(fit, Math.min(1, wrap.clientWidth / 1500));
    else z = Math.min(2, Math.max(0.1, old * (step || (dir > 0 ? 1.25 : 0.8))));
    at = at || { x: wrap.clientWidth / 2, y: wrap.clientHeight / 2 };
    var cx = (wrap.scrollLeft + at.x) / old, cy = (wrap.scrollTop + at.y) / old;
    fc.zoom = z;
    svg.setAttribute('width', Math.round(W * z));
    svg.setAttribute('height', Math.round(H * z));
    if (dir === 'read') { wrap.scrollLeft = 0; wrap.scrollTop = Math.max(0, (+svg.dataset.rootY || 0) * z - wrap.clientHeight / 2); }
    else if (dir !== 'fit') { wrap.scrollLeft = cx * z - at.x; wrap.scrollTop = cy * z - at.y; }
    var pct = $('#nd-zoom-pct'); if (pct) pct.textContent = Math.round(z * 100) + '%';
    updateMini();
  }
  // Size the overview to the chart's shape and move its box to what is in view.
  function updateMini() {
    var mini = $('#fcv-mini'), wrap = $('#fcv-wrap'), svg = $('#fcv-wrap svg');
    if (!mini || !wrap || !svg || !wrap.clientWidth) return;
    var W = +svg.dataset.w, H = +svg.dataset.h, z = fc.zoom || 1;
    var s = Math.min(230 / W, Math.min(260, wrap.clientHeight * 0.45) / H);
    mini.dataset.scale = s;
    mini.style.width = Math.round(W * s) + 'px';
    mini.style.height = Math.round(H * s) + 'px';
    var all = wrap.scrollWidth <= wrap.clientWidth + 2 && wrap.scrollHeight <= wrap.clientHeight + 2;
    mini.classList.toggle('fcv-mini-off', all);
    var v = $('#fcv-mini-view').style;
    v.left = wrap.scrollLeft / z * s + 'px';
    v.top = wrap.scrollTop / z * s + 'px';
    v.width = Math.min(W, wrap.clientWidth / z) * s + 'px';
    v.height = Math.min(H, wrap.clientHeight / z) * s + 'px';
  }
  function dragScroll(el) {
    if (!el) return;
    var down = null;
    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop, moved: false };
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!down.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
      down.moved = true;
      el.classList.add('dragging');
      el.scrollLeft = down.l - dx;
      el.scrollTop = down.t - dy;
    });
    window.addEventListener('pointerup', function () {
      if (down && down.moved) { el.dataset.justDragged = '1'; setTimeout(function () { delete el.dataset.justDragged; }, 0); }
      down = null; el.classList.remove('dragging');
    });
  }

  function renderNumbered() {
    var box = $('#fc-numbered');
    if (!box || !HAS_KEY) return;
    var ids = Object.keys(NUM).sort(function (a, b) { return NUM[a] - NUM[b]; });
    var out = [one('t-nd-fc-note')];
    ids.forEach(function (id) {
      var n = NK[id], par = PARENT[id];
      var coup = one('t-nd-fc-couplet', { id: id, anchor: 'fcn-' + NUM[id], num: NUM[id], from: par ? 'from ' + NUM[par.node] + par.choice : '', q: plain(n.q) });
      var rows = slot(coup, 'rows');
      choicesOf(n).forEach(function (c) {
        var br = n[c];
        rows.appendChild(one('t-nd-fc-row', {
          id: id, choice: c, letter: c + '.', text: plain(br.text),
          sp: br.result, name: br.result && nameOf(br.result), sci: br.result && sciOf(br.result),
          next: br.result ? '' : NUM[br.next], href: br.result ? '' : '#fcn-' + NUM[br.next]
        }));
      });
      out.push(coup);
    });
    fill(box, out);
  }

  // Marks one species' path in all three views and brings it into view.
  // The overview is a copy of the chart, so copy the highlighted path onto it too.
  function syncMiniHighlight() {
    var mini = $('#fcv-mini svg');
    if (!mini) return;
    $$('.nd-on-path', mini).forEach(function (el) { el.classList.remove('nd-on-path'); });
    $$('#fcv-wrap .nd-on-path').forEach(function (el) {
      var sel = el.dataset.leaf ? '[data-leaf="' + el.dataset.leaf + '"]' : '[data-node="' + el.dataset.node + '"]' + (el.dataset.choice ? '[data-choice="' + el.dataset.choice + '"]' : ':not([data-choice])');
      $$(el.tagName + sel, mini).forEach(function (m) { m.classList.add('nd-on-path'); });
    });
  }
  function highlight(k, scroll) {
    fc.hl = k;
    $$('.nd-on-path').forEach(function (el) { el.classList.remove('nd-on-path'); });
    var clear = $('#nd-fc-clear'); if (clear) clear.hidden = !k;
    if (!k) { syncMiniHighlight(); return; }
    var path = pathToSpecies(k);
    path.forEach(function (s) {
      $$('[data-node="' + s.node + '"][data-choice="' + s.choice + '"]').forEach(function (el) {
        el.classList.add('nd-on-path');
        if (el.tagName === 'DETAILS') el.open = true;
      });
      $$('[data-node="' + s.node + '"]:not([data-choice])').forEach(function (el) { el.classList.add('nd-on-path'); });
    });
    $$('[data-leaf="' + k + '"]').forEach(function (el) { el.classList.add('nd-on-path'); });
    var find = $('#nd-fc-find'); if (find && find.value !== nameOf(k)) find.value = nameOf(k);
    syncMiniHighlight();
    if (!scroll) return;
    requestAnimationFrame(function () {
      var target = $('#fc-' + fc.view + ' [data-leaf="' + k + '"]');
      if (!target) return;
      if (fc.view === 'visual') {
        var wrap = $('#fcv-wrap'), z = fc.zoom || 1, r = target.getBBox();
        if (fc.zoom != null && fc.zoom < 0.6) { fc.zoom = 0.6 / 1.25; zoom(1); z = fc.zoom; }
        wrap.scrollLeft = r.x * z - wrap.clientWidth / 2;
        wrap.scrollTop = r.y * z - wrap.clientHeight / 2;
        wrap.scrollIntoView({ block: 'nearest' });
      } else target.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  }
  window.ndShowInChart = function (k) {
    if (typeof closeModal === 'function') closeModal();
    goToTab('flowchart');
    if (!fc.built && typeof buildFlowchart === 'function') buildFlowchart();
    highlight(k, true);
  };

  if (HAS_KEY && typeof window.buildFlowchart === 'function') {
    window.buildFlowchart = function () {
      try { fcBuilt = true; } catch (e) {}
      fc.built = true;
      fcHeader();
      renderTree();
      renderChart();
      renderNumbered();
      window.fcShow(fc.view);
      if (fc.hl) highlight(fc.hl, false);
    };
    window.openFlowchart = function () { goToTab('flowchart'); if (!fc.built) buildFlowchart(); };
  }
  // Printing the tree prints every branch, not just the open ones.
  var printOpened = [];
  window.addEventListener('beforeprint', function () {
    printOpened = $$('#fc-tree details:not([open])');
    printOpened.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () { printOpened.forEach(function (d) { d.open = false; }); printOpened = []; });

  /* ════════════════ ONE CLICK HANDLER FOR ALL OF THE ABOVE ════════════════ */
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-sp],[data-start],[data-jump],[data-goto],[data-fc-view],[data-zoom],[data-tree],[data-chart-sp]');
    if (!t) return;
    var wrap = t.closest('#fcv-wrap');
    if (wrap && wrap.dataset.justDragged) return;
    if (t.dataset.chartSp) { e.preventDefault(); window.ndShowInChart(t.dataset.chartSp); }
    else if (t.dataset.sp) {
      e.preventDefault(); e.stopPropagation();
      if (t.closest('.fc-main') && asideOn()) showInAside(t.dataset.sp); else window.ndOpenSpecies(t.dataset.sp);
    }
    else if (t.dataset.start) { e.preventDefault(); startKeyAt(t.dataset.start); }
    else if (t.dataset.jump != null) { e.preventDefault(); jumpTo(+t.dataset.jump); }
    else if (t.dataset.fcView) window.fcShow(t.dataset.fcView);
    else if (t.dataset.zoom) zoom(/^(fit|read)$/.test(t.dataset.zoom) ? t.dataset.zoom : +t.dataset.zoom);
    else if (t.dataset.tree) $$('#fc-tree details.fct-br').forEach(function (d) { d.open = t.dataset.tree === 'open'; });
    else if (t.dataset.goto) {
      e.preventDefault();
      var c = document.getElementById('fcn-' + t.dataset.goto);
      if (c) { c.scrollIntoView({ block: 'center', behavior: 'smooth' }); c.classList.remove('nd-flash'); void c.offsetWidth; c.classList.add('nd-flash'); }
    }
  }, true);
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('g[role="button"]')) { e.preventDefault(); e.target.closest('g[role="button"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });

  /* ════════════════ START ════════════════ */
  try { tabTools(); } catch (e) {}
  window.applyStoredPhotoOverrides();
  updateCounts(false);
})();
