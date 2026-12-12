/* Code for iNaturalistHighlights.html */
(() => {
  const API_BASE = 'https://api.inaturalist.org/v1';
  // API v2 returns only the fields asked for. The same 200 observations are ~130 KB from v2
  // versus ~35 MB from v1 (which carries every identification, photo and comment), and a
  // place lookup skips the boundary geometry, so first loads and checks are far lighter.
  const API_V2 = 'https://api.inaturalist.org/v2';
  const v2Fields = (f) => `fields=${encodeURIComponent(f)}`;
  const OBS_FIELDS = v2Fields('(id:!t,observed_on:!t,place_guess:!t,place_ids:!t,quality_grade:!t,geoprivacy:!t,taxon_geoprivacy:!t,taxon:(id:!t,name:!t,preferred_common_name:!t,rank:!t,rank_level:!t,iconic_taxon_name:!t,threatened:!t,default_photo:(square_url:!t),conservation_status:(status_name:!t)))');
  const PLACE_FIELDS = v2Fields('(id:!t,name:!t,display_name:!t,admin_level:!t)');
  const EARLIEST_FIELDS = v2Fields('(id:!t,observed_on:!t,user:(login:!t))');
  const TAXON_FIELDS = v2Fields('(id:!t,name:!t,iconic_taxon_name:!t,rank_level:!t,observations_count:!t,conservation_statuses:(authority:!t,status:!t,iucn:!t,place_id:!t,place:(name:!t)))');
  const MIN_INTERVAL_MS = 1100;
  const PAGE_SIZE = 200;
  const DEFAULT_PAGE_SIZE = 25;
  const DB_NAME = 'inat_highlights';
  const DB_VERSION = 5;

  let lastRequestAt = 0;
  let currentGeneration = 0; // bumped on every new user-mode load/stop so stale async loops abandon themselves
  let currentPlaceGeneration = 0; // same idea, but for place-mode loads — independent so the two modes don't cancel each other

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const userGenCheck = (myGen) => () => myGen !== currentGeneration;
  const placeGenCheck = (myGen) => () => myGen !== currentPlaceGeneration;

  // isCancelled is a zero-arg predicate (not a raw generation number) so this one throttle queue
  // — and its single lastRequestAt clock — can serve both user-mode and place-mode loops, which
  // track cancellation against two independent generation counters.
  // Requests take turns through a single promise chain, so several background jobs running at once
  // (first-record checks, species lookups, place records) still never exceed one request per interval.
  let throttleChain = Promise.resolve();
  let rateLimitedUntil = 0; // when the current rate-limit backoff ends, so progress lines can say why they're stalled
  function waitForRequestSlot() {
    const slot = throttleChain.then(async () => {
      const wait = Math.max(0, lastRequestAt + MIN_INTERVAL_MS - Date.now());
      if (wait > 0) await sleep(wait);
      lastRequestAt = Date.now();
    });
    throttleChain = slot.catch(() => {});
    return slot;
  }

  // A small notice at the bottom of the screen while requests are waiting out a rate limit, so a
  // slow load reads as "waiting" rather than "stuck".
  let apiWaitTimer = null;
  function apiWaitNotice(ms) {
    let n = document.getElementById('apiWaitNote');
    if (!ms) { if (n) n.hidden = true; clearInterval(apiWaitTimer); apiWaitTimer = null; return; }
    if (!n) { n = document.createElement('div'); n.id = 'apiWaitNote'; n.className = 'api-wait'; n.setAttribute('role', 'status'); document.body.appendChild(n); }
    const until = Date.now() + ms;
    const tick = () => { if (Date.now() > until + 8000) { apiWaitNotice(0); return; } n.textContent = `iNaturalist is busy — retrying automatically in ${Math.max(1, Math.ceil((until - Date.now()) / 1000))}s…`; };
    tick(); n.hidden = false;
    clearInterval(apiWaitTimer); apiWaitTimer = setInterval(tick, 1000);
  }

  async function throttledFetch(url, isCancelled) {
    if (isCancelled()) throw new Error('Cancelled');
    await waitForRequestSlot();
    let attempt = 0;
    while (true) {
      if (isCancelled()) throw new Error('Cancelled');
      // iNaturalist's 429 replies carry no CORS headers, so the browser reports a rate limit as a
      // network error ("Failed to fetch") rather than a 429 — treat both the same way.
      let res = null;
      try { res = await fetch(url); } catch (networkErr) { res = null; }
      if (!res || res.status === 429 || res.status === 503) {
        attempt++;
        if (attempt > 8) { apiWaitNotice(0); throw new Error(res ? 'iNaturalist API is rate-limiting us. Try again shortly.' : 'Could not reach iNaturalist (network error or rate limit).'); }
        const backoff = Math.min(30000, 3000 * attempt);
        apiWaitNotice(backoff);
        // Push the shared clock forward so every background job backs off together, instead of
        // the others continuing to hit the API while this one waits.
        lastRequestAt = Math.max(lastRequestAt, Date.now() + backoff);
        rateLimitedUntil = Math.max(rateLimitedUntil, Date.now() + backoff);
        await sleep(backoff);
        if (isCancelled()) throw new Error('Cancelled');
        await waitForRequestSlot();
        continue;
      }
      if (attempt) apiWaitNotice(0);
      if (!res.ok) {
        if (res.status === 404) throw new Error('Not found.');
        throw new Error(`API error ${res.status}`);
      }
      return res.json();
    }
  }

  // ---------- IndexedDB persistence ----------

  let dbBlockedMessage = '';

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) { resolve(null); return; }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        // v1 stored one giant blob per user, which blew past IndexedDB's structured-clone
        // limits for large accounts ("Data cannot be cloned, out of memory"). v2 stores one
        // small trimmed record per observation instead, indexed by username.
        // Only rebuild it when coming from v1 — later upgrades must leave cached observations alone.
        if (e.oldVersion < 2) {
          if (db.objectStoreNames.contains('observations')) db.deleteObjectStore('observations');
          const obsStore = db.createObjectStore('observations', { keyPath: 'id' });
          obsStore.createIndex('username', 'username', { unique: false });
        }
        if (!db.objectStoreNames.contains('places')) db.createObjectStore('places', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('verifications')) db.createObjectStore('verifications', { keyPath: 'key' });
        if (!db.objectStoreNames.contains('user_meta')) db.createObjectStore('user_meta', { keyPath: 'username' });
        // v3 adds place-search mode: species observed anywhere within a chosen place, and a
        // lazily-populated "who found it first" fact per species (both cached permanently,
        // same rationale as the observations/verifications stores above).
        if (!db.objectStoreNames.contains('place_species')) {
          const sp = db.createObjectStore('place_species', { keyPath: 'key' });
          sp.createIndex('placeId', 'placeId', { unique: false });
        }
        if (!db.objectStoreNames.contains('place_records')) {
          const rec = db.createObjectStore('place_records', { keyPath: 'key' });
          rec.createIndex('placeId', 'placeId', { unique: false });
        }
        if (!db.objectStoreNames.contains('place_search_meta')) db.createObjectStore('place_search_meta', { keyPath: 'placeId' });
        // v4: per-species worldwide facts (total iNaturalist observation count, global IUCN status)
        // used to flag rare and globally endangered species in Notable Finds.
        if (!db.objectStoreNames.contains('taxa')) db.createObjectStore('taxa', { keyPath: 'id' });
        // v5: per-user "usage beyond iNaturalist" (records in GBIF, photos reused on Wikimedia).
        if (!db.objectStoreNames.contains('usage')) db.createObjectStore('usage', { keyPath: 'username' });
      };
      // An older copy of this page open in another tab holds the old schema open and blocks the
      // upgrade until it closes — without this the page would just sit there silently.
      // The 'blocked' event doesn't always fire (e.g. when an earlier request is still queued),
      // so also show the message if opening takes more than a few seconds.
      let settled = false;
      const showBlocked = () => {
        if (settled || dbBlockedMessage) return;
        dbBlockedMessage = 'Waiting to open your saved data — another tab with an older copy of this page is probably still open. Close or reload the other iNaturalist Highlights tabs and this will continue automatically.';
        for (const id of ['statusLine', 'placeStatusLine', 'backupStatusLine']) {
          const line = document.getElementById(id);
          if (line) line.textContent = dbBlockedMessage;
        }
      };
      req.onblocked = showBlocked;
      setTimeout(showBlocked, 3000);
      req.onsuccess = () => {
        settled = true;
        req.result.onversionchange = () => req.result.close(); // let a newer copy of the page upgrade the schema
        if (dbBlockedMessage) {
          for (const id of ['statusLine', 'placeStatusLine', 'backupStatusLine']) {
            const line = document.getElementById(id);
            if (line && line.textContent === dbBlockedMessage) line.textContent = '';
          }
          dbBlockedMessage = '';
        }
        resolve(req.result);
      };
      req.onerror = () => { settled = true; resolve(null); };
    });
  }

  const dbPromise = openDB();

  // Ask the browser not to evict our data under storage pressure (best effort; ignored if unsupported).
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch {}

  // Every readwrite transaction goes through here so a linked backup file can be kept in sync
  // automatically after any change to the cache.
  function writeTx(db, storeName) {
    const tx = db.transaction(storeName, 'readwrite');
    tx.addEventListener('complete', () => scheduleAutoSave());
    return tx;
  }

  // ---------- Backup data file (export / import / auto-save) ----------
  //
  // The IndexedDB cache can be wiped (cleared site data, browser reset, a new machine), so the
  // whole cache can be written to a plain JSON file and loaded back in. In browsers that support
  // the File System Access API (Chrome/Edge), a file can also be "linked" so it is rewritten
  // automatically a few seconds after the cache changes.

  const BACKUP_STORES = ['observations', 'places', 'verifications', 'user_meta', 'place_species', 'place_records', 'place_search_meta', 'taxa', 'usage'];
  // Format 2 (current): records grouped per user and per searched place, stored as compact
  // tables (column names once, then rows of values), with each distinct taxon object stored once
  // in a shared dictionary and referenced by index, then gzip-compressed. Format 1 (one JSON
  // object per record, uncompressed) can still be imported.
  const BACKUP_FORMAT = 2;
  const AUTO_SAVE_DELAY_MS = 15000;
  const canLinkFile = typeof window.showSaveFilePicker === 'function';
  const canCompress = typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';
  // .zip needs raw deflate (no gzip/zlib wrapper), which some older browsers lack.
  const canZip = canCompress && (() => {
    try { new CompressionStream('deflate-raw'); new DecompressionStream('deflate-raw'); return true; } catch { return false; }
  })();
  const ZIP_ENTRY_NAME = 'inat-highlights-backup.json';

  // ---- minimal .zip support: one deflated file per archive, written and read by hand ----

  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function dosDateTime(d) {
    return {
      time: (d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2),
      date: ((Math.max(1980, d.getFullYear()) - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate(),
    };
  }

  async function makeZip(fileName, data) {
    const deflated = new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
    const name = new TextEncoder().encode(fileName);
    const crc = crc32(data);
    const { time, date } = dosDateTime(new Date());
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true); // local file header
    local.setUint16(4, 20, true);         // version needed
    local.setUint16(6, 0x0800, true);     // UTF-8 file name
    local.setUint16(8, 8, true);          // deflate
    local.setUint16(10, time, true);
    local.setUint16(12, date, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, deflated.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, name.length, true);
    local.setUint16(28, 0, true);
    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true); // central directory header
    central.setUint16(4, 20, true);
    central.setUint16(6, 20, true);
    central.setUint16(8, 0x0800, true);
    central.setUint16(10, 8, true);
    central.setUint16(12, time, true);
    central.setUint16(14, date, true);
    central.setUint32(16, crc, true);
    central.setUint32(20, deflated.length, true);
    central.setUint32(24, data.length, true);
    central.setUint16(28, name.length, true);
    // extra/comment lengths, disk number, attributes and local header offset all stay 0
    const centralOffset = 30 + name.length + deflated.length;
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); // end of central directory
    end.setUint16(8, 1, true);
    end.setUint16(10, 1, true);
    end.setUint32(12, 46 + name.length, true);
    end.setUint32(16, centralOffset, true);
    return new Blob([local, name, deflated, central, name, end], { type: 'application/zip' });
  }

  // Reads the first .json entry of a .zip (ours, or one re-zipped by Windows/macOS). Uses the
  // central directory for sizes, so archives written with trailing data descriptors work too.
  async function readZipJsonText(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 22 - 65535); i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('That .zip file is damaged or incomplete.');
    const count = view.getUint16(eocd + 10, true);
    let p = view.getUint32(eocd + 16, true);
    const entries = [];
    for (let i = 0; i < count && p + 46 <= bytes.length && view.getUint32(p, true) === 0x02014b50; i++) {
      const nameLen = view.getUint16(p + 28, true);
      entries.push({
        method: view.getUint16(p + 10, true),
        compSize: view.getUint32(p + 20, true),
        localOffset: view.getUint32(p + 42, true),
        name: new TextDecoder().decode(bytes.subarray(p + 46, p + 46 + nameLen)),
      });
      p += 46 + nameLen + view.getUint16(p + 30, true) + view.getUint16(p + 32, true);
    }
    const entry = entries.find((e) => /\.json$/i.test(e.name) && !e.name.startsWith('__MACOSX/'));
    if (!entry) throw new Error('That .zip file has no backup (.json) inside it.');
    const lo = entry.localOffset;
    const start = lo + 30 + view.getUint16(lo + 26, true) + view.getUint16(lo + 28, true);
    const raw = bytes.subarray(start, start + entry.compSize);
    if (entry.method === 0) return new TextDecoder().decode(raw);
    if (entry.method !== 8) throw new Error('That .zip file uses a compression method this page cannot read.');
    if (!canZip) throw new Error('This browser cannot open .zip backups. Try a current Chrome, Edge, Firefox or Safari.');
    return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  }

  let linkedFileHandle = null;
  let autoSaveTimer = null;
  let autoSaveRunning = false;
  let autoSavePendingAgain = false;
  let importInProgress = false;

  // Column names once, then one array of values per record. Fields listed in `omit` are dropped
  // because they can be rebuilt on import (e.g. the username every observation in a user's
  // section shares). Missing/null values come back as absent fields.
  function toTable(records, omit = []) {
    const cols = [];
    const seen = new Set(omit);
    for (const r of records) for (const k of Object.keys(r)) if (!seen.has(k)) { seen.add(k); cols.push(k); }
    return { cols, rows: records.map((r) => cols.map((k) => (r[k] === undefined ? null : r[k]))) };
  }

  // keepNulls: restore explicit nulls (used for taxon objects, which every record shares, so they
  // come back exactly as stored).
  function fromTable(t, keepNulls = false) {
    if (!t || !Array.isArray(t.cols) || !Array.isArray(t.rows)) return [];
    return t.rows.map((row) => {
      const o = {};
      for (let i = 0; i < t.cols.length; i++) {
        const v = row[i];
        if (v !== undefined && (v !== null || keepNulls)) o[t.cols[i]] = v;
      }
      return o;
    });
  }

  // Each distinct taxon object is stored once. Keyed by its full content (not just its id) so
  // nothing is lost when the same species carries a place-specific conservation status.
  function makeTaxonDict() {
    const list = [];
    const index = new Map();
    return {
      list,
      ref(t) {
        if (!t) return null;
        const k = JSON.stringify(t);
        let i = index.get(k);
        if (i === undefined) { i = list.length; list.push(t); index.set(k, i); }
        return i;
      },
    };
  }

  const obsIdFromVerifyKey = (key) => Number(String(key).split('_')[0]);

  // Lists what's cached, for the "choose what to export" picker.
  async function listBackupContents() {
    const db = await dbPromise;
    if (!db) return { users: [], places: [] };
    const [userMeta, placeMeta] = await Promise.all([idbGetAll(db, 'user_meta'), idbGetAll(db, 'place_search_meta')]);
    return {
      users: userMeta.map((m) => ({ username: m.username, count: m.count || 0 })).sort((a, b) => a.username.localeCompare(b.username)),
      places: placeMeta.map((m) => ({ placeId: m.placeId, name: m.placeName || `Place ${m.placeId}`, count: m.count || 0 })).sort((a, b) => a.name.localeCompare(b.name)),
    };
  }

  // selection: null for everything, or { users: Set<username>, places: Set<placeId> }.
  // container: 'zip' (default for downloads), 'gzip' (older linked .gz files) or 'json'.
  // extras: { note, sharedBy } shown to whoever imports a shared file.
  async function buildBackup(selection, container, extras) {
    const db = await dbPromise;
    if (!db) throw new Error('This browser has no IndexedDB, so there is nothing to export.');
    const [obsAll, verAll, userMeta, spAll, recAll, placeMeta, adminPlaces, taxonInfoAll, usageAll] =
      await Promise.all(['observations', 'verifications', 'user_meta', 'place_species', 'place_records', 'place_search_meta', 'places', 'taxa', 'usage'].map((s) => idbGetAll(db, s)));
    const wantUser = (u) => !selection || selection.users.has(u);
    const wantPlace = (p) => !selection || selection.places.has(p);
    const dict = makeTaxonDict();
    const summary = { users: 0, places: 0, observations: 0, verifications: 0, species: 0, records: 0 };

    const userSections = new Map();
    const userSection = (u) => {
      if (!userSections.has(u)) userSections.set(u, { username: u, meta: null, usage: null, obs: [], ver: [] });
      return userSections.get(u);
    };
    for (const m of userMeta) if (wantUser(m.username)) userSection(m.username).meta = { lastSyncAt: m.lastSyncAt, count: m.count };
    const owner = new Map();
    const usedAdminPlaces = new Set();
    for (const o of obsAll) {
      if (!wantUser(o.username)) continue;
      owner.set(o.id, o.username);
      for (const pid of (o.place_ids || [])) usedAdminPlaces.add(pid);
      userSection(o.username).obs.push({ ...o, taxon: dict.ref(o.taxon) });
    }
    const orphanVer = [];
    summary.screened = 0;
    for (const v of verAll) {
      if (v.status === 'screened' && owner.has(obsIdFromVerifyKey(v.key))) summary.screened++;
      const u = owner.get(obsIdFromVerifyKey(v.key));
      if (u) userSection(u).ver.push(v);
      else if (!selection) orphanVer.push(v); // its observation is gone; keep it in a full backup anyway
    }

    const placeSections = new Map();
    const placeSection = (p) => {
      if (!placeSections.has(p)) placeSections.set(p, { placeId: p, meta: null, species: [], records: [] });
      return placeSections.get(p);
    };
    for (const m of placeMeta) if (wantPlace(m.placeId)) placeSection(m.placeId).meta = { placeName: m.placeName, displayName: m.displayName, adminLevel: m.adminLevel, lastSyncAt: m.lastSyncAt, count: m.count };
    for (const s of spAll) if (wantPlace(s.placeId)) placeSection(s.placeId).species.push({ ...s, taxon: dict.ref(s.taxon) });
    for (const r of recAll) if (wantPlace(r.placeId)) placeSection(r.placeId).records.push(r);

    for (const u of usageAll) if (wantUser(u.username) && userSections.has(u.username)) {
      const { username, ...rest } = u;
      userSection(username).usage = rest;
    }
    const users = [...userSections.values()].map((s) => {
      summary.users++; summary.observations += s.obs.length; summary.verifications += s.ver.length;
      const out = { username: s.username, meta: s.meta, observations: toTable(s.obs, ['username']), verifications: toTable(s.ver) };
      if (s.usage) out.usage = s.usage;
      return out;
    });
    const places = [...placeSections.values()].map((s) => {
      summary.places++; summary.species += s.species.length; summary.records += s.records.length;
      return { placeId: s.placeId, meta: s.meta, species: toTable(s.species, ['key', 'placeId']), records: toTable(s.records, ['placeId']) };
    });
    summary.verifications += orphanVer.length;

    // Shared lookups: a partial export only carries the entries its users/places refer to.
    const usedTaxa = new Set(dict.list.map((t) => t.id));
    const payload = {
      app: 'inat_highlights',
      format: BACKUP_FORMAT,
      dbVersion: DB_VERSION,
      exportedAt: new Date().toISOString(),
      ...(extras && extras.sharedBy ? { sharedBy: String(extras.sharedBy).slice(0, 80) } : {}),
      ...(extras && extras.note ? { note: String(extras.note).slice(0, 2000) } : {}),
      ...cloudSetupForBackup(),
      taxonDict: toTable(dict.list),
      adminPlaces: toTable(selection ? adminPlaces.filter((p) => usedAdminPlaces.has(p.id)) : adminPlaces),
      taxonInfo: toTable(selection ? taxonInfoAll.filter((t) => usedTaxa.has(t.id)) : taxonInfoAll),
      users,
      places,
      orphanVerifications: toTable(orphanVer),
    };
    const json = JSON.stringify(payload);
    let blob;
    if (container === 'zip' && canZip) {
      blob = await makeZip(ZIP_ENTRY_NAME, new TextEncoder().encode(json));
    } else if (container === 'gzip' && canCompress) {
      const gz = await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'))).blob();
      blob = new Blob([gz], { type: 'application/gzip' });
    } else {
      blob = new Blob([json], { type: 'application/json' });
    }
    summary.bytes = blob.size;
    return { blob, summary };
  }

  function formatBytes(n) {
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / 1024 / 1024).toFixed(1)} MB`;
  }

  function summarizeBackup(s) {
    const n = (x) => (x || 0).toLocaleString();
    const pending = s.screened ? `, ${n(s.screened)} still awaiting the exact check` : '';
    const users = `${n(s.users)} user${s.users === 1 ? '' : 's'} (${n(s.observations)} observations, ${n(s.verifications)} first-record checks${pending})`;
    const places = `${n(s.places)} place${s.places === 1 ? '' : 's'} (${n(s.species)} species, ${n(s.records)} species records)`;
    return `${users} and ${places}${s.bytes != null ? ` — ${formatBytes(s.bytes)}` : ''}`;
  }

  function backupFileName(label) {
    const safe = label ? String(label).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) : '';
    return `inat-highlights-${safe || 'backup'}-${new Date().toISOString().slice(0, 10)}.${canZip ? 'zip' : 'json'}`;
  }

  // Chrome and Edge show a Save dialog first, so the file can go straight into a OneDrive,
  // iCloud Drive, Google Drive, Dropbox or Box folder; other browsers download it.
  async function exportBackupDownload(selection, label, extras) {
    let handle = null;
    if (canLinkFile) {
      try {
        handle = await window.showSaveFilePicker({
          suggestedName: backupFileName(label),
          types: [canZip ? { description: 'Backup file', accept: { 'application/zip': ['.zip'] } } : { description: 'Backup file', accept: { 'application/json': ['.json'] } }],
        });
      } catch (err) {
        if (err && err.name === 'AbortError') throw err;
        handle = null; // no Save dialog here (e.g. inside a frame): fall back to a download
      }
    }
    const { blob, summary } = await buildBackup(selection, 'zip', extras);
    if (handle) {
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      summary.savedTo = handle.name;
      return summary;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = backupFileName(label);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    return summary;
  }

  function putChunkStrict(db, storeName, rows) {
    return new Promise((resolve, reject) => {
      const tx = writeTx(db, storeName);
      const store = tx.objectStore(storeName);
      for (const r of rows) store.put(r);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error(`Failed writing to ${storeName}`));
      tx.onabort = () => reject(tx.error || new Error(`Write to ${storeName} was aborted`));
    });
  }

  async function readBackupFile(file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    let text;
    if (bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) { // "PK": a .zip
      try { text = await readZipJsonText(bytes); } catch (err) {
        throw /zip|browser|method/i.test(err.message) ? err : new Error('That .zip file is damaged or incomplete.');
      }
    } else if (bytes[0] === 0x1f && bytes[1] === 0x8b) { // gzip magic number (older backups)
      if (!canCompress) throw new Error('This browser cannot open compressed (.gz) backups. Try a current Chrome, Edge, Firefox or Safari.');
      try {
        text = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
      } catch { throw new Error('That compressed file is damaged or incomplete.'); }
    } else {
      text = new TextDecoder().decode(bytes);
    }
    try { return JSON.parse(text); } catch { throw new Error('That file is not a valid backup (could not read its JSON).'); }
  }

  // Turns either backup format back into plain per-store record lists.
  function decodeBackup(data) {
    if (!data || data.app !== 'inat_highlights') throw new Error('That file is not an iNaturalist Highlights backup.');
    if (data.format > BACKUP_FORMAT) throw new Error('That backup was made by a newer version of this page.');
    const out = {};
    for (const s of BACKUP_STORES) out[s] = [];
    if (!data.format || data.format === 1) {
      if (!data.stores || typeof data.stores !== 'object') throw new Error('That file is not an iNaturalist Highlights backup.');
      for (const s of BACKUP_STORES) if (Array.isArray(data.stores[s])) out[s] = data.stores[s];
    } else {
      const taxa = fromTable(data.taxonDict, true);
      const taxonAt = (i) => (typeof i === 'number' && taxa[i] ? taxa[i] : null);
      out.places = fromTable(data.adminPlaces);
      out.taxa = fromTable(data.taxonInfo);
      out.verifications.push(...fromTable(data.orphanVerifications));
      for (const u of (data.users || [])) {
        if (!u || !u.username) continue;
        if (u.meta) out.user_meta.push({ username: u.username, ...u.meta });
        if (u.usage) out.usage.push({ ...u.usage, username: u.username });
        for (const o of fromTable(u.observations)) out.observations.push({ ...o, taxon: taxonAt(o.taxon), username: u.username });
        for (const v of fromTable(u.verifications)) out.verifications.push(v);
      }
      for (const p of (data.places || [])) {
        if (!p || p.placeId == null) continue;
        if (p.meta) out.place_search_meta.push({ placeId: p.placeId, ...p.meta });
        for (const s of fromTable(p.species)) out.place_species.push({ ...s, taxon: taxonAt(s.taxon), placeId: p.placeId, key: `${p.placeId}_${s.taxonId}` });
        for (const r of fromTable(p.records)) out.place_records.push({ ...r, placeId: p.placeId });
      }
    }
    const summary = {
      users: new Set(out.user_meta.map((m) => m.username).concat(out.observations.map((o) => o.username))).size,
      places: new Set(out.place_search_meta.map((m) => m.placeId).concat(out.place_species.map((s) => s.placeId))).size,
      observations: out.observations.length,
      verifications: out.verifications.length,
      species: out.place_species.length,
      records: out.place_records.length,
    };
    return { stores: out, summary };
  }

  // Merges the file's records into the cache: records with the same key are overwritten by the
  // file's copy, everything else already in the cache is kept.
  // Reads a backup and lists what's in it, so the user can choose before anything is written.
  async function previewBackupFile(file) {
    const data = await readBackupFile(file);
    const decoded = decodeBackup(data);
    const users = new Map();
    const userOf = (u) => { if (!users.has(u)) users.set(u, { username: u, meta: null, observations: 0, verifications: 0 }); return users.get(u); };
    const owner = new Map();
    for (const m of decoded.stores.user_meta) userOf(m.username).meta = m;
    for (const o of decoded.stores.observations) { userOf(o.username).observations++; owner.set(o.id, o.username); }
    for (const v of decoded.stores.verifications) { const u = owner.get(obsIdFromVerifyKey(v.key)); if (u) userOf(u).verifications++; }
    const places = new Map();
    const placeOf = (p) => { if (!places.has(p)) places.set(p, { placeId: p, meta: null, species: 0, records: 0 }); return places.get(p); };
    for (const m of decoded.stores.place_search_meta) placeOf(m.placeId).meta = m;
    for (const sp of decoded.stores.place_species) placeOf(sp.placeId).species++;
    for (const r of decoded.stores.place_records) placeOf(r.placeId).records++;
    return {
      fileName: file.name,
      exportedAt: typeof data.exportedAt === 'string' ? data.exportedAt : null,
      sharedBy: typeof data.sharedBy === 'string' ? data.sharedBy.slice(0, 80) : '',
      note: typeof data.note === 'string' ? data.note.slice(0, 2000) : '',
      cloudSetup: sanitizeCloudSetup(data.cloudSetup),
      decoded,
      users: [...users.values()].sort((a, b) => a.username.localeCompare(b.username)),
      places: [...places.values()].sort((a, b) => String(a.meta && a.meta.placeName || a.placeId).localeCompare(String(b.meta && b.meta.placeName || b.placeId))),
    };
  }

  // Keeps only the chosen users and places (shared lookups — places, taxa — always come along).
  function selectImportStores(stores, sel) {
    if (!sel) return stores;
    const out = {};
    for (const s of BACKUP_STORES) out[s] = [];
    out.places = stores.places;
    out.taxa = stores.taxa;
    const obsOwner = new Map();
    for (const o of stores.observations) if (sel.users.has(o.username)) { out.observations.push(o); obsOwner.set(o.id, o.username); }
    for (const m of stores.user_meta) if (sel.users.has(m.username)) out.user_meta.push(m);
    for (const u of stores.usage) if (sel.users.has(u.username)) out.usage.push(u);
    for (const v of stores.verifications) if (obsOwner.has(obsIdFromVerifyKey(v.key))) out.verifications.push(v);
    for (const m of stores.place_search_meta) if (sel.places.has(m.placeId)) out.place_search_meta.push(m);
    for (const x of stores.place_species) if (sel.places.has(x.placeId)) out.place_species.push(x);
    for (const r of stores.place_records) if (sel.places.has(r.placeId)) out.place_records.push(r);
    return out;
  }

  // Finished verdicts beat partial ones, so a shared file can't undo checks already done here.
  const VERDICT_RANK = { confirmed: 4, not_first: 4, done: 4, screened: 2, error: 1, pending: 0 };
  function betterRecord(local, incoming) {
    if (!local) return incoming;
    const rl = VERDICT_RANK[local.status] ?? 0, ri = VERDICT_RANK[incoming.status] ?? 0;
    if (ri !== rl) return ri > rl ? incoming : local;
    return (incoming.checkedAt || 0) > (local.checkedAt || 0) ? incoming : local;
  }
  function mergeTaxonRecord(local, incoming) {
    if (!local) return incoming;
    const newer = (incoming.fetchedAt || 0) > (local.fetchedAt || 0);
    const merged = newer ? { ...local, ...incoming } : { ...incoming, ...local };
    const gbifFrom = (incoming.gbifFetchedAt || 0) > (local.gbifFetchedAt || 0) ? incoming : local;
    for (const f of GBIF_FIELDS) if (gbifFrom[f] !== undefined) merged[f] = gbifFrom[f];
    if (!merged.name) merged.name = local.name || incoming.name || null;
    return merged;
  }
  // Strictly newer: a file synced at the same moment as the local copy only fills in gaps.
  const isNewerSync = (local, incoming) => !local || !local.lastSyncAt || !!(incoming && incoming.lastSyncAt && incoming.lastSyncAt > local.lastSyncAt);

  // Merges a (possibly someone else's) backup into the cache without losing newer local data:
  // per user/place, the more recently synced copy wins; records only one side has are kept;
  // verdicts keep the most complete result; species lookups keep the freshest facts.
  async function mergeImportStores(stores, onProgress) {
    const db = await dbPromise;
    if (!db) throw new Error('This browser has no IndexedDB, so the backup cannot be loaded.');
    const [lUserMeta, lPlaceMeta, lObsKeys, lSpKeys, lVer, lRec, lTaxa, lUsage] = await Promise.all([
      idbGetAll(db, 'user_meta'), idbGetAll(db, 'place_search_meta'), idbGetAllKeys(db, 'observations'), idbGetAllKeys(db, 'place_species'),
      idbGetAll(db, 'verifications'), idbGetAll(db, 'place_records'), idbGetAll(db, 'taxa'), idbGetAll(db, 'usage'),
    ]);
    const uMeta = new Map(lUserMeta.map((m) => [m.username, m]));
    const pMeta = new Map(lPlaceMeta.map((m) => [m.placeId, m]));
    const fileUMeta = new Map(stores.user_meta.map((m) => [m.username, m]));
    const filePMeta = new Map(stores.place_search_meta.map((m) => [m.placeId, m]));
    const userWins = new Map(), placeWins = new Map();
    const userNewer = (u) => { if (!userWins.has(u)) userWins.set(u, isNewerSync(uMeta.get(u), fileUMeta.get(u))); return userWins.get(u); };
    const placeNewer = (p) => { if (!placeWins.has(p)) placeWins.set(p, isNewerSync(pMeta.get(p), filePMeta.get(p))); return placeWins.get(p); };
    const obsKeys = new Set(lObsKeys), spKeys = new Set(lSpKeys);
    const verMap = new Map(lVer.map((v) => [v.key, v]));
    const recMap = new Map(lRec.map((r) => [r.key, r]));
    const taxaMap = new Map(lTaxa.map((t) => [t.id, t]));
    const usageMap = new Map(lUsage.map((u) => [u.username, u]));

    const write = {
      observations: stores.observations.filter((o) => userNewer(o.username) || !obsKeys.has(o.id)),
      user_meta: stores.user_meta.filter((m) => userNewer(m.username)),
      place_species: stores.place_species.filter((x) => placeNewer(x.placeId) || !spKeys.has(x.key)),
      place_search_meta: stores.place_search_meta.filter((m) => placeNewer(m.placeId)),
      verifications: stores.verifications.filter((v) => betterRecord(verMap.get(v.key), v) === v),
      place_records: stores.place_records.filter((r) => betterRecord(recMap.get(r.key), r) === r),
      places: stores.places,
      taxa: stores.taxa.map((t) => mergeTaxonRecord(taxaMap.get(t.id), t)),
      usage: stores.usage.filter((u) => { const l = usageMap.get(u.username); return !l || (u.fetchedAt || 0) > (l.fetchedAt || 0); }),
    };
    const offered = BACKUP_STORES.reduce((n, k) => n + stores[k].length, 0);
    const total = BACKUP_STORES.reduce((n, k) => n + write[k].length, 0);
    let done = 0;
    importInProgress = true;
    try {
      for (const name of BACKUP_STORES) {
        const rows = write[name];
        for (let i = 0; i < rows.length; i += 2000) {
          await putChunkStrict(db, name, rows.slice(i, i + 2000));
          done += Math.min(2000, rows.length - i);
          onProgress && onProgress(done, total);
        }
      }
    } finally {
      importInProgress = false;
    }
    for (const t of write.taxa) taxonInfo.set(t.id, t);
    scheduleAutoSave();
    const keptLocalUsers = [...userWins].filter(([, newer]) => !newer).map(([u]) => u);
    const keptLocalPlaces = [...placeWins].filter(([, newer]) => !newer).map(([p]) => p);
    return { written: total, skipped: offered - total, keptLocalUsers, keptLocalPlaces };
  }

  // Linked-file handles live in their own tiny database so the main cache schema is untouched.
  function openSettingsDB() {
    return new Promise((resolve) => {
      if (!('indexedDB' in window)) { resolve(null); return; }
      const req = indexedDB.open('inat_highlights_settings', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('kv');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  }
  async function settingsSet(key, value) {
    const sdb = await openSettingsDB();
    if (!sdb) return;
    await new Promise((resolve) => {
      const tx = sdb.transaction('kv', 'readwrite');
      if (value === undefined) tx.objectStore('kv').delete(key); else tx.objectStore('kv').put(value, key);
      tx.oncomplete = tx.onerror = tx.onabort = () => resolve();
    });
    sdb.close();
  }
  async function settingsGet(key) {
    const sdb = await openSettingsDB();
    if (!sdb) return undefined;
    const value = await new Promise((resolve) => {
      const req = sdb.transaction('kv', 'readonly').objectStore('kv').get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(undefined);
    });
    sdb.close();
    return value;
  }

  async function linkedFilePermission(request) {
    if (!linkedFileHandle) return 'denied';
    const opts = { mode: 'readwrite' };
    try {
      let p = await linkedFileHandle.queryPermission(opts);
      if (p !== 'granted' && request) p = await linkedFileHandle.requestPermission(opts);
      return p;
    } catch { return 'denied'; }
  }

  // A linked plain .json file (from before .zip support, or a name typed by hand) is renamed in
  // place to .zip so every auto-save is compressed. Renaming onto an existing name silently
  // replaces that file, so the new name gets an "-autosave" suffix rather than reusing the plain
  // base name, which could belong to an older backup. Browsers that can't rename local files
  // keep writing .json and the panel offers a one-click switch instead.
  let zipSwitchFailed = false;
  let renameNotice = ''; // shown once, in front of the next status message after a rename
  function takeRenameNotice() { const n = renameNotice; renameNotice = ''; return n; }
  async function compressLinkedFileIfNeeded() {
    if (!canZip || !linkedFileHandle || zipSwitchFailed || !/\.json$/i.test(linkedFileHandle.name)) return null;
    const oldName = linkedFileHandle.name;
    const zipName = oldName.replace(/\.json$/i, '-autosave.zip');
    try {
      if (typeof linkedFileHandle.move !== 'function') throw new Error('Renaming files is not supported in this browser.');
      await linkedFileHandle.move(zipName);
      await settingsSet('linkedFileHandle', linkedFileHandle); // stored copy must point at the new name
      return `Renamed ${oldName} to ${linkedFileHandle.name} so auto-saves are compressed.`;
    } catch (err) {
      zipSwitchFailed = true;
      return null;
    } finally {
      updateBackupUI();
    }
  }

  async function writeLinkedFile() {
    // Always the full cache, compressed: .zip normally, .gz for files linked before .zip support.
    // Plain .json only if the browser can't compress or couldn't rename the file (see above).
    const renamed = await compressLinkedFileIfNeeded();
    if (renamed) { renameNotice = `${renamed} `; setBackupStatus(`${renamed} Saving...`); }
    const name = linkedFileHandle.name;
    const container = /\.json$/i.test(name) ? 'json' : /\.gz$/i.test(name) ? 'gzip' : 'zip';
    const { blob, summary } = await buildBackup(null, container);
    const writable = await linkedFileHandle.createWritable();
    await writable.write(blob);
    await writable.close();
    return summary;
  }

  function scheduleAutoSave() {
    scheduleCloudAutoSave();
    if (!linkedFileHandle || importInProgress) return;
    if (autoSaveRunning) { autoSavePendingAgain = true; return; }
    if (autoSaveTimer) return; // already scheduled; fires AUTO_SAVE_DELAY_MS after the first unsaved change
    autoSaveTimer = setTimeout(runAutoSave, AUTO_SAVE_DELAY_MS);
  }

  async function runAutoSave() {
    autoSaveTimer = null;
    if (!linkedFileHandle) return;
    if (await linkedFilePermission(false) !== 'granted') { updateBackupUI(); return; }
    autoSaveRunning = true;
    autoSavePendingAgain = false;
    try {
      await writeLinkedFile();
      setBackupStatus(`${takeRenameNotice()}Auto-saved to ${linkedFileHandle.name} at ${new Date().toLocaleTimeString()}.`);
    } catch (err) {
      setBackupStatus(`Auto-save to ${linkedFileHandle.name} failed: ${err.message}`);
    } finally {
      autoSaveRunning = false;
      if (autoSavePendingAgain) scheduleAutoSave();
    }
  }

  function setBackupStatus(text) {
    const line = document.getElementById('backupStatusLine');
    if (line) line.textContent = text;
  }

  async function updateBackupUI() {
    const linkBtn = document.getElementById('linkFileBtn');
    const resumeBtn = document.getElementById('resumeAutoSaveBtn');
    const unlinkBtn = document.getElementById('unlinkFileBtn');
    const info = document.getElementById('linkedFileInfo');
    if (!canLinkFile) {
      linkBtn.style.display = 'none';
      info.textContent = 'Auto-save to a file needs Chrome or Edge; use Export / Import here.';
      return;
    }
    if (!linkedFileHandle) {
      linkBtn.style.display = '';
      linkBtn.textContent = 'Link auto-save file…';
      resumeBtn.style.display = 'none';
      unlinkBtn.style.display = 'none';
      info.textContent = 'No auto-save file linked.';
      return;
    }
    const granted = (await linkedFilePermission(false)) === 'granted';
    const uncompressed = canZip && /\.json$/i.test(linkedFileHandle.name);
    linkBtn.style.display = '';
    linkBtn.textContent = uncompressed && zipSwitchFailed ? 'Switch to compressed .zip…' : 'Change file…';
    unlinkBtn.style.display = '';
    resumeBtn.style.display = granted ? 'none' : '';
    const fmt = /\.json$/i.test(linkedFileHandle.name) ? 'uncompressed' : 'compressed';
    info.textContent = granted
      ? `Auto-saving to ${linkedFileHandle.name} (${fmt}).` + (uncompressed && zipSwitchFailed ? ' This browser could not rename it to .zip; click "Switch to compressed .zip…" to pick a .zip file instead.' : '')
      : `Linked to ${linkedFileHandle.name} — auto-save paused until you click Resume (the browser asks again after a reload).` + (uncompressed ? ' It will switch to a compressed .zip on the next save.' : '');
  }

  function idbGet(db, storeName, key) {
    return new Promise((resolve) => {
      if (!db) { resolve(undefined); return; }
      const req = db.transaction(storeName, 'readonly').objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(undefined);
    });
  }

  function idbGetAllKeys(db, storeName) {
    return new Promise((resolve) => {
      if (!db) { resolve([]); return; }
      const req = db.transaction(storeName, 'readonly').objectStore(storeName).getAllKeys();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  function idbGetAll(db, storeName) {
    return new Promise((resolve) => {
      if (!db) { resolve([]); return; }
      const req = db.transaction(storeName, 'readonly').objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  function idbPut(db, storeName, value) {
    return new Promise((resolve) => {
      if (!db) { resolve(); return; }
      const tx = writeTx(db, storeName);
      tx.objectStore(storeName).put(value);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  function idbPutMany(db, storeName, values) {
    return new Promise((resolve) => {
      if (!db || !values.length) { resolve(); return; }
      const tx = writeTx(db, storeName);
      const store = tx.objectStore(storeName);
      for (const v of values) store.put(v);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  function getObservationsForUser(db, username) {
    return new Promise((resolve) => {
      if (!db) { resolve([]); return; }
      const idx = db.transaction('observations', 'readonly').objectStore('observations').index('username');
      const req = idx.getAll(IDBKeyRange.only(username));
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  function deleteObservationsForUser(db, username) {
    return new Promise((resolve) => {
      if (!db) { resolve(); return; }
      const tx = writeTx(db, 'observations');
      const idx = tx.objectStore('observations').index('username');
      const req = idx.openKeyCursor(IDBKeyRange.only(username));
      req.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) { tx.objectStore('observations').delete(cursor.primaryKey); cursor.continue(); }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  function putObservationsBatch(db, username, observations) {
    return new Promise((resolve) => {
      if (!db || !observations.length) { resolve(); return; }
      const tx = writeTx(db, 'observations');
      const store = tx.objectStore('observations');
      for (const obs of observations) store.put({ ...obs, username });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  function getSpeciesForPlace(db, placeId) {
    return new Promise((resolve) => {
      if (!db) { resolve([]); return; }
      const idx = db.transaction('place_species', 'readonly').objectStore('place_species').index('placeId');
      const req = idx.getAll(IDBKeyRange.only(placeId));
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  function deleteSpeciesForPlace(db, placeId) {
    return new Promise((resolve) => {
      if (!db) { resolve(); return; }
      const tx = writeTx(db, 'place_species');
      const idx = tx.objectStore('place_species').index('placeId');
      const req = idx.openKeyCursor(IDBKeyRange.only(placeId));
      req.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) { tx.objectStore('place_species').delete(cursor.primaryKey); cursor.continue(); }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  function putSpeciesBatch(db, placeId, entries) {
    return new Promise((resolve) => {
      if (!db || !entries.length) { resolve(); return; }
      const tx = writeTx(db, 'place_species');
      const store = tx.objectStore('place_species');
      for (const entry of entries) store.put({ ...entry, placeId, key: `${placeId}_${entry.taxonId}` });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  function getRecordsForPlace(db, placeId) {
    return new Promise((resolve) => {
      if (!db) { resolve([]); return; }
      const idx = db.transaction('place_records', 'readonly').objectStore('place_records').index('placeId');
      const req = idx.getAll(IDBKeyRange.only(placeId));
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  function deleteRecordsForPlace(db, placeId) {
    return new Promise((resolve) => {
      if (!db) { resolve(); return; }
      const tx = writeTx(db, 'place_records');
      const idx = tx.objectStore('place_records').index('placeId');
      const req = idx.openKeyCursor(IDBKeyRange.only(placeId));
      req.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) { tx.objectStore('place_records').delete(cursor.primaryKey); cursor.continue(); }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  }

  // Only the fields the app actually renders/computes with — the raw API objects carry
  // identifications, comments, quality metrics, projects, etc. that we never use, and are
  // too large to store as one blob per user/place (see the v2 migration note above).
  function trimTaxon(t) {
    if (!t) return null;
    return {
      id: t.id,
      name: t.name,
      preferred_common_name: t.preferred_common_name || null,
      rank: t.rank,
      rank_level: t.rank_level,
      iconic_taxon_name: t.iconic_taxon_name || null,
      threatened: t.threatened === true,
      default_photo: t.default_photo && t.default_photo.square_url ? { square_url: t.default_photo.square_url } : null,
      conservation_status: t.conservation_status ? { status_name: t.conservation_status.status_name || null } : null,
    };
  }

  function trimObservation(obs) {
    return {
      id: obs.id,
      observed_on: obs.observed_on || null,
      place_guess: obs.place_guess || null,
      place_ids: obs.place_ids || [],
      quality_grade: obs.quality_grade || null,
      geoprivacy: obs.geoprivacy || null,
      taxon_geoprivacy: obs.taxon_geoprivacy || null,
      taxon: trimTaxon(obs.taxon),
    };
  }

  // ---------- domain logic ----------

  function isSpeciesRank(taxon) {
    if (!taxon) return false;
    if (typeof taxon.rank_level === 'number') return taxon.rank_level <= 10;
    return ['species', 'subspecies', 'variety', 'form', 'hybrid'].includes(taxon.rank);
  }

  // iNaturalist "admin_level" follows Country=0, State/Province=10, County=20 (verified against live data).
  // Louisiana calls its counties "parishes", so we also match on name as a safety net.
  function classifyPlace(place) {
    if (!place) return null;
    const name = place.name || '';
    if (place.admin_level === 0) return 'country';
    if (place.admin_level != null && place.admin_level > 0 && place.admin_level <= 10) return 'state';
    if (/parish/i.test(name)) return 'county';
    if (place.admin_level != null && place.admin_level > 10 && place.admin_level <= 20) return 'county';
    return null;
  }

  function getObsPlaceOfLevel(obs, placeCache, level) {
    if (!obs.place_ids) return null;
    for (const pid of obs.place_ids) {
      const p = placeCache[pid];
      if (p && classifyPlace(p) === level) return p;
    }
    return null;
  }

  // Shared pagination core for both a full fetch and an incremental diff — id_above pagination
  // still works correctly when an extra filter (like updated_since) narrows the result set,
  // since results stay ordered by id ascending within that filtered set (verified against the
  // live API: filtered pages returned arbitrary old ids with recent updated_at, correctly ordered by id).
  async function syncObservationPages(username, myGen, db, extraQuery, onProgress) {
    const usernameKey = username.toLowerCase();
    const touched = [];
    let idAbove = 0;
    let expected = 0; // total_results shrinks as id_above advances, so remember the first page's total
    while (true) {
      if (myGen !== currentGeneration) break;
      const url = `${API_V2}/observations?user_login=${encodeURIComponent(username)}&per_page=${PAGE_SIZE}&order=asc&order_by=id&id_above=${idAbove}${extraQuery}&${OBS_FIELDS}`;
      const data = await throttledFetch(url, userGenCheck(myGen));
      if (!data.results || data.results.length === 0) break;
      const trimmed = data.results.map(trimObservation);
      touched.push(...trimmed);
      // Persist each page as its own small transaction rather than accumulating everything
      // into one giant blob — see the v2 migration note on the 'observations' store. Since the
      // store is keyed by observation id, this also naturally upserts edited observations.
      await putObservationsBatch(db, usernameKey, trimmed);
      idAbove = data.results[data.results.length - 1].id;
      if (!expected) expected = data.total_results || 0;
      onProgress(touched.length, Math.max(expected, touched.length));
      if (data.results.length < PAGE_SIZE) break;
    }
    return touched;
  }

  function fetchAllObservations(username, myGen, db, onProgress) {
    return syncObservationPages(username, myGen, db, '', onProgress);
  }

  // Only observations created or edited since the last sync — catches both new observations
  // and re-identifications/edits to old ones, without redownloading the whole history.
  function fetchObservationDiff(username, myGen, db, sinceIso, onProgress) {
    return syncObservationPages(username, myGen, db, `&updated_since=${encodeURIComponent(sinceIso)}`, onProgress);
  }

  async function loadCachedPlaces() {
    const db = await dbPromise;
    const cache = {};
    for (const p of await idbGetAll(db, 'places')) cache[p.id] = p;
    return cache;
  }
  async function fetchPlaces(placeIds, myGen, onProgress, cache) {
    const db = await dbPromise;
    if (!cache) cache = await loadCachedPlaces();
    const missing = placeIds.filter((id) => !cache[id]);
    const chunkSize = 200; // v2 returns at most 200 places per request
    let done = 0;
    const fresh = [];
    for (let i = 0; i < missing.length; i += chunkSize) {
      if (myGen !== currentGeneration) break;
      const chunk = missing.slice(i, i + chunkSize);
      const url = `${API_V2}/places/${chunk.join(',')}?per_page=${chunkSize}&${PLACE_FIELDS}`;
      // v2 answers 404 (with an empty list) when *none* of the ids still exist, e.g. a batch made
      // up only of deleted places. That isn't an error here: they're all recorded as gone below.
      let data;
      try { data = await throttledFetch(url, userGenCheck(myGen)); }
      catch (err) { if (err.message !== 'Not found.') throw err; data = { results: [] }; }
      for (const p of (data.results || [])) {
        const rec = { id: p.id, name: p.name, display_name: p.display_name, admin_level: p.admin_level };
        cache[p.id] = rec;
        fresh.push(rec);
      }
      // Deleted places still appear in old observations' place_ids; remember them so every
      // later load doesn't ask for them again. classifyPlace() ignores these stubs.
      for (const id of chunk) if (!cache[id]) { const stub = { id, name: '', display_name: '', admin_level: null, gone: true }; cache[id] = stub; fresh.push(stub); }
      done += chunk.length;
      onProgress(done, missing.length);
    }
    await idbPutMany(db, 'places', fresh);
    return cache;
  }

  // ---------- place-search mode ----------

  // Autocomplete suggestions as the user types a place name. Deliberately NOT persisted to
  // IndexedDB — query-dependent and cheap — but memoized in-memory per page load so retyping
  // the same prefix (e.g. backspacing then retyping) doesn't re-hit the API.
  // Suggestions must appear while someone types, even when background verification has a long
  // queue of requests waiting, so they skip the queue. They still respect a rate-limit backoff and
  // move the shared clock forward, so the queue simply waits one extra interval after each.
  async function quickFetch(url) {
    if (Date.now() < rateLimitedUntil) throw new Error('Rate limited');
    lastRequestAt = Math.max(lastRequestAt, Date.now());
    const res = await fetch(url);
    if (!res.ok) throw new Error(`API error ${res.status}`);
    return res.json();
  }

  const placeAutocompleteCache = new Map();
  async function autocompletePlaces(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    if (placeAutocompleteCache.has(q)) return placeAutocompleteCache.get(q);
    const url = `${API_BASE}/places/autocomplete?q=${encodeURIComponent(query.trim())}&per_page=10`;
    const data = await quickFetch(url);
    const results = (data.results || []).map((p) => ({
      id: p.id, name: p.name, display_name: p.display_name, admin_level: p.admin_level,
    }));
    placeAutocompleteCache.set(q, results);
    return results;
  }

  const userAutocompleteCache = new Map();
  async function autocompleteUsers(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    if (userAutocompleteCache.has(q)) return userAutocompleteCache.get(q);
    const data = await quickFetch(`${API_BASE}/users/autocomplete?q=${encodeURIComponent(query.trim())}&per_page=10`);
    const results = (data.results || []).map((u) => ({
      login: u.login, name: u.name || '', icon: u.icon_url || u.icon || '', count: u.observations_count || 0,
    }));
    userAutocompleteCache.set(q, results);
    return results;
  }

  // Paginates /observations/species_counts for a place — the aggregate equivalent of
  // fetchAllObservations for user mode: one row per species (with a count), not one per
  // observation, which keeps this tractable even for places with millions of records.
  // Unlike /observations, species_counts has no 10,000-result ceiling (checked live: Louisiana's
  // 15,076 species and the United States' 127,000+ all page through), so this reads every page.
  // A page that still fails after throttledFetch's retries is an error rather than a silent stop,
  // so a half-downloaded list is never saved as if it were the whole place.
  async function fetchAllSpeciesCounts(placeId, isCancelled, onProgress) {
    const perPage = 500;
    const seen = new Set();
    const out = [];
    let total = 0;
    for (let page = 1; page <= 1000; page++) {
      if (isCancelled()) break;
      const url = `${API_BASE}/observations/species_counts?place_id=${placeId}&per_page=${perPage}&page=${page}&verifiable=true`;
      let data;
      try {
        data = await throttledFetch(url, isCancelled);
      } catch (e) {
        if (isCancelled()) break;
        throw new Error(`Stopped after ${out.length.toLocaleString()} of ~${(total || out.length).toLocaleString()} species: ${e.message} Click Refresh to try again.`);
      }
      total = data.total_results || total;
      const results = data.results || [];
      for (const r of results) {
        if (!r.taxon || seen.has(r.taxon.id)) continue; // counts can shift between pages while paging
        seen.add(r.taxon.id);
        out.push({ taxonId: r.taxon.id, taxon: trimTaxon(r.taxon), count: r.count });
      }
      onProgress(out.length, Math.max(total, out.length));
      if (results.length < perPage || (total && page * perPage >= total)) break;
    }
    return out;
  }

  async function fetchPlaceTotalObservations(placeId, isCancelled) {
    const url = `${API_BASE}/observations?place_id=${placeId}&per_page=0&verifiable=true`;
    const data = await throttledFetch(url, isCancelled);
    return data.total_results || 0;
  }

  function buildLifers(observations) {
    const best = new Map();
    for (const obs of observations) {
      if (!isSpeciesRank(obs.taxon)) continue;
      const key = obs.taxon.id;
      const existing = best.get(key);
      if (!existing || (obs.observed_on && (!existing.observed_on || obs.observed_on < existing.observed_on))) {
        best.set(key, obs);
      }
    }
    return Array.from(best.values());
  }

  function buildPersonalPlaceFirsts(observations, placeCache) {
    const levels = ['country', 'state', 'county'];
    const bestMap = { country: new Map(), state: new Map(), county: new Map() };
    for (const obs of observations) {
      if (!isSpeciesRank(obs.taxon)) continue;
      for (const level of levels) {
        const place = getObsPlaceOfLevel(obs, placeCache, level);
        if (!place) continue;
        const key = obs.taxon.id + '|' + place.id;
        const existing = bestMap[level].get(key);
        if (!existing || (obs.observed_on && (!existing.obs.observed_on || obs.observed_on < existing.obs.observed_on))) {
          bestMap[level].set(key, { obs, place });
        }
      }
    }
    const out = {};
    for (const level of levels) out[level] = Array.from(bestMap[level].values());
    // World-first candidates are simply the user's earliest sighting of each species (their
    // lifers); verification then checks them against every observation on iNaturalist.
    out.world = buildLifers(observations).map((obs) => ({ obs, place: WORLD_PLACE }));
    return out;
  }

  // Pseudo-place for the World Firsts tab: id 0 keeps verification keys distinct from real places.
  const WORLD_PLACE = { id: 0, name: 'Worldwide' };
  const FIRST_LEVELS = ['country', 'state', 'county', 'world'];

  // Species-level notability: conservation status. Shared by user mode (which adds a
  // per-observation geoprivacy reason on top) and place mode (species_counts has no
  // per-observation data, so this is the whole story there).
  //
  // Notable categories:
  //   rare     — few observations of the species on iNaturalist worldwide (threshold is adjustable)
  //   global   — globally threatened: IUCN Red List Vulnerable or worse (few exist in the world)
  //   local    — a threatened/protected status attached to the taxon in iNaturalist's data
  //   obscured — user mode only: the sighting's location is hidden (sensitive species)
  // rare/global come from a per-species lookup (taxonInfo, cached in the 'taxa' store) that fills
  // in in the background, so reasons are computed at render time rather than once at load.

  const IUCN_NAMES = { 30: 'Vulnerable', 40: 'Endangered', 50: 'Critically Endangered', 60: 'Extinct in the Wild', 70: 'Extinct' };
  const taxonInfo = new Map(); // taxonId -> { id, observations_count, iucn, iucnCode, fetchedAt }

  const NOTABLE_CATEGORIES = [
    { value: 'all', label: 'All notable' },
    { value: 'rare', label: 'Rare (few records worldwide in every source checked)' },
    { value: 'global', label: 'Endangered worldwide (IUCN Vulnerable or worse)' },
    { value: 'imperiled', label: 'Imperiled worldwide (NatureServe G1–G3)' },
    { value: 'regional', label: 'Rare in the state (NatureServe S1–S2, eBird state list)' },
    { value: 'local', label: 'Protected / threatened status' },
    { value: 'obscured', label: 'Obscured location (sensitive)', userOnly: true },
  ];
  const notableSettings = { category: 'all', rareThreshold: 100, useGbif: true };
  try {
    const saved = JSON.parse(localStorage.getItem('inat_notable_settings') || 'null');
    if (saved && NOTABLE_CATEGORIES.some((c) => c.value === saved.category)) notableSettings.category = saved.category;
    if (saved && saved.rareThreshold > 0) notableSettings.rareThreshold = Math.floor(saved.rareThreshold);
    if (saved && typeof saved.useGbif === 'boolean') notableSettings.useGbif = saved.useGbif;
  } catch {}
  function saveNotableSettings() {
    try { localStorage.setItem('inat_notable_settings', JSON.stringify(notableSettings)); } catch {}
  }

  // stateName: the state/province the sighting is in (user mode) or the searched place's state
  // (place mode), for NatureServe state ranks and eBird state lists. May be null.
  function taxonNotableReasons(taxon, obscured, stateName) {
    const reasons = [];
    const info = taxonInfo.get(taxon.id);
    const globalName = info && info.iucn >= 30 ? IUCN_NAMES[info.iucn] : null;
    if (globalName) reasons.push({ cat: 'global', text: `${globalName} worldwide (IUCN)`, cls: 'danger' });
    const world = worldRecordCount(info);
    if (info && isSpeciesRank(taxon) && world != null && world < notableSettings.rareThreshold) {
      const checked = sourcesChecked(info);
      let text = `Rare: at most ${world.toLocaleString()} record${world === 1 ? '' : 's'} worldwide`;
      if (notableSettings.useGbif) text += checked.pending ? ' (more sources still being checked)' : ` in ${checked.n} source${checked.n === 1 ? '' : 's'}`;
      reasons.push({ cat: 'rare', text, cls: 'warn' });
    }
    const g = gRankOf(info);
    if (g && isImperiledRank(g)) reasons.push({ cat: 'imperiled', text: `NatureServe ${g}: ${rankWords(g)} worldwide`, cls: 'danger' });
    const sr = sRankIn(info, stateName);
    if (sr && isImperiledRank(sr)) reasons.push({ cat: 'regional', text: `NatureServe ${sr} in ${stateName}: ${rankWords(sr)}`, cls: 'warn' });
    if (stateName && ebirdMissing.has(`${taxon.id}|${stateName}`)) reasons.push({ cat: 'regional', text: `Not on eBird’s ${stateName} list — possible state record`, cls: 'danger' });
    const cs = taxon.conservation_status;
    // "Least concern", "secure" and "apparently secure" (NatureServe 4–5) mean not at risk.
    if (taxon.threatened === true || (cs && cs.status_name && !/least concern|secure|not applicable|unrank|no status|data deficient/i.test(cs.status_name))) {
      const sameAsGlobal = globalName && cs && cs.status_name && cs.status_name.toLowerCase() === globalName.toLowerCase();
      const sameAsNatureServe = cs && cs.status_name && /imperiled|vulnerable|extirpated|historical/i.test(cs.status_name) && reasons.some((r) => r.cat === 'regional' || r.cat === 'imperiled');
      if (!sameAsGlobal && !sameAsNatureServe) reasons.push({ cat: 'local', text: cs && cs.status_name ? `Conservation status: ${cs.status_name}` : 'Threatened', cls: 'warn' });
    }
    if (obscured) reasons.push({ cat: 'obscured', text: 'Location obscured (sensitive species)', cls: 'warn' });
    return reasons;
  }

  function effectiveNotableCategory(ns) {
    const c = NOTABLE_CATEGORIES.find((x) => x.value === notableSettings.category);
    return c && (ns === 'user' || !c.userOnly) ? c.value : 'all';
  }

  function reasonsMatchCategory(reasons, ns) {
    const cat = effectiveNotableCategory(ns);
    if (cat === 'all') return reasons.length > 0;
    return reasons.some((r) => r.cat === cat);
  }

  // One candidate per species, not one per observation — a species seen on five different days
  // would otherwise show up as five near-identical cards. Keeps the earliest sighting per taxon,
  // matching how lifers are deduped, and remembers whether any sighting had its location hidden.
  function identifyNotable(observations) {
    const best = new Map();
    for (const obs of observations) {
      const t = obs.taxon;
      if (!t) continue;
      const geo = obs.geoprivacy || obs.taxon_geoprivacy;
      const obscured = geo === 'obscured' || geo === 'private';
      const existing = best.get(t.id);
      if (!existing) { best.set(t.id, { obs, obscured }); continue; }
      if (obscured) existing.obscured = true;
      if (obs.observed_on && (!existing.obs.observed_on || obs.observed_on < existing.obs.observed_on)) existing.obs = obs;
    }
    return Array.from(best.values());
  }

  function obsStateName(obs) {
    const p = getObsPlaceOfLevel(obs, state.placeCache, 'state');
    return p ? p.name : null;
  }
  function userNotableList() {
    const out = [];
    for (const c of state.notable) {
      const stateName = obsStateName(c.obs);
      const reasons = taxonNotableReasons(c.obs.taxon, c.obscured, stateName);
      if (reasonsMatchCategory(reasons, 'user')) out.push({ obs: c.obs, reasons, stateName });
    }
    return out;
  }

  function placeNotableList() {
    const out = [];
    const stateName = placeStateName(placeState.currentPlace);
    for (const entry of placeState.speciesList) {
      const reasons = taxonNotableReasons(entry.taxon, false, stateName);
      if (reasonsMatchCategory(reasons, 'place')) out.push({ ...entry, reasons, stateName });
    }
    return out;
  }

  // ---------- worldwide species facts (observation count + global IUCN status) ----------

  const TAXON_INFO_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000; // counts drift slowly; refresh monthly
  const TAXA_PER_REQUEST = 30; // the /taxa/:ids endpoint rejects more than this ("Too many IDs")
  const taxonEnrich = { user: { done: 0, total: 0, failed: 0, running: false }, place: { done: 0, total: 0, failed: 0, running: false } };
  let taxonInfoLoaded = null;

  function loadTaxonInfoCache() {
    if (!taxonInfoLoaded) {
      taxonInfoLoaded = (async () => {
        const db = await dbPromise;
        for (const r of await idbGetAll(db, 'taxa')) if (!taxonInfo.has(r.id)) taxonInfo.set(r.id, r);
      })();
    }
    return taxonInfoLoaded;
  }

  function taxonInfoFromApi(t) {
    // Global statuses have no place; prefer the IUCN Red List's if there are several.
    const globals = (t.conservation_statuses || []).filter((s) => !s.place && !s.place_id);
    const pick = globals.find((s) => /iucn/i.test(s.authority || '')) || globals.sort((a, b) => (b.iucn || 0) - (a.iucn || 0))[0];
    return {
      id: t.id,
      observations_count: typeof t.observations_count === 'number' ? t.observations_count : null,
      iucn: pick && typeof pick.iucn === 'number' ? pick.iucn : null,
      iucnCode: pick ? pick.status || null : null,
      name: t.name || null,
      iconic: t.iconic_taxon_name || null,
      rankLevel: typeof t.rank_level === 'number' ? t.rank_level : null,
      ns: natureServeFromInat(t),
      fetchedAt: Date.now(),
    };
  }
  // NatureServe ranks iNaturalist already carries: { 'Louisiana': 'S1', 'United States': 'N3', '': 'G3' }.
  function natureServeFromInat(t) {
    const out = {};
    for (const st of t.conservation_statuses || []) {
      if (!/natureserve/i.test(st.authority || '') || !st.status) continue;
      out[st.place ? st.place.name : ''] = String(st.status).toUpperCase();
    }
    return Object.keys(out).length ? out : null;
  }

  // A refreshed iNaturalist lookup must not wipe the GBIF fields cached on the same record.
  const GBIF_FIELDS = ['gbifKey', 'gbifName', 'gbifCount', 'gbifStatus', 'gbifFetchedAt',
    'gbifEbird', 'gbifSpecimens', 'idigbioCount', 'nsGRank', 'nsSRanks', 'nsUrl', 'srcStatus', 'srcFetchedAt'];
  function keepGbifFields(rec) {
    const prev = taxonInfo.get(rec.id);
    if (prev) for (const f of GBIF_FIELDS) if (prev[f] !== undefined && rec[f] === undefined) rec[f] = prev[f];
    return rec;
  }

  // ---------- GBIF: records beyond iNaturalist (museums, eBird, surveys, other platforms) ----------
  //
  // "Rare" means few records worldwide. iNaturalist alone undercounts many groups (birds above all,
  // which have millions of eBird records in GBIF), so when GBIF is on, a species is rare only if
  // it is rare in BOTH: the larger of its iNaturalist count and its GBIF occurrence count is used.
  // GBIF already includes iNaturalist's research-grade records, so the two are not added together.
  // Only species already under the threshold on iNaturalist need a GBIF lookup.

  const GBIF_API = 'https://api.gbif.org/v1';
  const GBIF_MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;
  const GBIF_KEYS_PER_REQUEST = 50;
  const gbifEnrich = { done: 0, total: 0, failed: 0, running: false };

  // Separate, small queue for api.gbif.org (a different service with its own limits).
  let gbifActive = 0;
  const gbifWaiting = [];
  async function gbifFetch(path, isCancelled) {
    if (gbifActive >= 3) await new Promise((r) => gbifWaiting.push(r));
    gbifActive++;
    try {
      for (let attempt = 0; ; attempt++) {
        if (isCancelled()) throw new Error('Cancelled');
        let res = null;
        try { res = await fetch(`${GBIF_API}${path}`); } catch { res = null; }
        if (res && res.ok) return res.json();
        if (res && res.status < 500 && res.status !== 429) throw new Error(`GBIF error ${res.status}`);
        if (attempt >= 3) throw new Error('Could not reach GBIF');
        await sleep(2000 * (attempt + 1));
      }
    } finally {
      gbifActive--;
      const next = gbifWaiting.shift();
      if (next) next();
    }
  }

  // iNaturalist's iconic group → the GBIF backbone group used to disambiguate renamed species.
  const ICONIC_TO_GBIF = {
    Aves: 'Aves', Amphibia: 'Amphibia', Reptilia: 'Reptilia', Mammalia: 'Mammalia', Actinopterygii: 'Actinopterygii',
    Insecta: 'Insecta', Arachnida: 'Arachnida', Mollusca: 'Mollusca', Plantae: 'Plantae', Fungi: 'Fungi', Chromista: 'Chromista', Protozoa: 'Protozoa',
  };
  const gbifGroupKeys = new Map();
  async function gbifGroupKey(iconic, isCancelled) {
    const name = ICONIC_TO_GBIF[iconic];
    if (!name) return null;
    if (!gbifGroupKeys.has(name)) {
      gbifGroupKeys.set(name, gbifFetch(`/species/match?name=${encodeURIComponent(name)}&strict=true`, isCancelled)
        .then((d) => (d.matchType === 'EXACT' ? d.usageKey : null)).catch(() => { gbifGroupKeys.delete(name); return null; }));
    }
    return gbifGroupKeys.get(name);
  }

  // Name → GBIF backbone taxon. Exact match first. iNaturalist often adopts new names before the
  // GBIF backbone does (e.g. Cooper's Hawk: Astur cooperii here, Accipiter cooperii in GBIF), so
  // if that fails, look for an accepted species with the same epithet inside the same group and
  // use it only if exactly one turns up. Anything ambiguous stays unmatched (iNaturalist-only).
  async function gbifMatch(info, isCancelled) {
    const name = info.name;
    if (!name) return null;
    const exact = await gbifFetch(`/species/match?name=${encodeURIComponent(name)}&strict=true`, isCancelled);
    const infraspecific = info.rankLevel != null && info.rankLevel < 10;
    if (exact.matchType === 'EXACT' && (exact.rank === 'SPECIES' || infraspecific)) {
      const key = infraspecific ? exact.usageKey : (exact.speciesKey || exact.usageKey);
      return key ? { key, name: infraspecific ? exact.scientificName : (exact.species || exact.canonicalName) } : null;
    }
    const parts = name.split(/\s+/);
    if (infraspecific || parts.length !== 2) return null;
    const group = await gbifGroupKey(info.iconic, isCancelled);
    if (!group) return null;
    const found = await gbifFetch(`/species/search?q=${encodeURIComponent(parts[1])}&rank=SPECIES&status=ACCEPTED&datasetKey=d7dddbf4-2cf0-4f39-9b2a-bb099caae36c&highertaxonKey=${group}&limit=20`, isCancelled);
    const same = (found.results || []).filter((r) => r.taxonomicStatus === 'ACCEPTED' && r.canonicalName && r.canonicalName.split(/\s+/)[1] === parts[1]);
    return same.length === 1 ? { key: same[0].key, name: same[0].canonicalName } : null;
  }

  function needsGbif(info) {
    if (!info || !notableSettings.useGbif || info.observations_count == null) return false;
    if (info.observations_count >= notableSettings.rareThreshold) return false; // already not rare
    return !info.gbifFetchedAt || Date.now() - info.gbifFetchedAt > GBIF_MAX_AGE_MS;
  }

  let gbifRunId = 0;
  // taxa: the loaded taxon objects ({ id, name, rank_level }); names fill in for older cached
  // records that predate storing them.
  async function enrichGbif(taxa, onUpdate) {
    const myRun = ++gbifRunId;
    const isCancelled = () => myRun !== gbifRunId;
    const byId = new Map();
    for (const t of taxa) if (t && !byId.has(t.id)) byId.set(t.id, t);
    const todo = [...byId.values()].map((t) => {
      const info = taxonInfo.get(t.id);
      if (!info) return null;
      return { ...info, name: info.name || t.name || null, rankLevel: info.rankLevel != null ? info.rankLevel : (typeof t.rank_level === 'number' ? t.rank_level : null) };
    }).filter(needsGbif);
    Object.assign(gbifEnrich, { done: 0, total: todo.length, failed: 0, running: todo.length > 0 });
    onUpdate();
    if (!todo.length) return;
    const db = await dbPromise;
    const save = async (recs) => { for (const r of recs) taxonInfo.set(r.id, r); await idbPutMany(db, 'taxa', recs); };
    try {
      // 1) names → GBIF keys (one lookup each, cached with the record)
      const matched = [];
      await Promise.all(todo.map(async (info) => {
        if (info.gbifKey && info.gbifName) { matched.push(info); return; }
        try {
          const m = await gbifMatch(info, isCancelled);
          if (isCancelled()) return;
          if (m) matched.push({ ...info, gbifKey: m.key, gbifName: m.name });
          else {
            await save([{ ...info, gbifKey: null, gbifName: null, gbifCount: null, gbifStatus: 'nomatch', gbifFetchedAt: Date.now() }]);
            gbifEnrich.done++; onUpdate();
          }
        } catch (e) {
          if (isCancelled()) return;
          gbifEnrich.failed++; gbifEnrich.done++; onUpdate();
        }
      }));
      // 2) occurrence counts, many species per request (faceted by species key)
      const species = matched.filter((i) => !(i.rankLevel != null && i.rankLevel < 10));
      const infra = matched.filter((i) => i.rankLevel != null && i.rankLevel < 10);
      for (let i = 0; i < species.length; i += GBIF_KEYS_PER_REQUEST) {
        if (isCancelled()) return;
        const chunk = species.slice(i, i + GBIF_KEYS_PER_REQUEST);
        try {
          const qs = chunk.map((c) => `taxonKey=${c.gbifKey}`).join('&');
          const d = await gbifFetch(`/occurrence/search?limit=0&facet=speciesKey&facetLimit=${chunk.length + 10}&${qs}`, isCancelled);
          const counts = new Map();
          for (const f of (d.facets || [])) for (const c of (f.counts || [])) counts.set(Number(c.name), c.count);
          await save(chunk.map((c) => ({ ...c, gbifCount: counts.get(c.gbifKey) || 0, gbifStatus: 'ok', gbifFetchedAt: Date.now() })));
        } catch (e) {
          if (isCancelled()) return;
          gbifEnrich.failed += chunk.length;
        }
        gbifEnrich.done += chunk.length;
        onUpdate();
      }
      for (const c of infra) {
        if (isCancelled()) return;
        try {
          const d = await gbifFetch(`/occurrence/search?limit=0&taxonKey=${c.gbifKey}`, isCancelled);
          await save([{ ...c, gbifCount: d.count || 0, gbifStatus: 'ok', gbifFetchedAt: Date.now() }]);
        } catch (e) { if (isCancelled()) return; gbifEnrich.failed++; }
        gbifEnrich.done++;
        onUpdate();
      }
    } finally {
      if (!isCancelled()) { gbifEnrich.running = false; onUpdate(); }
    }
  }

  // Worldwide record count used for "rare": the largest count in any source. The sources overlap
  // (GBIF holds iNaturalist's research-grade records, eBird's whole dataset and most museum
  // specimens; iDigBio holds museum specimens), so they're never added — a species counts as rare
  // only if every source checked has few records of it.
  function worldRecordCount(info) {
    if (!info || info.observations_count == null) return null;
    let n = info.observations_count;
    if (notableSettings.useGbif) {
      if (info.gbifStatus === 'ok' && typeof info.gbifCount === 'number') n = Math.max(n, info.gbifCount);
      if (typeof info.idigbioCount === 'number') n = Math.max(n, info.idigbioCount);
    }
    return n;
  }
  function sourcesChecked(info) {
    let n = 1;
    if (info.gbifStatus === 'ok') n++;
    if (typeof info.idigbioCount === 'number') n++;
    const pending = (gbifEnrich.running && !info.gbifStatus) || (srcEnrich.running && srcQueued.has(info.id));
    return { n, pending };
  }

  // ---------- NatureServe ranks, states, eBird and the per-find evidence line ----------
  const US_STATES = { AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming' };
  const US_STATE_ABBR = Object.fromEntries(Object.entries(US_STATES).map(([a, n]) => [n, a]));
  // The state a searched place lies in: the place itself, or the "LA" in "Bluebonnet Swamp, LA, US".
  function placeStateName(place) {
    if (!place) return null;
    if (classifyPlace(place) === 'state') return place.name;
    const parts = String(place.display_name || '').split(',').map((x) => x.trim());
    for (let i = parts.length - 1; i >= 1; i--) {
      if (US_STATES[parts[i]]) return US_STATES[parts[i]];
      if (US_STATE_ABBR[parts[i]]) return parts[i];
    }
    return null;
  }
  function gRankOf(info) { return (info && (info.nsGRank || (info.ns && info.ns['']))) || null; }
  function sRankIn(info, stateName) {
    if (!info || !stateName) return null;
    const ab = US_STATE_ABBR[stateName];
    return (ab && info.nsSRanks && info.nsSRanks[ab]) || (info.ns && info.ns[stateName]) || null;
  }
  // G1/S1 critically imperiled, 2 imperiled, 3 vulnerable (G only), H possibly extinct/extirpated,
  // X presumed extinct/extirpated. "S1S2"-style ranges count by their first number.
  // Migratory species carry one rank per population ("S2N,S5B": imperiled in winter, secure as a
  // breeder); the species counts only if its most secure population is still imperiled.
  function isImperiledRank(r) {
    const parts = String(r).toUpperCase().split(/[,;]\s*/);
    return parts.length > 0 && parts.every((part) => {
      const m = /^([GSTN])(\d|H|X)/.exec(part.trim());
      if (!m) return false;
      if (m[2] === 'H' || m[2] === 'X') return true;
      return m[1] === 'S' || m[1] === 'N' ? +m[2] <= 2 : +m[2] <= 3;
    });
  }
  function rankWords(r) {
    const m = /^[GSTN](\d|H|X)/.exec(String(r).toUpperCase());
    const local = /^[SN]/.test(String(r).toUpperCase());
    return !m ? '' : { 1: 'critically imperiled', 2: 'imperiled', 3: 'vulnerable', 4: 'apparently secure', 5: 'secure', H: local ? 'possibly extirpated' : 'possibly extinct', X: local ? 'presumed extirpated' : 'presumed extinct' }[m[1]] || '';
  }

  // eBird: eBird's whole dataset is in GBIF, so its record counts come from there with no key.
  // An optional personal eBird API key adds a check against each state's eBird species list.
  let ebirdKey = '';
  let ebirdBoxOpen = false;
  document.addEventListener('toggle', (e) => { if (e.target.classList && e.target.classList.contains('ebird-key-box')) ebirdBoxOpen = e.target.open; }, true);
  try { ebirdKey = localStorage.getItem('inat_ebird_key') || ''; } catch {}
  const ebirdMissing = new Set(); // `${taxonId}|${stateName}` for birds not on that state's eBird list
  const ebirdState = { running: false, error: '', checked: 0 };
  let ebirdCodes = null; // Promise<Map(sciName lowercase -> speciesCode)>
  const ebirdLists = new Map(); // region -> Promise<Set(speciesCode)>
  function loadEbirdCodes() {
    if (!ebirdCodes) {
      ebirdCodes = fetch('https://api.ebird.org/v2/ref/taxonomy/ebird?fmt=json&cat=species,issf')
        .then((r) => { if (!r.ok) throw new Error(`eBird error ${r.status}`); return r.json(); })
        .then((list) => new Map(list.map((x) => [String(x.sciName).toLowerCase(), x.speciesCode])))
        .catch((e) => { ebirdCodes = null; throw e; });
    }
    return ebirdCodes;
  }
  function ebirdCodeFor(sciName) {
    return loadEbirdCodes().then((m) => m.get(String(sciName || '').toLowerCase()) || null, () => null);
  }
  const ebirdCodeCache = new Map();
  // eBird species codes already worked out are kept in this browser, so species links don't need
  // eBird's 5 MB taxonomy again on later visits. '' marks "not in eBird's taxonomy".
  const EBIRD_CODES_KEY = 'inat_ebird_codes';
  try { for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem(EBIRD_CODES_KEY) || '{}'))) ebirdCodeCache.set(Number(k), v); } catch (e) { /* ignore */ }
  const ebirdPending = new Map(); // taxonId -> scientific name
  let ebirdLinkTimer = null, ebirdLinkFailed = false;
  function queueEbirdCode(taxon) {
    if (ebirdLinkFailed || ebirdCodeCache.has(taxon.id)) return;
    ebirdPending.set(taxon.id, taxon.name);
    if (!ebirdLinkTimer) ebirdLinkTimer = setTimeout(resolveEbirdCodes, 400);
  }
  async function resolveEbirdCodes() {
    ebirdLinkTimer = null;
    let codes;
    try { codes = await loadEbirdCodes(); } catch (e) { ebirdLinkFailed = true; ebirdPending.clear(); return; }
    for (const [id, name] of ebirdPending) ebirdCodeCache.set(id, codes.get(String(name || '').toLowerCase()) || '');
    ebirdPending.clear();
    try { localStorage.setItem(EBIRD_CODES_KEY, JSON.stringify(Object.fromEntries([...ebirdCodeCache].filter(([, v]) => v != null)))); } catch (e) { /* storage full: codes are just looked up again */ }
    updateExtLinksInDom();
  }
  function ebirdStateList(region) {
    if (!ebirdLists.has(region)) {
      ebirdLists.set(region, fetch(`https://api.ebird.org/v2/product/spplist/${region}`, { headers: { 'X-eBirdApiToken': ebirdKey } })
        .then((r) => { if (r.status === 401 || r.status === 403) throw new Error('eBird rejected the API key'); if (!r.ok) throw new Error(`eBird error ${r.status}`); return r.json(); })
        .then((codes) => new Set(codes))
        .catch((e) => { ebirdLists.delete(region); throw e; }));
    }
    return ebirdLists.get(region);
  }
  // Birds seen in a US state that eBird has never recorded there.
  async function enrichEbird(pairs, onUpdate) {
    if (!ebirdKey || ebirdState.running) return;
    const todo = pairs.filter((p) => p.iconic === 'Aves' && US_STATE_ABBR[p.stateName]);
    if (!todo.length) return;
    Object.assign(ebirdState, { running: true, error: '', checked: 0 });
    onUpdate();
    try {
      const codes = await loadEbirdCodes();
      for (const p of todo) {
        const code = codes.get(String(p.name).toLowerCase());
        if (!code) continue; // name differs from eBird's taxonomy: no verdict rather than a false alarm
        ebirdCodeCache.set(p.taxonId, code);
        const list = await ebirdStateList(`US-${US_STATE_ABBR[p.stateName]}`);
        const key = `${p.taxonId}|${p.stateName}`;
        if (list.has(code)) ebirdMissing.delete(key); else ebirdMissing.add(key);
        ebirdState.checked++;
      }
    } catch (e) {
      ebirdState.error = e.message;
    }
    ebirdState.running = false;
    onUpdate();
  }

  // BugGuide species pages. BugGuide can't be queried from a web page, but Wikidata records each
  // taxon's BugGuide node (P2464) against its iNaturalist ID (P3151), so look it up there in
  // batches as insect cards render. Results (including "not on BugGuide") are kept in this browser.
  const BUGGUIDE_KEY = 'inat_bugguide_nodes';
  const bugguideNodes = (() => {
    try { return new Map(Object.entries(JSON.parse(localStorage.getItem(BUGGUIDE_KEY) || '{}'))); } catch (e) { return new Map(); }
  })();
  const bugguidePending = new Set();
  const bugguideFailed = new Set(); // lookups that errored this session; not retried until reload
  let bugguideTimer = null, bugguideRunning = false;
  function bugguideNode(taxonId) {
    const id = String(taxonId);
    if (bugguideNodes.has(id)) return bugguideNodes.get(id);
    if (!bugguideFailed.has(id)) {
      bugguidePending.add(id);
      if (!bugguideTimer && !bugguideRunning) bugguideTimer = setTimeout(lookupBugguideNodes, 300);
    }
    return undefined;
  }
  async function lookupBugguideNodes() {
    bugguideTimer = null;
    if (bugguideRunning || !bugguidePending.size) return;
    bugguideRunning = true;
    let found = false;
    while (bugguidePending.size) {
      const batch = [...bugguidePending].slice(0, 150);
      batch.forEach((id) => bugguidePending.delete(id));
      const query = `SELECT ?inat ?bg WHERE { VALUES ?inat { ${batch.map((id) => `"${id}"`).join(' ')} } ?item wdt:P3151 ?inat; wdt:P2464 ?bg }`;
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 20000);
        const r = await fetch(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(query)}`, { signal: ctrl.signal, headers: { Accept: 'application/sparql-results+json' } });
        clearTimeout(timer);
        if (!r.ok) throw new Error(`Wikidata error ${r.status}`);
        const data = await r.json();
        batch.forEach((id) => bugguideNodes.set(id, null));
        for (const b of data.results.bindings) {
          const node = b.bg && /^\d+$/.test(b.bg.value) ? b.bg.value : null;
          if (node && !bugguideNodes.get(b.inat.value)) { bugguideNodes.set(b.inat.value, node); found = true; }
        }
      } catch (e) {
        batch.forEach((id) => bugguideFailed.add(id));
      }
    }
    try { localStorage.setItem(BUGGUIDE_KEY, JSON.stringify(Object.fromEntries(bugguideNodes))); } catch (e) { /* storage full or blocked: lookups just repeat next visit */ }
    bugguideRunning = false;
    updateExtLinksInDom();
    if (found) { scheduleNotableRerender('user'); if (placeState.currentPlace) scheduleNotableRerender('place'); }
    if (bugguidePending.size) bugguideTimer = setTimeout(lookupBugguideNodes, 300);
  }

  // Specimens and NatureServe ranks for the species worth checking: rare candidates and anything
  // with a conservation status. Three small lookups each, cached for 90 days.
  const SRC_MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;
  const EBIRD_GBIF_DATASET = '4fa7b334-ce0d-4e88-aaae-2e0c138d049e'; // eBird Observation Dataset
  const srcEnrich = { done: 0, total: 0, failed: 0, running: false };
  const srcQueued = new Set(); // species waiting for (or in) the current cross-check
  // Outside services get a 10-second limit per request, and a service that fails three times in
  // a row is skipped for the rest of the run, so one slow site can't stall the whole check.
  const srcHealth = { idigbio: { fails: 0, off: false }, natureserve: { fails: 0, off: false } };
  async function extFetch(url, opts, isCancelled, source) {
    const h = srcHealth[source];
    if (h && h.off) throw new Error('skipped');
    for (let attempt = 0; ; attempt++) {
      if (isCancelled()) throw new Error('Cancelled');
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000);
      let res = null;
      try { res = await fetch(url, { ...(opts || {}), signal: ctrl.signal }); } catch { res = null; }
      clearTimeout(timer);
      if (res && res.ok) { if (h) h.fails = 0; return res.json(); }
      if (res && res.status < 500 && res.status !== 429) throw new Error(`HTTP ${res.status}`);
      if (attempt >= 1) {
        if (h && ++h.fails >= 3) h.off = true;
        throw new Error('unreachable');
      }
      await sleep(1500);
    }
  }
  async function natureServeLookup(name, isCancelled) {
    const d = await extFetch('https://explorer.natureserve.org/api/data/speciesSearch', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ criteriaType: 'species', textCriteria: [{ paramType: 'quickSearch', searchToken: name }], pagingOptions: { page: 0, recordsPerPage: 5 } }),
    }, isCancelled, 'natureserve');
    const lower = name.toLowerCase();
    const hit = (d.results || []).find((r) => String(r.scientificName || '').toLowerCase() === lower);
    if (!hit) return null;
    const sRanks = {};
    for (const nation of hit.nations || []) for (const sub of nation.subnations || []) if (sub.subnationCode && sub.roundedSRank) sRanks[sub.subnationCode] = sub.roundedSRank;
    return { g: hit.roundedGRank || hit.gRank || null, s: sRanks, url: hit.nsxUrl || null };
  }
  function needsSources(info, taxon) {
    if (!info || !notableSettings.useGbif || !info.name || !isSpeciesRank(taxon)) return false;
    if (info.srcFetchedAt && Date.now() - info.srcFetchedAt < SRC_MAX_AGE_MS) return false;
    const world = worldRecordCount(info);
    const rareNow = world != null && world < notableSettings.rareThreshold;
    const hasStatus = (info.iucn != null && info.iucn >= 30) || taxon.threatened === true ||
      !!(info.ns && Object.values(info.ns).some(isImperiledRank));
    return rareNow || hasStatus;
  }
  let srcRunId = 0;
  async function enrichSources(taxa, onUpdate) {
    const myRun = ++srcRunId;
    const isCancelled = () => myRun !== srcRunId;
    const seen = new Set();
    const todo = [];
    for (const t of taxa) {
      if (!t || seen.has(t.id)) continue;
      seen.add(t.id);
      const info = taxonInfo.get(t.id);
      if (needsSources(info, t)) todo.push({ ...info });
    }
    Object.assign(srcEnrich, { done: 0, total: todo.length, failed: 0, running: todo.length > 0 });
    srcQueued.clear();
    for (const t of todo) srcQueued.add(t.id);
    onUpdate();
    if (!todo.length) return;
    const db = await dbPromise;
    let next = 0;
    async function worker() {
      while (next < todo.length) {
        if (isCancelled()) return;
        const info = todo[next++];
        const rec = { ...(taxonInfo.get(info.id) || info) };
        let ok = 0, tried = 0;
        const tasks = [];
        if (rec.gbifKey) {
          tried++;
          tasks.push(gbifFetch(`/occurrence/search?limit=0&taxonKey=${rec.gbifKey}&facet=basisOfRecord&facet=datasetKey&datasetKey.facetLimit=1000`, isCancelled).then((d) => {
            const facet = (name) => ((d.facets || []).find((f) => f.field === name) || { counts: [] }).counts;
            rec.gbifCount = d.count || 0;
            rec.gbifStatus = 'ok';
            rec.gbifEbird = (facet('DATASET_KEY').find((c) => c.name === EBIRD_GBIF_DATASET) || { count: 0 }).count;
            rec.gbifSpecimens = facet('BASIS_OF_RECORD').filter((c) => /SPECIMEN|MATERIAL_SAMPLE/.test(c.name)).reduce((a, c) => a + c.count, 0);
            ok++;
          }, () => {}));
        }
        if (!srcHealth.idigbio.off) {
          tried++;
          tasks.push(extFetch(`https://search.idigbio.org/v2/summary/count/records/?rq=${encodeURIComponent(JSON.stringify({ scientificname: rec.name.toLowerCase() }))}`, undefined, isCancelled, 'idigbio')
            .then((d) => { rec.idigbioCount = typeof d.itemCount === 'number' ? d.itemCount : null; ok++; }, () => {}));
        }
        if (!srcHealth.natureserve.off) {
          tried++;
          tasks.push(natureServeLookup(rec.name, isCancelled).then((ns) => {
            rec.nsGRank = ns ? ns.g : null; rec.nsSRanks = ns ? ns.s : null; rec.nsUrl = ns ? ns.url : null; ok++;
          }, () => {}));
        }
        await Promise.all(tasks);
        if (isCancelled()) return;
        // A skipped source makes the result partial; partial results are re-checked next time.
        const skipped = srcHealth.idigbio.off || srcHealth.natureserve.off;
        rec.srcStatus = ok === tried && !skipped ? 'ok' : ok ? 'partial' : 'failed';
        if (rec.srcStatus === 'ok') rec.srcFetchedAt = Date.now();
        else if (!ok) srcEnrich.failed++;
        taxonInfo.set(rec.id, rec);
        srcQueued.delete(rec.id);
        await idbPutMany(db, 'taxa', [rec]);
        srcEnrich.done++;
        onUpdate();
      }
    }
    try { await Promise.all([worker(), worker(), worker()]); }
    finally { if (!isCancelled()) { srcEnrich.running = false; onUpdate(); } }
  }

  // One line per find: what each source says, plus links to check sources that can't be queried
  // from a web page (BugGuide) or that deserve a human look (eBird, NatureServe, GBIF, iDigBio).
  function evidenceHtml(taxon, stateName) {
    const info = taxonInfo.get(taxon.id);
    if (!info) return '';
    const f = (n) => Number(n || 0).toLocaleString();
    const name = info.name || taxon.name;
    const parts = [];
    if (info.observations_count != null) parts.push(`iNaturalist ${f(info.observations_count)}`);
    if (notableSettings.useGbif) {
      if (info.gbifStatus === 'ok') {
        const sub = [];
        if (typeof info.gbifEbird === 'number' && (info.gbifEbird || info.iconic === 'Aves')) sub.push(`eBird ${f(info.gbifEbird)}`);
        if (typeof info.gbifSpecimens === 'number') sub.push(`specimens ${f(info.gbifSpecimens)}`);
        parts.push(`GBIF ${f(info.gbifCount)}${sub.length ? ` (${sub.join(', ')})` : ''}`);
      } else if (info.gbifStatus === 'nomatch') parts.push('GBIF: name not matched');
      if (typeof info.idigbioCount === 'number') parts.push(`iDigBio specimens ${f(info.idigbioCount)}`);
      const g = gRankOf(info), sr = sRankIn(info, stateName);
      if (g || sr) parts.push(`NatureServe ${[g, sr ? `${US_STATE_ABBR[stateName] || stateName} ${sr}` : null].filter(Boolean).join(' · ')}`);
      if (srcQueued.has(taxon.id) && srcEnrich.running) parts.push('checking more sources…');
    }
    const enc = encodeURIComponent;
    const links = [];
    if (info.iconic === 'Aves') {
      const code = ebirdCodeCache.get(taxon.id);
      links.push(['eBird', code ? `https://ebird.org/species/${code}${stateName && US_STATE_ABBR[stateName] ? `/US-${US_STATE_ABBR[stateName]}` : ''}` : `https://ebird.org/explore?q=${enc(name)}`]);
    }
    if (info.iconic === 'Insecta' || info.iconic === 'Arachnida') {
      const node = bugguideNode(taxon.id);
      links.push(['BugGuide', node ? `https://bugguide.net/node/view/${node}` : `https://bugguide.net/index.php?q=search&keys=${enc(name)}`]);
    }
    links.push(['GBIF', info.gbifKey ? `https://www.gbif.org/species/${info.gbifKey}` : `https://www.gbif.org/species/search?q=${enc(name)}`]);
    links.push(['NatureServe', info.nsUrl ? `https://explorer.natureserve.org${info.nsUrl}` : `https://explorer.natureserve.org/Search#q=${enc(name)}`]);
    // iDigBio's own portal closed in 2026 and redirects to its GBIF-hosted portal's home page.
    links.push(['iDigBio', info.gbifKey ? `https://idigbio.gbif.us/occurrence/search?taxonKey=${info.gbifKey}` : `https://idigbio.gbif.us/occurrence/search?q=${enc(name)}`]);
    return `<div class="evidence"><span class="ev-label">Records:</span> ${escapeHtml(parts.join(' · '))}` +
      `<span class="ev-links">Check: ${links.map(([label, href]) => `<a class="ev-link" href="${escapeHtml(href)}" target="_blank" rel="noopener">${label} ↗</a>`).join(' ')}</span></div>`;
  }

  // Older cached species records predate storing the scientific name; fill it in from the
  // loaded taxa so the cache (and anything exported from it) is readable without the ids.
  async function backfillTaxonNames(taxa) {
    const fixed = [];
    for (const t of taxa) {
      const info = t && taxonInfo.get(t.id);
      if (info && !info.name && t.name) {
        const rec = { ...info, name: t.name, rankLevel: info.rankLevel != null ? info.rankLevel : (typeof t.rank_level === 'number' ? t.rank_level : null) };
        taxonInfo.set(rec.id, rec);
        fixed.push(rec);
      }
    }
    if (fixed.length) await idbPutMany(await dbPromise, 'taxa', fixed);
  }

  // Runs the GBIF pass for whatever both modes currently show.
  function refreshGbifForLoaded() {
    const taxa = [];
    if (state.notable) for (const c of state.notable) if (isSpeciesRank(c.obs.taxon)) taxa.push(c.obs.taxon);
    if (placeState.speciesList) for (const e of placeState.speciesList) if (isSpeciesRank(e.taxon)) taxa.push({ ...e.taxon, id: e.taxonId });
    backfillTaxonNames(taxa);
    const rerenderBoth = () => { scheduleNotableRerender('user'); if (placeState.currentPlace) scheduleNotableRerender('place'); };
    enrichGbif(taxa, rerenderBoth).then(() => enrichSources(taxa, rerenderBoth)).catch(() => {});
    refreshEbirdForLoaded();
  }
  function refreshEbirdForLoaded() {
    if (!ebirdKey) return;
    const pairs = [];
    const info = (id) => taxonInfo.get(id) || {};
    if (state.notable) for (const c of state.notable) {
      const st = obsStateName(c.obs);
      if (st && isSpeciesRank(c.obs.taxon)) pairs.push({ taxonId: c.obs.taxon.id, name: c.obs.taxon.name, iconic: c.obs.taxon.iconic_taxon_name || info(c.obs.taxon.id).iconic, stateName: st });
    }
    const pst = placeStateName(placeState.currentPlace);
    if (pst && placeState.speciesList) for (const e of placeState.speciesList) {
      if (isSpeciesRank(e.taxon)) pairs.push({ taxonId: e.taxonId, name: e.taxon.name, iconic: e.taxon.iconic_taxon_name || info(e.taxonId).iconic, stateName: pst });
    }
    enrichEbird(pairs, () => { scheduleNotableRerender('user'); if (placeState.currentPlace) scheduleNotableRerender('place'); });
  }

  async function enrichTaxa(mode, taxonIds, isCancelled, onUpdate) {
    await loadTaxonInfoCache();
    const now = Date.now();
    const missing = [...new Set(taxonIds)].filter((id) => {
      const info = taxonInfo.get(id);
      return !info || now - info.fetchedAt > TAXON_INFO_MAX_AGE_MS || info.ns === undefined;
    });
    const prog = taxonEnrich[mode];
    Object.assign(prog, { done: 0, total: missing.length, failed: 0, running: missing.length > 0 });
    onUpdate();
    const db = await dbPromise;
    for (let i = 0; i < missing.length; i += TAXA_PER_REQUEST) {
      if (isCancelled()) { prog.running = false; return; }
      const chunk = missing.slice(i, i + TAXA_PER_REQUEST);
      try {
        // v2 answers 404 when none of the ids exist any more (taxa deleted or merged): nothing to store.
        const data = await throttledFetch(`${API_V2}/taxa/${chunk.join(',')}?${TAXON_FIELDS}`, isCancelled)
          .catch((err) => { if (err.message === 'Not found.') return { results: [] }; throw err; });
        const recs = (data.results || []).map(taxonInfoFromApi).map(keepGbifFields);
        for (const r of recs) taxonInfo.set(r.id, r);
        await idbPutMany(db, 'taxa', recs);
      } catch (e) {
        if (isCancelled()) { prog.running = false; return; }
        prog.failed += chunk.length;
      }
      prog.done += chunk.length;
      onUpdate();
    }
    prog.running = false;
    onUpdate();
  }

  function enrichNoteHtml(mode) {
    const p = taxonEnrich[mode];
    const parts = [];
    if (p.running) parts.push(`Looking up worldwide observation counts and IUCN status: ${p.done.toLocaleString()} / ${p.total.toLocaleString()} species checked — rare and endangered species appear here as they're found.`);
    if (p.failed) parts.push(`${p.failed.toLocaleString()} species couldn't be looked up (API error); reload later to retry.`);
    const g = gbifEnrich;
    if (notableSettings.useGbif && g.running) parts.push(`Checking GBIF for records outside iNaturalist: ${g.done.toLocaleString()} / ${g.total.toLocaleString()} rare candidates — species with many GBIF records drop off the rare list.`);
    if (notableSettings.useGbif && !g.running && g.failed) parts.push(`${g.failed.toLocaleString()} species couldn't be checked in GBIF; reload later to retry.`);
    const sx = srcEnrich;
    if (notableSettings.useGbif && sx.running) parts.push(`Cross-checking candidates in GBIF (eBird, specimens), iDigBio and NatureServe: ${sx.done.toLocaleString()} / ${sx.total.toLocaleString()} — finds common in any source drop off.`);
    if (notableSettings.useGbif && !sx.running && sx.failed) parts.push(`${sx.failed.toLocaleString()} species couldn't be cross-checked; reload later to retry.`);
    const down = [srcHealth.idigbio.off && 'iDigBio', srcHealth.natureserve.off && 'NatureServe'].filter(Boolean);
    if (notableSettings.useGbif && down.length) parts.push(`${down.join(' and ')} ${down.length > 1 ? 'aren’t' : 'isn’t'} responding right now, so ${down.length > 1 ? 'they were' : 'it was'} skipped; reload later to include ${down.length > 1 ? 'them' : 'it'}.`);
    if (ebirdState.running) parts.push('Checking birds against eBird state lists…');
    if (ebirdState.error) parts.push(`eBird: ${ebirdState.error}.`);
    return parts.length ? `<div class="status-line">${escapeHtml(parts.join(' '))}</div>` : '';
  }

  function notableControlsHtml(ns) {
    const cats = NOTABLE_CATEGORIES.filter((c) => ns === 'user' || !c.userOnly);
    const current = effectiveNotableCategory(ns);
    return `
      <div class="list-controls">
        <label>Show
          <select data-notable-category="${ns}">
            ${cats.map((c) => `<option value="${c.value}"${current === c.value ? ' selected' : ''}>${escapeHtml(c.label)}</option>`).join('')}
          </select>
        </label>
        <label>Rare = fewer than
          <input type="number" min="1" step="1" data-notable-threshold value="${notableSettings.rareThreshold}" style="width:100px;">
          records worldwide
        </label>
        <label title="Cross-check rare candidates in GBIF (which includes eBird's full dataset and museum collections), iDigBio museum specimens and NatureServe conservation ranks. A species counts as rare only if it is rare in every source.">
          <input type="checkbox" data-notable-gbif${notableSettings.useGbif ? ' checked' : ''}> Cross-check other sources (GBIF/eBird, iDigBio, NatureServe)
        </label>
      </div>
      <details class="ebird-key-box"${ebirdBoxOpen ? ' open' : ''}>
        <summary>${ebirdKey ? 'eBird state lists: on' : 'Optional: check birds against eBird state lists'}</summary>
        <p>With a free personal eBird API key, birds are also checked against eBird's list for the state they were seen in; a bird eBird has never recorded there is flagged as a possible state record. Get a key at <a href="https://ebird.org/api/keygen" target="_blank" rel="noopener">ebird.org/api/keygen</a> (needs an eBird login). It's kept only in this browser.</p>
        <label>eBird API key <input type="text" data-ebird-key value="${escapeHtml(ebirdKey)}" placeholder="e.g. a1b2c3d4e5f6" autocomplete="off" spellcheck="false" style="width:14em;"></label>
      </details>`;
  }

  // Includes taxonId so a re-identified observation (e.g. re-IDed to a different species during
  // a diff refresh) doesn't inherit a stale verdict computed for its old taxon at this place.
  function verifyKey(obsId, placeId, taxonId) { return `${obsId}_${placeId}_${taxonId}`; }

  function placeRecordKey(placeId, taxonId) { return `${placeId}_${taxonId}`; }

  // ---------- rendering ----------

  const el = (id) => document.getElementById(id);
  function freshListControls(tabs, defaultSort) {
    const controls = {};
    for (const tab of tabs) controls[tab] = { sort: defaultSort, page: 1, pageSize: DEFAULT_PAGE_SIZE };
    return controls;
  }
  const state = {
    currentUsername: '',
    observations: [],
    placeCache: {},
    lifers: [],
    placeFirsts: { country: [], state: [], county: [], world: [] },
    notable: [],
    listControls: freshListControls(['lifers', 'country', 'state', 'county', 'world', 'notable'], 'date_desc'),
    verifyResults: {}, // key -> { status: 'pending'|'confirmed'|'not_first'|'error', earliestUser, earliestDate, level }
    verifyProgress: { done: 0, total: 0, confirmed: 0 },
  };

  const placeState = {
    currentPlace: null, // { id, name, display_name, admin_level }
    speciesList: [], // [{ taxonId, taxon, count }]
    totalObservations: 0,
    listControls: freshListControls(['species', 'notable', 'records', 'compare'], 'count_desc'),
    recordResults: {}, // placeRecordKey -> { status: 'pending'|'done'|'error', obsId, user, date }
  };

  function taxonName(taxon) {
    return taxon.preferred_common_name || taxon.name;
  }

  function photoUrl(taxon) {
    return (taxon.default_photo && taxon.default_photo.square_url) || '';
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function verdictBadge(key) {
    const r = state.verifyResults[key];
    if (!r || r.status === 'pending') return { text: 'Checking…', cls: 'pending' };
    if (r.status === 'confirmed') return { text: r.level === 'world' ? 'First iNaturalist record in the world' : `Confirmed first ${r.level} record`, cls: 'confirmed' };
    if (r.status === 'not_first') return { text: `Not first — ${r.earliestUser || 'another observer'} recorded it ${r.earliestDate || 'earlier'}`, cls: 'not-first' };
    return { text: 'Verification failed', cls: 'error' };
  }

  function obsCardHtml(obs, badges, verifyKeyAttr, extraHtml) {
    const t = obs.taxon;
    if (!t) return '';
    const img = photoUrl(t);
    const common = taxonName(t);
    const showSci = common !== t.name;
    const place = obs.place_guess || '';
    const date = obs.observed_on || 'Unknown date';
    const allBadges = [...(badges || [])];
    if (state.currentUsername) extraHtml = (extraHtml || '') + speciesAllLinkHtml(t, !extraHtml);
    if (verifyKeyAttr) {
      const v = verdictBadge(verifyKeyAttr);
      allBadges.push({ text: v.text, cls: v.cls, verify: true });
    }
    return `
      ${cardOpen(`https://www.inaturalist.org/observations/${obs.id}`, verifyKeyAttr ? ` data-verify-key="${verifyKeyAttr}"` : '', extraHtml)}
        ${img ? `<img class="obs-thumb" src="${img}" alt="">` : `<div class="obs-thumb"></div>`}
        <div class="obs-info">
          <div class="obs-name">${escapeHtml(common)}${showSci ? ` <span class="obs-sci">${escapeHtml(t.name)}</span>` : ''}</div>
          <div class="obs-meta">${escapeHtml(date)} &middot; ${escapeHtml(place)}</div>
          ${allBadges.length ? `<div class="badge-row">${allBadges.map((b) => `<span class="badge${b.cls ? ' ' + b.cls : ''}"${b.verify ? ' data-verify-badge' : ''}>${escapeHtml(b.text)}</span>`).join('')}</div>` : ''}${extraHtml || ''}
        </div>
      ${cardClose(extraHtml)}`;
  }

  // A card is normally one link to iNaturalist. When it carries its own links (the Notable
  // "Check:" sources) it becomes a div with a full-size cover link, since links can't nest.
  function cardOpen(href, attrs, extraHtml) {
    if (!extraHtml) return `<a class="obs-card" href="${href}" target="_blank" rel="noopener"${attrs}>`;
    return `<div class="obs-card ev-card"${attrs}><a class="card-cover" href="${href}" target="_blank" rel="noopener" aria-label="Open on iNaturalist"></a>`;
  }
  function cardClose(extraHtml) { return extraHtml ? '</div>' : '</a>'; }

  function matchesFilter(taxon, filterText) {
    if (!filterText) return true;
    const hay = ((taxon.preferred_common_name || '') + ' ' + (taxon.name || '')).toLowerCase();
    return hay.includes(filterText.toLowerCase());
  }

  function oneYearAgoIso() {
    const d = new Date();
    d.setFullYear(d.getFullYear() - 1);
    return d.toISOString().slice(0, 10);
  }
  function recentLifers() {
    const since = oneYearAgoIso();
    return state.lifers.filter((o) => (o.observed_on || '') > since);
  }

  function userStatsList() {
    // Stats re-render every few verification results, so they read from the one-pass index
    // rather than rescanning every observation (and its place ids) each time.
    const obs = state.observations;
    const idx = userIndex();
    return [
      { label: 'Observations', num: obs.length },
      { label: 'Species Observed', num: idx.species.size, tab: 'lifelist' },
      // Every species' first sighting is a lifer, so the all-time count would just repeat Species
      // Observed; the last 12 months shows how fast the life list is still growing.
      { label: 'New Species, Last 12 Months', num: recentLifers().length },
      { label: 'Countries Visited', num: idx.places.country.size, places: 'country' },
      { label: 'States / Provinces', num: idx.places.state.size, places: 'state' },
      { label: 'Counties / Parishes', num: idx.places.county.size, places: 'county' },
      { label: 'Research Grade', num: pct(idx.researchGrade, obs.length), sub: `${idx.researchGrade.toLocaleString()} obs` },
      { label: 'Field Days', num: idx.fieldDays },
      { label: 'Confirmed First Records', num: state.verifyProgress.confirmed },
      { label: 'Notable Finds', num: userNotableList().length },
    ];
  }

  function renderStats() {
    const stats = userStatsList();
    el('statGrid').innerHTML = stats.map((s) => {
      const num = typeof s.num === 'number' ? s.num.toLocaleString() : s.num;
      const inner = `<div class="num">${num}</div><div class="label">${s.label}</div>`;
      if (s.places) return `<button type="button" class="stat-card" data-stat-places="${s.places}" title="See each place and what you observed there">${inner}<div class="more">View list ›</div></button>`;
      if (s.tab) return `<button type="button" class="stat-card" data-stat-tab="${s.tab}" title="Open your life list">${inner}<div class="more">View life list ›</div></button>`;
      return `<div class="stat-card">${inner}${s.sub ? `<div class="label" style="text-transform:none;">${s.sub}</div>` : ''}</div>`;
    }).join('');
  }

  function setVerifyStatusLine(text) {
    const line = el('verifyStatusLine');
    if (line) line.textContent = text;
  }

  const SORT_COMPARATORS = {
    date_desc: (accessors) => (a, b) => (accessors.dateFn(b) || '').localeCompare(accessors.dateFn(a) || ''),
    date_asc: (accessors) => (a, b) => (accessors.dateFn(a) || '').localeCompare(accessors.dateFn(b) || ''),
    name_asc: (accessors) => (a, b) => accessors.nameFn(a).localeCompare(accessors.nameFn(b)),
    name_desc: (accessors) => (a, b) => accessors.nameFn(b).localeCompare(accessors.nameFn(a)),
    place_asc: (accessors) => (a, b) => accessors.placeFn(a).localeCompare(accessors.placeFn(b)),
    place_desc: (accessors) => (a, b) => accessors.placeFn(b).localeCompare(accessors.placeFn(a)),
    status: (accessors) => (a, b) => accessors.statusRank(a) - accessors.statusRank(b),
    count_desc: (accessors) => (a, b) => accessors.countFn(b) - accessors.countFn(a),
    count_asc: (accessors) => (a, b) => accessors.countFn(a) - accessors.countFn(b),
    rarity_asc: (accessors) => (a, b) => accessors.rarityFn(a) - accessors.rarityFn(b),
    threat_desc: (accessors) => (a, b) => accessors.threatFn(b) - accessors.threatFn(a),
  };

  // Unknown counts sort last for "rarest first"; unknown status sorts last for "most threatened".
  const taxonRarity = (taxon) => { const n = worldRecordCount(taxonInfo.get(taxon.id)); return n != null ? n : 1e12; };
  const taxonThreat = (taxon) => { const i = taxonInfo.get(taxon.id); return i && i.iucn != null ? i.iucn : -1; };
  const NOTABLE_EXTRA_SORT_OPTIONS = [
    { value: 'rarity_asc', label: 'Rarest first (fewest worldwide)' },
    { value: 'threat_desc', label: 'Most threatened first (IUCN)' },
  ];

  // Sorts, clamps the current page into range, and slices out just that page — shared by every
  // listing tab so "page 2 of the county list" and "page 2 of lifers" behave identically.
  function paginateAndSort(items, controls, accessors) {
    const sorted = [...items].sort(SORT_COMPARATORS[controls.sort](accessors));
    const totalCount = sorted.length;
    const totalPages = Math.max(1, Math.ceil(totalCount / controls.pageSize));
    controls.page = Math.min(Math.max(1, controls.page), totalPages);
    const start = (controls.page - 1) * controls.pageSize;
    return { pageItems: sorted.slice(start, start + controls.pageSize), totalPages, totalCount };
  }

  // ns namespaces the data attributes ('user' vs 'place') so the two modes' controls never
  // collide — both have a tab literally called "notable", but they belong to separate state
  // objects (state.listControls vs placeState.listControls) and must be routed independently.
  function listControlsHtml(ns, tabKey, sortOptions, controls) {
    return `
      <div class="list-controls">
        <label>Sort by
          <select data-${ns}-sort-tab="${tabKey}">
            ${sortOptions.map((o) => `<option value="${o.value}"${controls.sort === o.value ? ' selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}
          </select>
        </label>
        <label>Per page
          <select data-${ns}-pagesize-tab="${tabKey}">
            ${[10, 25, 50, 100].map((n) => `<option value="${n}"${controls.pageSize === n ? ' selected' : ''}>${n}</option>`).join('')}
          </select>
        </label>
      </div>`;
  }

  function paginationHtml(ns, tabKey, totalPages, totalCount, controls) {
    return `
      <div class="pagination">
        <span class="page-summary">${totalCount} result${totalCount === 1 ? '' : 's'}</span>
        <div class="page-nav">
          <button class="secondary" data-${ns}-page-tab="${tabKey}" data-page-dir="prev"${controls.page <= 1 ? ' disabled' : ''}>Prev</button>
          <span class="page-info">Page ${controls.page} of ${totalPages}</span>
          <button class="secondary" data-${ns}-page-tab="${tabKey}" data-page-dir="next"${controls.page >= totalPages ? ' disabled' : ''}>Next</button>
        </div>
      </div>`;
  }

  const NAME_DATE_SORT_OPTIONS = [
    { value: 'date_desc', label: 'Date (newest first)' },
    { value: 'date_asc', label: 'Date (oldest first)' },
    { value: 'name_asc', label: 'Name (A–Z)' },
    { value: 'name_desc', label: 'Name (Z–A)' },
  ];

  function renderLifers() {
    if (deferUserTab('lifers')) return;
    const filterText = el('filterInput').value;
    const controls = state.listControls.lifers;
    const filtered = state.lifers.filter((o) => matchesFilter(o.taxon, filterText));
    const { pageItems, totalPages, totalCount } = paginateAndSort(filtered, controls, {
      dateFn: (o) => o.observed_on,
      nameFn: (o) => taxonName(o.taxon).toLowerCase(),
    });
    const container = el('tab-lifers');
    const controlsHtml = listControlsHtml('user', 'lifers', NAME_DATE_SORT_OPTIONS, controls);
    if (!totalCount) {
      container.innerHTML = controlsHtml + '<div class="empty-msg">No new species found.</div>';
      return;
    }
    container.innerHTML = controlsHtml +
      `<div class="card-list">${pageItems.map((o) => obsCardHtml(o, [{ text: 'Lifer' }])).join('')}</div>` +
      paginationHtml('user', 'lifers', totalPages, totalCount, controls);
  }

  const PLACE_FIRST_SORT_OPTIONS = [
    ...NAME_DATE_SORT_OPTIONS,
    { value: 'place_asc', label: 'Place (A–Z)' },
    { value: 'place_desc', label: 'Place (Z–A)' },
  ];

  const PLACE_FIRST_TAB_LABELS = { country: 'Country Firsts', state: 'State Firsts', county: 'County / Parish Firsts', world: 'World Firsts' };

  function placeFirstStatus(e) {
    const r = state.verifyResults[verifyKey(e.obs.id, e.place.id, e.obs.taxon.id)];
    return r ? r.status : 'pending';
  }

  // A candidate (the user's earliest sighting of a species in a given country/state/county) is
  // only listed once the background check confirms it is the earliest verifiable record of that
  // species in that place by ANY observer — i.e. a true first for the place, not merely the first
  // time this user saw it there.
  function renderPlaceFirsts(level) {
    const filterText = el('filterInput').value;
    const controls = state.listControls[level];
    const candidates = state.placeFirsts[level];
    let pending = 0, failed = 0;
    const confirmed = [];
    for (const e of candidates) {
      const s = placeFirstStatus(e);
      if (s === 'confirmed') confirmed.push(e);
      else if (s === 'pending') pending++;
      else if (s === 'error') failed++;
    }
    const tabBtn = document.querySelector(`.tab-btn[data-tab="${level}"]`);
    if (tabBtn) tabBtn.textContent = `${PLACE_FIRST_TAB_LABELS[level]} (${confirmed.length}${pending ? '+' : ''})`;
    if (deferUserTab(level)) return;

    const filtered = confirmed.filter((e) => matchesFilter(e.obs.taxon, filterText));
    const { pageItems, totalPages, totalCount } = paginateAndSort(filtered, controls, {
      dateFn: (e) => e.obs.observed_on,
      nameFn: (e) => taxonName(e.obs.taxon).toLowerCase(),
      placeFn: (e) => e.place.name.toLowerCase(),
    });
    const container = el(`tab-${level}`);
    const controlsHtml = listControlsHtml('user', level, PLACE_FIRST_SORT_OPTIONS, controls);
    const notes = [];
    const isWorld = level === 'world';
    const what = isWorld ? 'species' : `${level} sightings`;
    if (pending) notes.push(`${pending} more of this user's ${what} are still being checked against everyone's records — confirmed firsts appear here as they're verified.`);
    if (failed) notes.push(`${failed} could not be checked (API error); they'll be retried the next time you load this user.`);
    const noteHtml = notes.length ? `<div class="status-line">${escapeHtml(notes.join(' '))}</div>` : '';
    if (!totalCount) {
      const msg = pending
        ? `No confirmed ${isWorld ? 'world' : level} firsts yet — still checking.`
        : isWorld
          ? 'No world firsts: none of this user\'s sightings were the first iNaturalist record of that species anywhere.'
          : `No ${level} firsts: none of this user's sightings were the first record of that species in their ${level}.`;
      container.innerHTML = controlsHtml + noteHtml + `<div class="empty-msg">${escapeHtml(msg)}</div>`;
      return;
    }
    container.innerHTML = controlsHtml + noteHtml +
      `<div class="card-list">${pageItems.map((e) => obsCardHtml(e.obs, isWorld ? [] : [{ text: e.place.name }], verifyKey(e.obs.id, e.place.id, e.obs.taxon.id))).join('')}</div>` +
      paginationHtml('user', level, totalPages, totalCount, controls);
  }

  // Our own "notable" definition is threatened OR obscured, but iNaturalist's own search page
  // ANDs its filter params together, so there's no single threatened=true&geoprivacy=obscured
  // link that matches our criteria. Instead we hand it the exact deduped taxon id set we already
  // computed as an OR list, so the link returns precisely every observation of these species,
  // including the repeat sightings this tab collapses into one card.
  // The website needs `taxon_ids` for a list: the API accepts `taxon_id=A,B`, but the website's
  // Explore page renders a blank page when given a list in `taxon_id`.
  // Its server also caps the URL length (~8 KB), so very long lists are cut to the first 1,000.
  const MAX_LINK_TAXA = 1000;
  function inatTaxaUrl(scope, taxonIds) {
    const params = new URLSearchParams({ ...scope, taxon_ids: taxonIds.slice(0, MAX_LINK_TAXA).join(','), verifiable: 'any' });
    return `https://www.inaturalist.org/observations?${params.toString()}`;
  }
  function notableLinkLabel(filterText, speciesCount, extra) {
    const base = filterText ? 'View all matching notable finds on iNaturalist' : 'View all notable finds on iNaturalist';
    const capped = speciesCount > MAX_LINK_TAXA ? ` (first ${MAX_LINK_TAXA.toLocaleString()} of ${speciesCount.toLocaleString()} species — iNaturalist limits link length)` : '';
    return `${base}${extra || ''}${capped}`;
  }
  function notableSearchUrl(entries, username) {
    return inatTaxaUrl({ user_id: username }, [...new Set(entries.map((n) => n.obs.taxon.id))]);
  }

  function renderNotable() {
    if (deferUserTab('notable')) return;
    const filterText = el('filterInput').value;
    const controls = state.listControls.notable;
    const filtered = userNotableList().filter((n) => matchesFilter(n.obs.taxon, filterText));
    const { pageItems, totalPages, totalCount } = paginateAndSort(filtered, controls, {
      dateFn: (n) => n.obs.observed_on,
      nameFn: (n) => taxonName(n.obs.taxon).toLowerCase(),
      rarityFn: (n) => taxonRarity(n.obs.taxon),
      threatFn: (n) => taxonThreat(n.obs.taxon),
    });
    const container = el('tab-notable');
    const controlsHtml = notableControlsHtml('user') +
      listControlsHtml('user', 'notable', [...NAME_DATE_SORT_OPTIONS, ...NOTABLE_EXTRA_SORT_OPTIONS], controls) +
      enrichNoteHtml('user');
    if (!totalCount) {
      container.innerHTML = controlsHtml + '<div class="empty-msg">No notable finds match this view.</div>';
      return;
    }
    const linkLabel = notableLinkLabel(filterText, new Set(filtered.map((n) => n.obs.taxon.id)).size, ' (every sighting, not just one per species)');
    const linkHtml = filtered.length <= 300
      ? `<div class="notable-link-row"><a class="secondary" href="${escapeHtml(notableSearchUrl(filtered, state.currentUsername))}" target="_blank" rel="noopener">${linkLabel} ↗</a></div>`
      : '';
    container.innerHTML = controlsHtml + linkHtml +
      `<div class="card-list">${pageItems.map((n) => obsCardHtml(n.obs, n.reasons, undefined, evidenceHtml(n.obs.taxon, n.stateName))).join('')}</div>` +
      paginationHtml('user', 'notable', totalPages, totalCount, controls);
  }

  // ---------- usage beyond iNaturalist ----------
  //
  // Where a user's observations and photos travel after iNaturalist:
  //   GBIF       — research-grade, openly licensed observations are published to GBIF, the global
  //                biodiversity index researchers download from. GBIF files them under the
  //                observer's display name, and keeps the iNaturalist observation id as the
  //                catalog number, which lets us check the match against this user's own records.
  //   Wikimedia  — photos imported to Wikimedia Commons (they link back to the iNaturalist
  //                profile), and the Wikipedia / Wikidata / Wikispecies pages that use them.
  // GBIF tracks papers citing iNaturalist's dataset as a whole, but its API doesn't expose
  // citations per record, so per-observation research use can't be listed here.

  const INAT_GBIF_DATASET = '50c9509d-22c7-4a22-a47d-8c48425ef4a7';
  const GBIF_KINGDOMS = { 0: 'Unknown', 1: 'Animals', 2: 'Archaea', 3: 'Bacteria', 4: 'Chromists', 5: 'Fungi', 6: 'Plants', 7: 'Protozoa', 8: 'Viruses' };
  const USAGE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
  const usageState = { username: '', data: null, running: false, step: '', error: '' };

  async function commonsApi(params) {
    const qs = new URLSearchParams({ format: 'json', formatversion: '2', origin: '*', ...params });
    for (let attempt = 0; ; attempt++) {
      let res = null;
      try { res = await fetch(`https://commons.wikimedia.org/w/api.php?${qs}`); } catch { res = null; }
      if (res && res.ok) return res.json();
      if (attempt >= 2) throw new Error('Could not reach Wikimedia Commons');
      await sleep(1500 * (attempt + 1));
    }
  }

  async function fetchUsage(username, isCancelled) {
    const usage = { username, fetchedAt: Date.now() };
    const setStep = (t) => { usageState.step = t; renderUsage(); };

    setStep('Looking up the iNaturalist profile…');
    let profile = null;
    try { profile = ((await throttledFetch(`${API_BASE}/users/${encodeURIComponent(username)}`, isCancelled)).results || [])[0] || null; } catch (e) { if (isCancelled()) throw e; }
    const displayName = (profile && profile.name && profile.name.trim()) || (profile && profile.login) || username;
    usage.displayName = displayName;
    usage.userId = profile ? profile.id : null;

    // GBIF
    setStep('Counting this user\'s records in GBIF…');
    try {
      const base = `/occurrence/search?datasetKey=${INAT_GBIF_DATASET}&recordedBy=${encodeURIComponent(displayName)}`;
      const d = await gbifFetch(`${base}&limit=50&facet=kingdomKey&facet=year&facet=country&facetLimit=60`, isCancelled);
      const facet = (field) => { const f = (d.facets || []).find((x) => x.field === field); return f ? f.counts : []; };
      const mine = new Set((state.observations || []).map((o) => String(o.id)));
      const sample = (d.results || []);
      const matched = sample.filter((r) => mine.has(String(r.catalogNumber))).length;
      usage.gbif = {
        name: displayName,
        count: d.count || 0,
        kingdoms: facet('KINGDOM_KEY').map((c) => ({ label: GBIF_KINGDOMS[c.name] || c.name, n: c.count })),
        years: facet('YEAR').map((c) => ({ label: c.name, n: c.count })).sort((a, b) => Number(a.label) - Number(b.label)),
        countries: facet('COUNTRY').map((c) => ({ label: c.name, n: c.count })),
        sampleChecked: sample.length,
        sampleMatched: matched,
        researchGrade: (state.observations || []).filter((o) => o.quality_grade === 'research').length,
      };
    } catch (e) {
      if (isCancelled()) throw e;
      usage.gbif = { error: e.message };
    }

    // Wikimedia Commons
    setStep('Finding photos reused on Wikimedia Commons…');
    try {
      const targets = [`www.inaturalist.org/people/${username}`];
      if (usage.userId) targets.push(`www.inaturalist.org/people/${usage.userId}`);
      // exturlusage matches by prefix ("people/sam" also finds "people/samantha"), so keep exact ones.
      const profilePaths = new Set([`/people/${username}`, usage.userId ? `/people/${usage.userId}` : ''].filter(Boolean).map((x) => x.toLowerCase()));
      const isExact = (url) => profilePaths.has(String(url || '').toLowerCase().replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, ''));
      const files = new Set();
      for (const target of targets) {
        let cont = null;
        do {
          if (isCancelled()) throw new Error('Cancelled');
          const d = await commonsApi({ action: 'query', list: 'exturlusage', euquery: target, euprotocol: 'https', eunamespace: '6', eulimit: '500', ...(cont ? { eucontinue: cont } : {}) });
          for (const r of (d.query && d.query.exturlusage) || []) if (isExact(r.url)) files.add(r.title);
          cont = d.continue && d.continue.eucontinue;
        } while (cont && files.size < 5000);
      }
      const fileList = [...files];
      const pages = [];
      const wikis = new Map();
      for (let i = 0; i < fileList.length && i < 2000; i += 50) {
        if (isCancelled()) throw new Error('Cancelled');
        setStep(`Checking where ${fileList.length.toLocaleString()} Commons file${fileList.length === 1 ? '' : 's'} are used: ${Math.min(i + 50, fileList.length)} / ${fileList.length}…`);
        let cont = {};
        do {
          const d = await commonsApi({ action: 'query', prop: 'globalusage', titles: fileList.slice(i, i + 50).join('|'), gulimit: '500', ...cont });
          for (const pg of (d.query && d.query.pages) || []) {
            for (const g of pg.globalusage || []) {
              pages.push({ wiki: g.wiki, title: g.title, url: g.url, file: pg.title });
              wikis.set(g.wiki, (wikis.get(g.wiki) || 0) + 1);
            }
          }
          cont = d.continue && d.continue.gucontinue ? { gucontinue: d.continue.gucontinue } : null;
        } while (cont);
      }
      const uniquePages = new Map();
      for (const p of pages) if (!uniquePages.has(p.url)) uniquePages.set(p.url, p);
      usage.commons = {
        files: fileList.length,
        sampleFiles: fileList.slice(0, 12),
        filesUsed: new Set(pages.map((p) => p.file)).size,
        pageCount: uniquePages.size,
        wikis: [...wikis].map(([label, n]) => ({ label, n })).sort((a, b) => b.n - a.n),
        pages: [...uniquePages.values()].slice(0, 100),
      };
    } catch (e) {
      if (isCancelled()) throw e;
      usage.commons = { error: e.message };
    }
    return usage;
  }

  async function loadUsage(force) {
    const username = state.currentUsername;
    if (!username) return;
    const db = await dbPromise;
    if (usageState.username !== username) { Object.assign(usageState, { username, data: null, error: '', step: '' }); }
    if (!usageState.data) usageState.data = (await idbGet(db, 'usage', username.toLowerCase())) || null;
    const stale = !usageState.data || Date.now() - (usageState.data.fetchedAt || 0) > USAGE_MAX_AGE_MS;
    renderUsage();
    if ((!force && !stale) || usageState.running) return;
    const myGen = currentGeneration;
    const isCancelled = userGenCheck(myGen);
    usageState.running = true; usageState.error = '';
    renderUsage();
    try {
      const data = await fetchUsage(username.toLowerCase(), isCancelled);
      if (isCancelled()) return;
      usageState.data = data;
      await idbPut(db, 'usage', data);
    } catch (e) {
      if (!isCancelled()) usageState.error = e.message;
    } finally {
      if (!isCancelled()) { usageState.running = false; usageState.step = ''; renderUsage(); }
      else usageState.running = false;
    }
  }

  function usageBarsHtml(items, max = 12) {
    const top = items.slice(0, max);
    const peak = Math.max(1, ...top.map((x) => x.n));
    return `<div class="usage-bars">${top.map((x) => `<div class="usage-bar"><span>${x.href ? `<a href="${escapeHtml(x.href)}" target="_blank" rel="noopener" title="Open on iNaturalist">${escapeHtml(String(x.label))}</a>` : escapeHtml(String(x.label))}</span><span class="track"><span class="fill" style="width:${Math.max(2, Math.round((x.n / peak) * 100))}%"></span></span><span class="n">${x.n.toLocaleString()}</span></div>`).join('')}</div>`;
  }

  function renderUsage() {
    const box = el('tab-usage');
    if (!box) return;
    const u = usageState.data;
    const login = state.currentUsername;
    const refreshBtn = `<button class="secondary" data-usage-refresh ${usageState.running ? 'disabled' : ''}>${u ? 'Refresh usage' : 'Check usage'}</button>`;
    let html = `<div class="list-controls">${refreshBtn}${u && u.fetchedAt ? `<span class="status-line" style="margin:0">Checked ${new Date(u.fetchedAt).toLocaleString()}</span>` : ''}</div>`;
    if (usageState.running) html += `<div class="status-line">${escapeHtml(usageState.step || 'Working…')}</div>`;
    if (usageState.error) html += `<div class="status-line">Could not finish: ${escapeHtml(usageState.error)}</div>`;
    if (!u) {
      box.innerHTML = html + (usageState.running ? '' : '<div class="empty-msg">Open this tab to check where this user\'s observations and photos are used outside iNaturalist.</div>');
      return;
    }
    const g = u.gbif || {};
    const c = u.commons || {};
    const cards = [
      { num: g.error ? '—' : (g.count || 0).toLocaleString(), label: 'Records published to GBIF' },
      { num: c.error ? '—' : (c.files || 0).toLocaleString(), label: 'Photos on Wikimedia Commons' },
      { num: c.error ? '—' : (c.pageCount || 0).toLocaleString(), label: 'Wiki pages using those photos' },
      { num: c.error ? '—' : (c.wikis || []).length.toLocaleString(), label: 'Wikis / languages' },
    ];
    html += `<div class="stat-grid">${cards.map((s) => `<div class="stat-card"><div class="num">${s.num}</div><div class="label">${s.label}</div></div>`).join('')}</div>`;

    const gbifSearch = `https://www.gbif.org/occurrence/search?dataset_key=${INAT_GBIF_DATASET}&recorded_by=${encodeURIComponent(g.name || '')}`;
    html += `<div class="usage-section"><h3>GBIF — the global biodiversity data index</h3>`;
    if (g.error) html += `<div class="status-line">GBIF lookup failed: ${escapeHtml(g.error)}</div>`;
    else {
      html += `<p>${(g.count || 0).toLocaleString()} of this user's observations are published to <a href="https://www.gbif.org/" target="_blank" rel="noopener">GBIF</a> under the name “${escapeHtml(g.name || '')}”, where researchers, agencies and conservation groups download them for maps, range models and studies. Only research-grade observations with an open license are shared (${(g.researchGrade || 0).toLocaleString()} research-grade observations are cached here).</p>`;
      if (g.sampleChecked) {
        const shareMatched = g.sampleMatched / g.sampleChecked;
        html += shareMatched < 0.8
          ? `<div class="status-line">Only ${g.sampleMatched} of ${g.sampleChecked} sampled GBIF records belong to ${escapeHtml(login)}'s cached observations — the name “${escapeHtml(g.name || '')}” may be shared by other observers, or the cache may be out of date, so treat the count as approximate.</div>`
          : `<div class="status-line">Checked: ${g.sampleMatched} of ${g.sampleChecked} sampled GBIF records match ${escapeHtml(login)}'s own observations.</div>`;
      }
      if ((g.kingdoms || []).length) html += `<div><strong>By group</strong>${usageBarsHtml(g.kingdoms)}</div>`;
      if ((g.years || []).length) html += `<div><strong>By year observed</strong>${usageBarsHtml(g.years.slice(-15), 15)}</div>`;
      if ((g.countries || []).length > 1) html += `<div><strong>By country</strong>${usageBarsHtml(g.countries)}</div>`;
      html += `<p><a href="${escapeHtml(gbifSearch)}" target="_blank" rel="noopener">See these records on GBIF</a> · <a href="https://www.gbif.org/resource/search?contentType=literature&gbifDatasetKey=${INAT_GBIF_DATASET}" target="_blank" rel="noopener">Research papers citing iNaturalist data through GBIF</a></p>`;
      html += `<div class="status-line">GBIF counts papers that cite iNaturalist's data as a whole but doesn't publish which individual records each paper used, so per-observation citations can't be shown.</div>`;
    }
    html += `</div>`;

    html += `<div class="usage-section"><h3>Wikimedia Commons, Wikipedia and Wikidata</h3>`;
    if (c.error) html += `<div class="status-line">Wikimedia lookup failed: ${escapeHtml(c.error)}</div>`;
    else if (!c.files) html += `<p>No photos from this user were found on Wikimedia Commons. (Only openly licensed photos — CC0, CC BY, CC BY-SA — can be imported there.)</p>`;
    else {
      html += `<p>${c.files.toLocaleString()} photo${c.files === 1 ? '' : 's'} imported to Wikimedia Commons; ${(c.filesUsed || 0).toLocaleString()} of them appear on ${(c.pageCount || 0).toLocaleString()} page${c.pageCount === 1 ? '' : 's'} across Wikipedia, Wikidata, Wikispecies and other wikis.</p>`;
      if ((c.wikis || []).length) html += `<div><strong>Where they're used</strong>${usageBarsHtml(c.wikis)}</div>`;
      if ((c.pages || []).length) html += `<div><strong>Pages using these photos</strong><ul class="usage-list">${c.pages.slice(0, 40).map((p) => `<li><a href="${escapeHtml(p.url)}" target="_blank" rel="noopener">${escapeHtml(p.title)}</a> <span class="import-choice-state">${escapeHtml(p.wiki)}</span></li>`).join('')}</ul>${c.pages.length > 40 ? `<div class="status-line">…and ${(c.pageCount - 40).toLocaleString()} more.</div>` : ''}</div>`;
      html += `<p><a href="https://commons.wikimedia.org/wiki/Special:LinkSearch?target=${encodeURIComponent(`https://www.inaturalist.org/people/${login}`)}" target="_blank" rel="noopener">All Commons files from ${escapeHtml(login)}'s photos</a></p>`;
    }
    html += `</div>`;
    box.innerHTML = html;
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-usage-refresh]')) loadUsage(true);
    const tab = e.target.closest('.tab-btn[data-tab="usage"]');
    if (tab) loadUsage(false);
  });

  // Hidden tabs aren't built until they're opened: a big account's lists (and the repeated
  // re-renders while firsts are verified and species looked up) only cost time for the tab on screen.
  const deferredUserTabs = new Set();
  function deferUserTab(tab) {
    const panel = el(`tab-${tab}`);
    if (panel && !panel.classList.contains('active')) { deferredUserTabs.add(tab); return true; }
    deferredUserTabs.delete(tab);
    return false;
  }

  function renderAll() {
    userIndexCache = null;
    renderStats();
    renderOverview();
    renderLifeList();
    renderPlacesVisited();
    renderLifers();
    renderPlaceFirsts('country');
    renderPlaceFirsts('state');
    renderPlaceFirsts('county');
    renderPlaceFirsts('world');
    renderNotable();
    if (usageState.username !== state.currentUsername) Object.assign(usageState, { username: '', data: null, error: '', step: '', running: false });
    renderUsage();
    if (el('tab-usage').classList.contains('active')) loadUsage(false);
  }

  // ---------- place-mode rendering ----------

  const SPECIES_SORT_OPTIONS = [
    { value: 'count_desc', label: 'Observations (most first)' },
    { value: 'count_asc', label: 'Observations (fewest first)' },
    { value: 'name_asc', label: 'Name (A–Z)' },
    { value: 'name_desc', label: 'Name (Z–A)' },
  ];

  function recordVerdictBadge(key) {
    const r = placeState.recordResults[key];
    if (!r || r.status === 'pending') return { text: 'Checking…', cls: 'pending' };
    if (r.status === 'done') {
      if (!r.obsId) return { text: 'No verifiable records found', cls: 'not-first' };
      return { text: `First found by ${r.user || 'an unknown observer'} on ${r.date || 'an unknown date'}`, cls: 'confirmed' };
    }
    return { text: 'Lookup failed', cls: 'error' };
  }

  function speciesCardHtml(entry, badges, recordKeyAttr, extraHtml) {
    const t = entry.taxon;
    if (!t) return '';
    const img = photoUrl(t);
    const common = taxonName(t);
    const showSci = common !== t.name;
    const place = placeState.currentPlace;
    const allBadges = [...(badges || [])];
    if (recordKeyAttr) {
      const v = recordVerdictBadge(recordKeyAttr);
      allBadges.push({ text: v.text, cls: v.cls, verify: true });
    }
    const href = `https://www.inaturalist.org/observations?place_id=${place ? place.id : ''}&taxon_id=${t.id}&verifiable=any`;
    return `
      ${cardOpen(href, recordKeyAttr ? ` data-record-key="${recordKeyAttr}"` : '', extraHtml)}
        ${img ? `<img class="obs-thumb" src="${img}" alt="">` : `<div class="obs-thumb"></div>`}
        <div class="obs-info">
          <div class="obs-name">${escapeHtml(common)}${showSci ? ` <span class="obs-sci">${escapeHtml(t.name)}</span>` : ''}</div>
          <div class="obs-meta">${entry.count} observation${entry.count === 1 ? '' : 's'} in ${escapeHtml(place ? place.name : '')}</div>
          ${allBadges.length ? `<div class="badge-row">${allBadges.map((b) => `<span class="badge${b.cls ? ' ' + b.cls : ''}"${b.verify ? ' data-record-badge' : ''}>${escapeHtml(b.text)}</span>`).join('')}</div>` : ''}${extraHtml || ''}
        </div>
      ${cardClose(extraHtml)}`;
  }

  function placeStatsList() {
    return [
      { label: 'Total Observations', num: placeState.totalObservations },
      { label: 'Species Recorded', num: placeState.speciesList.length },
      { label: 'Notable Species', num: placeNotableList().length },
      ...(observersState.placeId === (placeState.currentPlace && placeState.currentPlace.id) && observersState.total
        ? [{ label: 'Observers', num: observersState.total }] : []),
    ];
  }

  function renderPlaceStats() {
    const stats = placeStatsList();
    el('placeStatGrid').innerHTML = stats.map((s) => `<div class="stat-card"><div class="num">${s.num}</div><div class="label">${s.label}</div></div>`).join('');
  }

  function renderPlaceSpecies() {
    const filterText = el('placeFilterInput').value;
    const controls = placeState.listControls.species;
    const filtered = placeState.speciesList.filter((e) => matchesFilter(e.taxon, filterText));
    const { pageItems, totalPages, totalCount } = paginateAndSort(filtered, controls, {
      nameFn: (e) => taxonName(e.taxon).toLowerCase(),
      countFn: (e) => e.count,
    });
    const container = el('tab-place-species');
    const controlsHtml = listControlsHtml('place', 'species', SPECIES_SORT_OPTIONS, controls);
    if (!totalCount) {
      container.innerHTML = controlsHtml + '<div class="empty-msg">No species found.</div>';
      return;
    }
    container.innerHTML = controlsHtml +
      `<div class="card-list">${pageItems.map((e) => speciesCardHtml(e)).join('')}</div>` +
      paginationHtml('place', 'species', totalPages, totalCount, controls);
  }

  function placeNotableSearchUrl(entries) {
    return inatTaxaUrl({ place_id: placeState.currentPlace.id }, [...new Set(entries.map((n) => n.taxonId))]);
  }

  function renderPlaceNotable() {
    const filterText = el('placeFilterInput').value;
    const controls = placeState.listControls.notable;
    const filtered = placeNotableList().filter((n) => matchesFilter(n.taxon, filterText));
    const { pageItems, totalPages, totalCount } = paginateAndSort(filtered, controls, {
      nameFn: (n) => taxonName(n.taxon).toLowerCase(),
      countFn: (n) => n.count,
      rarityFn: (n) => taxonRarity(n.taxon),
      threatFn: (n) => taxonThreat(n.taxon),
    });
    const container = el('tab-place-notable');
    const controlsHtml = notableControlsHtml('place') +
      listControlsHtml('place', 'notable', [...SPECIES_SORT_OPTIONS, ...NOTABLE_EXTRA_SORT_OPTIONS], controls) +
      enrichNoteHtml('place');
    if (!totalCount) {
      container.innerHTML = controlsHtml + '<div class="empty-msg">No notable species in this place match this view.</div>';
      return;
    }
    const linkLabel = notableLinkLabel(filterText, new Set(filtered.map((n) => n.taxonId)).size);
    const linkHtml = filtered.length <= 300
      ? `<div class="notable-link-row"><a class="secondary" href="${escapeHtml(placeNotableSearchUrl(filtered))}" target="_blank" rel="noopener">${linkLabel} ↗</a></div>`
      : '';
    container.innerHTML = controlsHtml + linkHtml +
      `<div class="card-list">${pageItems.map((n) => speciesCardHtml(n, n.reasons, undefined, evidenceHtml(n.taxon, n.stateName))).join('')}</div>` +
      paginationHtml('place', 'notable', totalPages, totalCount, controls);
  }

  function renderPlaceRecords() {
    const filterText = el('placeFilterInput').value;
    const controls = placeState.listControls.records;
    const filtered = placeState.speciesList.filter((e) => matchesFilter(e.taxon, filterText));
    const { pageItems, totalPages, totalCount } = paginateAndSort(filtered, controls, {
      nameFn: (e) => taxonName(e.taxon).toLowerCase(),
      countFn: (e) => e.count,
    });
    const container = el('tab-place-records');
    const controlsHtml = listControlsHtml('place', 'records', SPECIES_SORT_OPTIONS, controls);
    if (!totalCount) {
      container.innerHTML = controlsHtml + '<div class="empty-msg">No species found.</div>';
      return;
    }
    container.innerHTML = controlsHtml +
      `<div class="card-list">${pageItems.map((e) => speciesCardHtml(e, null, placeRecordKey(placeState.currentPlace.id, e.taxonId))).join('')}</div>` +
      paginationHtml('place', 'records', totalPages, totalCount, controls);
    verifyVisiblePlaceRecords(pageItems);
  }

  function renderPlaceAll() {
    renderPlaceStats();
    renderPlaceGroups();
    renderCompare();
    renderPlaceObservers();
    if (el('tab-place-observers').classList.contains('active')) loadObservers(false);
    renderPlaceSpecies();
    renderPlaceNotable();
    renderPlaceRecords();
  }

  function applyRecordVerdictToDOM(key) {
    const card = document.querySelector(`[data-record-key="${CSS.escape(key)}"]`);
    if (!card) return; // not currently visible — will be correct whenever it renders
    const badgeEl = card.querySelector('[data-record-badge]');
    if (!badgeEl) return;
    const v = recordVerdictBadge(key);
    badgeEl.textContent = v.text;
    badgeEl.className = `badge ${v.cls}`;
  }

  // Unlike user-mode place-firsts (a small, naturally-bounded list that gets fully verified in
  // the background right after load), a place's species list can run into the thousands — so
  // "who found it first" is instead resolved lazily, one page at a time, only for whichever
  // species the Species Records tab is currently showing. Results are still cached permanently,
  // so paging back to an already-seen page never re-hits the API.
  async function verifyVisiblePlaceRecords(pageItems) {
    const myGen = currentPlaceGeneration;
    const isCancelled = placeGenCheck(myGen);
    const db = await dbPromise;
    const placeId = placeState.currentPlace.id;
    const toFetch = [];
    for (const entry of pageItems) {
      const key = placeRecordKey(placeId, entry.taxonId);
      if (placeState.recordResults[key]) continue;
      placeState.recordResults[key] = { key, placeId, status: 'pending' };
      toFetch.push({ entry, key });
    }
    if (!toFetch.length) return;
    for (const { entry, key } of toFetch) {
      if (isCancelled()) return;
      let record;
      try {
        const url = `${API_V2}/observations?place_id=${placeId}&taxon_id=${entry.taxonId}&order_by=observed_on&order=asc&per_page=1&verifiable=true&${EARLIEST_FIELDS}`;
        const data = await throttledFetch(url, isCancelled);
        const earliest = data.results && data.results[0];
        record = earliest
          ? { key, placeId, name: entry.taxon && entry.taxon.name || null, status: 'done', obsId: earliest.id, user: earliest.user && earliest.user.login, date: earliest.observed_on, checkedAt: Date.now() }
          : { key, placeId, name: entry.taxon && entry.taxon.name || null, status: 'done', obsId: null, checkedAt: Date.now() };
      } catch (e) {
        if (isCancelled()) return;
        record = { key, placeId, name: entry.taxon && entry.taxon.name || null, status: 'error', checkedAt: Date.now() };
      }
      placeState.recordResults[key] = record;
      idbPut(db, 'place_records', record);
      applyRecordVerdictToDOM(key);
    }
  }

  // ---------- automatic background verification ----------

  function allPlaceFirstCandidates() {
    const combined = [];
    for (const level of FIRST_LEVELS) {
      for (const e of state.placeFirsts[level]) combined.push({ ...e, level });
    }
    return combined;
  }

  // Firsts tabs only list confirmed entries, so new verdicts change which cards exist; batch the
  // re-renders so a fast stream of verdicts doesn't rebuild the list on every single one.
  const firstsRerenderLevels = new Set();
  let firstsRerenderTimer = null;
  function scheduleFirstsRerender(level) {
    firstsRerenderLevels.add(level);
    if (firstsRerenderTimer) return;
    firstsRerenderTimer = setTimeout(() => {
      firstsRerenderTimer = null;
      const levels = [...firstsRerenderLevels];
      firstsRerenderLevels.clear();
      for (const lv of levels) renderPlaceFirsts(lv);
    }, 1000);
  }
  function rerenderFirstsTabs() {
    clearTimeout(firstsRerenderTimer);
    firstsRerenderTimer = null;
    firstsRerenderLevels.clear();
    for (const lv of FIRST_LEVELS) renderPlaceFirsts(lv);
  }

  // Notable lists depend on the worldwide species lookup, which streams in; batch re-renders.
  const notableRerenderTimers = {};
  function scheduleNotableRerender(mode) {
    if (notableRerenderTimers[mode]) return;
    notableRerenderTimers[mode] = setTimeout(() => {
      notableRerenderTimers[mode] = null;
      const box = el(mode === 'user' ? 'tab-notable' : 'tab-place-notable');
      const a = document.activeElement;
      if (box && a && box.contains(a) && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) { scheduleNotableRerender(mode); return; }
      if (mode === 'user') { renderNotable(); renderStats(); } else { renderPlaceNotable(); renderPlaceStats(); }
    }, 1000);
  }

  async function startAutoVerification(myGen) {
    const db = await dbPromise;
    const cachedVerifications = await idbGetAll(db, 'verifications');
    const verMap = new Map(cachedVerifications.map((v) => [v.key, v]));

    const candidates = allPlaceFirstCandidates();
    const queue = [];
    let confirmed = 0, done = 0;
    for (const c of candidates) {
      const key = verifyKey(c.obs.id, c.place.id, c.obs.taxon.id);
      const cached = verMap.get(key);
      if (cached && cached.status && cached.status !== 'pending' && cached.status !== 'error' && cached.status !== 'screened') {
        state.verifyResults[key] = cached;
        done++;
        if (cached.status === 'confirmed') confirmed++;
      } else {
        state.verifyResults[key] = { key, status: 'pending' };
        // 'screened' = already passed step 1 in an earlier session (or an imported backup),
        // so it goes straight to the exact check instead of being bulk-screened again.
        queue.push({ ...c, key, screened: !!(cached && cached.status === 'screened') });
      }
    }
    state.verifyProgress = { done, total: candidates.length, confirmed };
    renderStats();
    rerenderFirstsTabs(); // cached verdicts are known now, so confirmed firsts can show immediately

    if (myGen !== currentGeneration) return;

    if (!queue.length) {
      setVerifyStatusLine(candidates.length ? `All ${candidates.length} place-firsts already verified — ${confirmed} confirmed as true firsts.` : '');
      return;
    }

    const isCancelled = userGenCheck(myGen);
    const stale = () => myGen !== currentGeneration;

    // One place builds the progress line. Step 1 settles many sightings per request but leaves the
    // likely firsts for step 2, so it reports "screened" (settled + passed on) rather than only
    // settled, which would sit still whenever a whole batch passes. A 1-second tick keeps it
    // current through rate-limit pauses too.
    const prog = { step: 1, screened: 0, req: 0, reqTotal: 0, singleIdx: 0, singleTotal: 0, note: '' };
    const renderProgress = () => {
      if (stale()) return;
      const p = state.verifyProgress;
      let text = prog.step === 1
        ? `Verifying place records — step 1 of 2 (bulk screening): ${p.done + prog.screened}/${p.total} sightings screened, request ${Math.min(prog.req, prog.reqTotal)}/${prog.reqTotal}`
        : `Verifying place records — step 2 of 2 (exact checks): ${p.done}/${p.total} checked, ${Math.min(prog.singleIdx, prog.singleTotal)}/${prog.singleTotal} individual lookups`;
      text += ` · ${p.confirmed} confirmed so far`;
      const waitS = Math.ceil((rateLimitedUntil - Date.now()) / 1000);
      if (prog.note) text += ` · ${prog.note}`;
      else if (waitS > 0) text += ` · iNaturalist is rate-limiting, resuming in ${waitS}s`;
      setVerifyStatusLine(`${text}...`);
    };
    const ticker = setInterval(() => { if (stale()) clearInterval(ticker); else renderProgress(); }, 1000);

    const saveVerdict = (c, record) => {
      if (record.status === 'confirmed') state.verifyProgress.confirmed++;
      state.verifyResults[c.key] = record;
      idbPut(db, 'verifications', record);
      state.verifyProgress.done++;
      scheduleFirstsRerender(c.level);
      renderProgress();
      if (state.verifyProgress.done % 25 === 0) renderStats();
    };
    try {
      await runVerificationPasses();
    } finally {
      clearInterval(ticker);
    }
    if (stale()) return;
    renderStats();
    rerenderFirstsTabs();
    setVerifyStatusLine(`Done verifying ${state.verifyProgress.total} place-firsts — ${state.verifyProgress.confirmed} confirmed as true first records.`);

    async function runVerificationPasses() {
      const notFirst = (c, extra) => ({ key: c.key, status: 'not_first', level: c.level, checkedAt: Date.now(), ...extra });

      // Pass 1 (bulk): group candidates by level, place and date, and ask once per group which of
      // those species already had a verifiable record in that place BEFORE that date. Anything with
      // an earlier record is definitely not a first. Sightings are clustered by outing, so this
      // replaces dozens of per-species requests with one. (Casual-grade sightings can never be the
      // earliest verifiable record, so they're settled without a request.)
      // Sightings that pass screening are saved as 'screened' right away, so step-1 work survives
      // a stop, a closed tab, switching users, or an export/import made before step 2 finished.
      const survivors = [];
      const saveScreened = (list) => {
        if (!list.length) return;
        idbPutMany(db, 'verifications', list.map((c) => ({ key: c.key, status: 'screened', level: c.level, checkedAt: Date.now() })));
      };
      const groups = new Map();
      for (const c of queue) {
        if (c.screened) { survivors.push(c); prog.screened++; continue; }
        if (c.obs.quality_grade === 'casual') { saveVerdict(c, notFirst(c)); continue; }
        if (!c.obs.observed_on) { survivors.push(c); prog.screened++; continue; }
        const gk = `${c.level}|${c.place.id}|${c.obs.observed_on}`;
        if (!groups.has(gk)) groups.set(gk, []);
        groups.get(gk).push(c);
      }
      const batches = [];
      for (const items of groups.values()) {
        for (let i = 0; i < items.length; i += BULK_TAXA_PER_REQUEST) batches.push({ items: items.slice(i, i + BULK_TAXA_PER_REQUEST) });
      }
      prog.reqTotal = batches.length;
      renderProgress();

      // A request that fails (usually iNaturalist briefly rate-limiting us) is retried once at the
      // end of its pass, after a pause so the API has time to recover.
      let pausedForRetries = false;
      const pauseBeforeRetries = async (n) => {
        if (pausedForRetries) return;
        pausedForRetries = true;
        const until = Date.now() + 15000;
        const tick = () => { prog.note = `pausing ${Math.max(0, Math.ceil((until - Date.now()) / 1000))}s, then retrying ${n} request${n === 1 ? '' : 's'} iNaturalist didn't answer`; };
        tick();
        renderProgress();
        const t = setInterval(tick, 500);
        await sleep(15000);
        clearInterval(t);
        prog.note = '';
      };

      for (let i = 0; i < batches.length; i++) {
        const b = batches[i];
        if (stale()) return;
        if (b.retried) { await pauseBeforeRetries(batches.length - i); if (stale()) return; }
        prog.req = i + 1;
        renderProgress();
        try {
          const earlier = await countEarlierRecords(b.items, isCancelled);
          if (stale()) return;
          const passed = [];
          for (const c of b.items) {
            if (earlier.get(c.obs.taxon.id) > 0) saveVerdict(c, notFirst(c));
            else { survivors.push(c); passed.push(c); prog.screened++; }
          }
          saveScreened(passed);
        } catch (e) {
          if (stale()) return;
          if (!b.retried) { batches.push({ ...b, retried: true }); prog.reqTotal = batches.length; }
          else for (const c of b.items) saveVerdict(c, { key: c.key, status: 'error', level: c.level, checkedAt: Date.now() });
        }
        renderProgress();
      }
      renderStats();

      // Pass 2 (precise): the few left — usually real firsts, plus same-day ties with another
      // observer — get the exact "earliest record of this species here" lookup.
      pausedForRetries = false;
      prog.step = 2;
      prog.singleTotal = survivors.length;
      renderProgress();
      const singles = survivors;
      for (let i = 0; i < singles.length; i++) {
        const c = singles[i];
        if (stale()) return;
        if (c.retried) { await pauseBeforeRetries(singles.length - i); if (stale()) return; }
        let record;
        try {
          const url = `${API_V2}/observations?${c.level === 'world' ? '' : `place_id=${c.place.id}&`}taxon_id=${c.obs.taxon.id}&order_by=observed_on&order=asc&per_page=1&verifiable=true&${EARLIEST_FIELDS}`;
          const data = await throttledFetch(url, isCancelled);
          const earliest = data.results && data.results[0];
          record = earliest && earliest.id === c.obs.id
            ? { key: c.key, status: 'confirmed', level: c.level, checkedAt: Date.now() }
            : notFirst(c, {
              earliestObsId: earliest && earliest.id,
              earliestUser: earliest && earliest.user && earliest.user.login,
              earliestDate: earliest && earliest.observed_on,
            });
        } catch (e) {
          if (stale()) return;
          if (!c.retried) { singles.push({ ...c, retried: true }); continue; }
          record = { key: c.key, status: 'error', level: c.level, checkedAt: Date.now() };
        }
        prog.singleIdx++;
        saveVerdict(c, record);
      }
    }
  }

  const BULK_TAXA_PER_REQUEST = 200; // keeps the request URL comfortably short

  function dayBefore(isoDate) {
    const d = new Date(`${isoDate}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
  }

  // For candidates that share a level, place and date: how many verifiable observations of each
  // species exist in that place dated before that day. species_counts reports leaf taxa, so each
  // result is credited to every requested taxon in its ancestry (an earlier subspecies record is
  // an earlier record of the species). It can only under-count, never over-count, so "> 0" safely
  // means "not a first"; a 0 is double-checked precisely in pass 2.
  async function countEarlierRecords(items, isCancelled) {
    const c0 = items[0];
    const ids = [...new Set(items.map((c) => c.obs.taxon.id))];
    const wanted = new Set(ids);
    const counts = new Map();
    const placeParam = c0.level === 'world' ? '' : `place_id=${c0.place.id}&`;
    for (let page = 1; ; page++) {
      const url = `${API_BASE}/observations/species_counts?${placeParam}taxon_id=${ids.join(',')}&d2=${dayBefore(c0.obs.observed_on)}&verifiable=true&per_page=500&page=${page}`;
      const data = await throttledFetch(url, isCancelled);
      const results = data.results || [];
      for (const r of results) {
        const lineage = (r.taxon && r.taxon.ancestor_ids) || (r.taxon ? [r.taxon.id] : []);
        for (const id of lineage) if (wanted.has(id)) counts.set(id, (counts.get(id) || 0) + r.count);
      }
      if (results.length < 500 || page * 500 >= (data.total_results || 0)) break;
    }
    return counts;
  }

  // ---------- exportable reports ----------
  //
  // A report is a snapshot of what's currently loaded for a user or a place, saved either as a
  // standalone HTML page (opens in any browser, prints cleanly to PDF) or as a CSV spreadsheet.

  const REPORT_LEVEL_TITLES = { world: 'World firsts', country: 'Country firsts', state: 'State / province firsts', county: 'County / parish firsts' };
  const INAT = 'https://www.inaturalist.org';

  function slugify(text) {
    return String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'report';
  }

  function downloadFile(name, content, type) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  function csvCell(v) {
    const s = v == null ? '' : String(v);
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  const CSV_COLUMNS = ['section', 'common_name', 'scientific_name', 'taxon_id', 'date', 'place', 'observer', 'observations', 'details', 'url'];
  function toCsv(rows) {
    // Leading BOM so Excel opens accented species names correctly.
    return '﻿' + [CSV_COLUMNS.join(','), ...rows.map((r) => CSV_COLUMNS.map((c) => csvCell(r[c])).join(','))].join('\r\n') + '\r\n';
  }

  const byDateDesc = (a, b) => (b.date || '').localeCompare(a.date || '');
  const byName = (a, b) => (a.name || '').localeCompare(b.name || '');

  // One normalized row shape feeds both the HTML tables and the CSV.
  function speciesRow(section, taxon, extra) {
    const common = taxon.preferred_common_name || '';
    return {
      section,
      name: taxonName(taxon),
      common_name: common,
      scientific_name: taxon.name,
      taxon_id: taxon.id,
      photo: photoUrl(taxon),
      ...extra,
    };
  }

  function userReportData() {
    const sections = [];
    const username = state.currentUsername;
    for (const level of ['world', 'country', 'state', 'county']) {
      const rows = [];
      let pending = 0, failed = 0;
      for (const e of state.placeFirsts[level]) {
        const s = placeFirstStatus(e);
        if (s === 'pending') pending++;
        else if (s === 'error') failed++;
        if (s !== 'confirmed') continue;
        rows.push(speciesRow(REPORT_LEVEL_TITLES[level], e.obs.taxon, {
          date: e.obs.observed_on || '',
          place: level === 'world' ? (e.obs.place_guess || '') : e.place.name,
          observer: username,
          details: level === 'world' ? 'First iNaturalist record of this species anywhere' : `First record of this species in ${e.place.name}`,
          url: `${INAT}/observations/${e.obs.id}`,
        }));
      }
      rows.sort(byDateDesc);
      const notes = [];
      if (pending) notes.push(`${pending} sighting${pending === 1 ? ' was' : 's were'} still being checked when this report was made.`);
      if (failed) notes.push(`${failed} could not be checked.`);
      sections.push({ title: REPORT_LEVEL_TITLES[level], kind: 'obs', rows, notes, empty: 'None confirmed.' });
    }

    const notableRows = [];
    for (const c of state.notable) {
      const reasons = taxonNotableReasons(c.obs.taxon, c.obscured);
      if (!reasons.length) continue;
      notableRows.push(speciesRow('Notable finds', c.obs.taxon, {
        date: c.obs.observed_on || '',
        place: c.obs.place_guess || '',
        observer: username,
        details: reasons.map((r) => r.text).join('; '),
        url: `${INAT}/observations/${c.obs.id}`,
      }));
    }
    notableRows.sort(byDateDesc);
    const p = taxonEnrich.user;
    sections.push({
      title: 'Notable finds',
      kind: 'obs',
      rows: notableRows,
      notes: [`"Rare" means fewer than ${notableSettings.rareThreshold.toLocaleString()} observations worldwide on iNaturalist.`]
        .concat(p.running ? [`Worldwide species lookups were still running (${p.done}/${p.total}), so some rare or endangered species may be missing.`] : []),
      empty: 'No notable finds.',
    });

    const liferRow = (title) => (o) => speciesRow(title, o.taxon, {
      date: o.observed_on || '',
      place: o.place_guess || '',
      observer: username,
      details: 'First time this user observed the species',
      url: `${INAT}/observations/${o.id}`,
    });
    const recentRows = recentLifers().map(liferRow('New species, last 12 months')).sort(byDateDesc);
    sections.push({
      title: 'New species, last 12 months',
      kind: 'obs',
      rows: recentRows,
      notes: [`Species ${username} saw for the first time since ${oneYearAgoIso()}.`],
      empty: 'No new species in the last 12 months.',
    });
    const liferRows = state.lifers.map(liferRow('Life list')).sort(byDateDesc);
    sections.push({ title: 'Life list (first sighting of each species)', kind: 'obs', rows: liferRows, notes: [], empty: 'None.', collapsed: true, noPhotos: true });

    return {
      title: `iNaturalist highlights: ${username}`,
      subtitle: `Observer report for ${username}`,
      link: { href: `${INAT}/people/${encodeURIComponent(username)}`, text: `${username} on iNaturalist` },
      stats: userStatsList(),
      sections,
      fileBase: `inat-report-${slugify(username)}`,
    };
  }

  function placeReportData() {
    const place = placeState.currentPlace;
    const placeName = place.display_name || place.name;
    const sections = [];
    const speciesUrl = (taxonId) => `${INAT}/observations?place_id=${place.id}&taxon_id=${taxonId}&verifiable=any`;

    const notableRows = [];
    for (const e of placeState.speciesList) {
      const reasons = taxonNotableReasons(e.taxon, false);
      if (!reasons.length) continue;
      notableRows.push(speciesRow('Notable species', e.taxon, {
        place: placeName, observations: e.count, details: reasons.map((r) => r.text).join('; '), url: speciesUrl(e.taxonId),
      }));
    }
    notableRows.sort(byName);
    const p = taxonEnrich.place;
    sections.push({
      title: 'Notable species',
      kind: 'species',
      rows: notableRows,
      notes: [`"Rare" means fewer than ${notableSettings.rareThreshold.toLocaleString()} observations worldwide on iNaturalist.`]
        .concat(p.running ? [`Worldwide species lookups were still running (${p.done}/${p.total}), so some rare or endangered species may be missing.`] : []),
      empty: 'No notable species.',
    });

    const recordRows = [];
    for (const e of placeState.speciesList) {
      const r = placeState.recordResults[placeRecordKey(place.id, e.taxonId)];
      if (!r || r.status !== 'done' || !r.obsId) continue;
      recordRows.push(speciesRow('First found', e.taxon, {
        date: r.date || '', place: placeName, observer: r.user || '', observations: e.count,
        details: 'Earliest verifiable record in this place', url: `${INAT}/observations/${r.obsId}`,
      }));
    }
    recordRows.sort(byDateDesc);
    sections.push({
      title: 'Who found each species first',
      kind: 'record',
      rows: recordRows,
      notes: [`Covers the ${recordRows.length.toLocaleString()} of ${placeState.speciesList.length.toLocaleString()} species looked up so far (they're looked up as you page through the Species Records tab).`],
      empty: 'No species looked up yet.',
    });

    const allRows = placeState.speciesList.map((e) => speciesRow('Species list', e.taxon, {
      place: placeName, observations: e.count, url: speciesUrl(e.taxonId),
    })).sort((a, b) => (b.observations || 0) - (a.observations || 0));
    sections.push({ title: 'Full species list', kind: 'species', rows: allRows, notes: [], empty: 'None.', collapsed: true, noPhotos: true });

    return {
      title: `iNaturalist highlights: ${placeName}`,
      subtitle: `Place report for ${placeName}`,
      link: { href: `${INAT}/places/${place.id}`, text: `${place.name} on iNaturalist` },
      stats: placeStatsList(),
      sections,
      fileBase: `inat-report-${slugify(place.name)}`,
    };
  }

  function reportTableHtml(section, forPdf) {
    const showPhoto = !section.noPhotos;
    const cols = section.kind === 'obs'
      ? [['Species'], ['Date'], ['Place'], ['Details']]
      : section.kind === 'record'
        ? [['Species'], ['First found by'], ['Date'], ['Obs. here', 'num']]
        : section.title === 'Full species list' ? [['Species'], ['Obs. here', 'num']] : [['Species'], ['Obs. here', 'num'], ['Why notable']];
    const speciesCell = (r) => `
      <td class="sp">${showPhoto ? (r.photo ? `<img src="${escapeHtml(r.photo)}" alt=""${forPdf ? '' : ' loading="lazy"'}>` : '<span class="ph"></span>') : ''}
        <span><a href="${escapeHtml(r.url)}">${escapeHtml(r.name)}</a>${r.common_name ? `<br><i>${escapeHtml(r.scientific_name)}</i>` : ''}</span></td>`;
    const cells = (r) => {
      if (section.kind === 'obs') return `${speciesCell(r)}<td class="nowrap">${escapeHtml(r.date || '—')}</td><td>${escapeHtml(r.place || '')}</td><td>${escapeHtml(r.details || '')}</td>`;
      if (section.kind === 'record') return `${speciesCell(r)}<td>${escapeHtml(r.observer || '')}</td><td class="nowrap">${escapeHtml(r.date || '—')}</td><td class="num">${(r.observations || 0).toLocaleString()}</td>`;
      if (cols.length === 2) return `${speciesCell(r)}<td class="num">${(r.observations || 0).toLocaleString()}</td>`;
      return `${speciesCell(r)}<td class="num">${(r.observations || 0).toLocaleString()}</td><td>${escapeHtml(r.details || '')}</td>`;
    };
    const table = section.rows.length
      ? `<div class="table-wrap"><table>
          <thead><tr>${cols.map(([c, cls]) => `<th${cls ? ` class="${cls}"` : ''}>${c}</th>`).join('')}</tr></thead>
          <tbody>${section.rows.map((r) => `<tr>${cells(r)}</tr>`).join('')}</tbody>
        </table></div>`
      : `<p class="empty">${escapeHtml(section.empty)}</p>`;
    const notes = section.notes.length ? `<p class="note">${escapeHtml(section.notes.join(' '))}</p>` : '';
    const heading = `${escapeHtml(section.title)} <span class="count">${section.rows.length.toLocaleString()}</span>`;
    return section.collapsed
      ? `<section${section.noPhotos ? ' class="compact"' : ''}><details${forPdf ? ' open' : ''}><summary><h2>${heading}</h2></summary>${notes}${table}</details></section>`
      : `<section><h2>${heading}</h2>${notes}${table}</section>`;
  }

  // forPdf: a print-ready copy (photos load straight away, every section expanded, title used as
  // the suggested PDF file name).
  function reportHtml(data, forPdf = false, pdfTitle = '') {
    const generated = new Date();
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(forPdf && pdfTitle ? pdfTitle : data.title)}</title>
<style>
  :root { --bg:#ffffff; --text:#1d2418; --muted:#5f6b58; --border:#dfe5d8; --accent:#2e7d4f; --soft:#f3f6ef; }
  @media (prefers-color-scheme: dark) { :root { --bg:#14170f; --text:#e8ede2; --muted:#9aa693; --border:#2c3327; --accent:#4fd18a; --soft:#1c2117; } }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--text); font:15px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  main { max-width: 1000px; margin: 0 auto; padding: 28px 16px 48px; }
  h1 { margin: 0 0 4px; font-size: 1.6rem; }
  .meta { color: var(--muted); font-size: .9rem; margin: 0 0 20px; }
  a { color: var(--accent); }
  .stats { display:grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap:10px; margin-bottom: 24px; }
  .stat { border:1px solid var(--border); border-radius:10px; padding:10px 12px; background:var(--soft); }
  .stat .n { font-size:1.4rem; font-weight:700; }
  .stat .l { font-size:.75rem; color:var(--muted); text-transform:uppercase; letter-spacing:.03em; }
  section { margin: 26px 0; }
  h2 { font-size: 1.15rem; margin: 0 0 8px; display:inline; }
  section > h2 { display:block; }
  summary { cursor:pointer; margin-bottom: 8px; }
  .count { color: var(--muted); font-weight: 400; font-size: .95rem; }
  .note, .empty { color: var(--muted); font-size: .88rem; margin: 4px 0 10px; }
  .table-wrap { overflow-x:auto; }
  table { width:100%; border-collapse: collapse; font-size: .88rem; }
  th, td { text-align:left; padding: 7px 8px; border-bottom: 1px solid var(--border); vertical-align: top; }
  th { font-size:.75rem; text-transform:uppercase; letter-spacing:.03em; color:var(--muted); }
  td.num, th.num { text-align:right; }
  td.nowrap { white-space: nowrap; }
  td.sp { display:flex; gap:10px; align-items:flex-start; min-width: 200px; }
  td.sp img, td.sp .ph { width:40px; height:40px; border-radius:6px; object-fit:cover; flex:none; background:var(--soft); }
  td.sp i { color: var(--muted); }
  footer { color: var(--muted); font-size: .8rem; margin-top: 32px; }
  @page { margin: 14mm 12mm; }
  @media print {
    :root { --bg:#fff; --text:#000; --muted:#555; --border:#ccc; --accent:#1a5c36; --soft:#f4f4f4; }
    body { font-size: 11pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    main { max-width:none; padding: 0; }
    details > summary { list-style: none; }
    details > summary::-webkit-details-marker { display: none; }
    .table-wrap { overflow: visible; }
    thead { display: table-header-group; } /* repeat column headings on every page */
    tr { break-inside: avoid; }
    h2 { break-after: avoid; }
    .stats { grid-template-columns: repeat(4, 1fr); break-inside: avoid; }
    section.compact table { font-size: 8.5pt; }
    section.compact th, section.compact td { padding: 3px 6px; }
    a { text-decoration: none; }
  }
</style>
</head>
<body>
<main>
  <h1>${escapeHtml(data.subtitle)}</h1>
  <p class="meta">Generated ${escapeHtml(generated.toLocaleString())} · <a href="${escapeHtml(data.link.href)}">${escapeHtml(data.link.text)}</a></p>
  <div class="stats">${data.stats.map((s) => `<div class="stat"><div class="n">${Number(s.num || 0).toLocaleString()}</div><div class="l">${escapeHtml(s.label)}</div></div>`).join('')}</div>
  ${data.sections.map((sec) => reportTableHtml(sec, forPdf)).join('\n')}
  <footer>Made with iNaturalist Highlights from public iNaturalist data. "Firsts" are checked against every observer's verifiable records.</footer>
</main>
<script>
  // Expand collapsed sections when printing so the whole report reaches the PDF.
  window.addEventListener('beforeprint', () => document.querySelectorAll('details').forEach((d) => { d.dataset.wasOpen = d.open; d.open = true; }));
  window.addEventListener('afterprint', () => document.querySelectorAll('details').forEach((d) => { d.open = d.dataset.wasOpen === 'true'; }));
<\/script>
</body>
</html>
`;
  }

  function reportCsv(data) {
    const rows = [];
    for (const s of data.sections) for (const r of s.rows) rows.push({ ...r, section: s.title });
    return toCsv(rows);
  }

  // PDF goes through the browser's own "Save as PDF" print destination: it keeps photos, links and
  // any script (Japanese, Cyrillic, accents) exactly as the HTML report shows them, without
  // bundling a PDF library and fonts. The report is laid out in a hidden frame, its photos are
  // given a few seconds to load, then the print dialog opens with the file name pre-filled.
  let pdfFrame = null;
  async function saveReportAsPdf(data, fileName) {
    if (pdfFrame) pdfFrame.remove();
    const frame = document.createElement('iframe');
    pdfFrame = frame;
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none;';
    document.body.appendChild(frame);
    const doc = frame.contentDocument;
    doc.open();
    doc.write(reportHtml(data, true, fileName));
    doc.close();
    const pending = [...doc.images].filter((img) => !img.complete)
      .map((img) => new Promise((resolve) => { img.addEventListener('load', resolve); img.addEventListener('error', resolve); }));
    await Promise.race([Promise.all(pending), sleep(10000)]);
    if (pdfFrame !== frame) return; // a newer export replaced this one
    // Chrome and Edge name the PDF after the top page's title when printing a frame.
    const pageTitle = document.title;
    document.title = fileName;
    const cleanUp = () => { document.title = pageTitle; };
    frame.contentWindow.addEventListener('afterprint', cleanUp, { once: true });
    frame.contentWindow.focus();
    frame.contentWindow.print();
    setTimeout(cleanUp, 1000); // print() returns once the dialog closes in Chrome/Edge; afterprint covers the rest
  }

  async function exportReport(mode, format) {
    const data = mode === 'user' ? userReportData() : placeReportData();
    const day = new Date().toISOString().slice(0, 10);
    if (format === 'csv') downloadFile(`${data.fileBase}-${day}.csv`, reportCsv(data), 'text/csv;charset=utf-8');
    else if (format === 'pdf') await saveReportAsPdf(data, `${data.fileBase}-${day}`);
    else downloadFile(`${data.fileBase}-${day}.html`, reportHtml(data), 'text/html;charset=utf-8');
    return data;
  }

  // ---------- event wiring ----------

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      el('results').querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      el(`tab-${btn.dataset.tab}`).classList.add('active');
      if (deferredUserTabs.has(btn.dataset.tab)) rerenderTab(btn.dataset.tab);
      el('userFilterRow').style.display = ['overview', 'usage'].includes(btn.dataset.tab) ? 'none' : '';
      el('filterInput').placeholder = btn.dataset.tab === 'places' ? 'Filter by place or species name...' : 'Filter by species name...';
    });
  });

  function rerenderTab(tab) {
    if (tab === 'overview') renderOverview();
    else if (tab === 'places') renderPlacesVisited();
    else if (tab === 'lifelist') renderLifeList();
    else if (tab === 'lifers') renderLifers();
    else if (tab === 'notable') renderNotable();
    else if (tab === 'usage') renderUsage();
    else renderPlaceFirsts(tab);
  }

  el('filterInput').addEventListener('input', () => {
    for (const tab of Object.keys(state.listControls)) state.listControls[tab].page = 1;
    renderLifeList();
    renderPlacesVisited();
    renderLifers();
    renderPlaceFirsts('country');
    renderPlaceFirsts('state');
    renderPlaceFirsts('county');
    renderPlaceFirsts('world');
    renderNotable();
  });

  document.addEventListener('change', (e) => {
    const sortSel = e.target.closest('[data-user-sort-tab]');
    if (sortSel) {
      const tab = sortSel.dataset.userSortTab;
      state.listControls[tab].sort = sortSel.value;
      state.listControls[tab].page = 1;
      rerenderTab(tab);
      return;
    }
    const pageSizeSel = e.target.closest('[data-user-pagesize-tab]');
    if (pageSizeSel) {
      const tab = pageSizeSel.dataset.userPagesizeTab;
      state.listControls[tab].pageSize = parseInt(pageSizeSel.value, 10);
      state.listControls[tab].page = 1;
      rerenderTab(tab);
    }
  });

  document.addEventListener('click', (e) => {
    const pageBtn = e.target.closest('[data-user-page-tab]');
    if (!pageBtn) return;
    const tab = pageBtn.dataset.userPageTab;
    const controls = state.listControls[tab];
    controls.page += pageBtn.dataset.pageDir === 'prev' ? -1 : 1;
    rerenderTab(tab);
  });


  // Notable view settings are shared by both modes' Notable tabs.
  document.addEventListener('change', (e) => {
    const catSel = e.target.closest('[data-notable-category]');
    const thresholdInput = e.target.closest('[data-notable-threshold]');
    const gbifBox = e.target.closest('[data-notable-gbif]');
    const keyInput = e.target.closest('[data-ebird-key]');
    if (keyInput) {
      ebirdKey = keyInput.value.trim();
      try { if (ebirdKey) localStorage.setItem('inat_ebird_key', ebirdKey); else localStorage.removeItem('inat_ebird_key'); } catch {}
      ebirdMissing.clear(); ebirdLists.clear(); ebirdState.error = '';
      refreshEbirdForLoaded();
      renderNotable(); if (placeState.currentPlace) renderPlaceNotable();
      return;
    }
    if (!catSel && !thresholdInput && !gbifBox) return;
    if (gbifBox) notableSettings.useGbif = gbifBox.checked;
    if (catSel) notableSettings.category = catSel.value;
    if (thresholdInput) {
      const v = Math.floor(Number(thresholdInput.value));
      if (v > 0) notableSettings.rareThreshold = v;
    }
    saveNotableSettings();
    if (thresholdInput || gbifBox) refreshGbifForLoaded();
    state.listControls.notable.page = 1;
    placeState.listControls.notable.page = 1;
    renderNotable(); renderStats();
    if (placeState.currentPlace) { renderPlaceNotable(); renderPlaceStats(); }
  });

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-report]');
    if (!btn) return;
    const mode = btn.dataset.report;
    const setLine = mode === 'user' ? setStatus : setPlaceStatus;
    const format = btn.dataset.format;
    try {
      if (format === 'pdf') setLine('Preparing the PDF (loading species photos)...');
      btn.disabled = true;
      const data = await exportReport(mode, format);
      const total = data.sections.reduce((n, s) => n + s.rows.length, 0);
      if (format === 'pdf') {
        setLine(`Opened the print dialog for the PDF (${total.toLocaleString()} rows). Choose "Save as PDF" as the destination if it isn't already selected.`);
        return;
      }
      setLine(`Saved ${format === 'csv' ? 'spreadsheet' : 'report'} for ${mode === 'user' ? state.currentUsername : (placeState.currentPlace.display_name || placeState.currentPlace.name)} (${total.toLocaleString()} rows).`);
    } catch (err) {
      setLine(`Could not create the report: ${err.message}`);
    } finally {
      btn.disabled = false;
    }
  });

  // ---------- place-mode event wiring ----------

  document.querySelectorAll('.place-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.place-tab-btn').forEach((b) => b.classList.remove('active'));
      el('placeSearchPanel').querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      el(`tab-place-${btn.dataset.placeTab}`).classList.add('active');
      el('placeFilterInput').placeholder = btn.dataset.placeTab === 'observers' ? 'Filter by observer name...' : 'Filter by species name...';
      if (btn.dataset.placeTab === 'observers') loadObservers(false);
    });
  });

  function rerenderPlaceTab(tab) {
    if (tab === 'species') renderPlaceSpecies();
    else if (tab === 'notable') renderPlaceNotable();
    else if (tab === 'compare') renderCompare();
    else renderPlaceRecords();
  }

  el('placeFilterInput').addEventListener('input', () => {
    for (const tab of Object.keys(placeState.listControls)) placeState.listControls[tab].page = 1;
    renderPlaceSpecies();
    renderPlaceNotable();
    renderPlaceRecords();
    renderCompare();
    renderPlaceObservers();
  });

  document.addEventListener('change', (e) => {
    const sortSel = e.target.closest('[data-place-sort-tab]');
    if (sortSel) {
      const tab = sortSel.dataset.placeSortTab;
      placeState.listControls[tab].sort = sortSel.value;
      placeState.listControls[tab].page = 1;
      rerenderPlaceTab(tab);
      return;
    }
    const pageSizeSel = e.target.closest('[data-place-pagesize-tab]');
    if (pageSizeSel) {
      const tab = pageSizeSel.dataset.placePagesizeTab;
      placeState.listControls[tab].pageSize = parseInt(pageSizeSel.value, 10);
      placeState.listControls[tab].page = 1;
      rerenderPlaceTab(tab);
    }
  });

  document.addEventListener('click', (e) => {
    const pageBtn = e.target.closest('[data-place-page-tab]');
    if (!pageBtn) return;
    const tab = pageBtn.dataset.placePageTab;
    const controls = placeState.listControls[tab];
    controls.page += pageBtn.dataset.pageDir === 'prev' ? -1 : 1;
    rerenderPlaceTab(tab);
  });

  // Autocomplete: debounced so typing doesn't fire a request per keystroke. pendingPlace is the
  // resolved { id, ... } object behind the current text — cleared whenever the text changes so a
  // stale id can never be submitted, and re-armed only when the user actually picks a suggestion.
  let pendingPlace = null;
  function updatePlaceActionButtons() {
    const enabled = !!pendingPlace;
    el('placeLoadBtn').disabled = !enabled;
    el('placeRefreshBtn').disabled = !enabled;
    el('placeFullResyncBtn').disabled = !enabled;
  }

  // ---------- Autocomplete (usernames and places) ----------
  // One dropdown for both search boxes. Users and places already saved on this device show
  // straight away with no request; iNaturalist's own suggestions follow once typing pauses.
  // Arrow keys move through the list, Enter picks, Escape closes.
  function createAutocomplete({ input, list, savedItems, textOf, fetchRemote, keyOf, itemHtml, onPick, onEdit }) {
    let entries = []; // { item, saved }
    let active = -1;
    let token = 0;
    let timer = null;

    const render = () => {
      input.setAttribute('aria-expanded', entries.length ? 'true' : 'false');
      if (!entries.length) { list.style.display = 'none'; list.innerHTML = ''; return; }
      let html = '';
      let group = null;
      entries.forEach((en, i) => {
        if (en.saved !== group) {
          group = en.saved;
          html += `<div class="autocomplete-heading">${en.saved ? 'Saved on this device' : 'On iNaturalist'}</div>`;
        }
        html += `<div class="autocomplete-item${i === active ? ' active' : ''}" role="option" aria-selected="${i === active}" data-ac-index="${i}">${itemHtml(en.item, en.saved)}</div>`;
      });
      list.innerHTML = html;
      list.style.display = '';
      const act = list.querySelector('.autocomplete-item.active');
      if (act) act.scrollIntoView({ block: 'nearest' });
    };

    const close = () => { token++; clearTimeout(timer); entries = []; active = -1; render(); };

    const update = async (withRemote) => {
      const q = input.value.trim();
      const lq = q.toLowerCase();
      const myToken = ++token;
      clearTimeout(timer);
      let saved = [];
      try { saved = await savedItems(); } catch {}
      if (myToken !== token) return;
      saved = saved.filter((it) => !lq || textOf(it).toLowerCase().includes(lq)).slice(0, lq ? 5 : 8);
      const savedEntries = saved.map((item) => ({ item, saved: true }));
      // Keep iNaturalist results that still match while new ones load, so the list doesn't flicker.
      const keptRemote = entries.filter((en) => !en.saved && lq && textOf(en.item).toLowerCase().includes(lq));
      const savedKeys = new Set(saved.map(keyOf));
      entries = [...savedEntries, ...keptRemote.filter((en) => !savedKeys.has(keyOf(en.item)))];
      if (active >= entries.length) active = -1;
      render();
      if (!withRemote || q.length < 2) return;
      timer = setTimeout(async () => {
        try {
          const remote = await fetchRemote(q);
          if (myToken !== token) return;
          entries = [...savedEntries, ...remote.filter((r) => !savedKeys.has(keyOf(r))).map((item) => ({ item, saved: false }))];
          if (active >= entries.length) active = -1;
          render();
        } catch { /* offline or rate-limited: saved suggestions are still shown */ }
      }, 250);
    };

    const pick = (i) => {
      const en = entries[i];
      if (!en) return;
      close();
      onPick(en.item);
    };

    input.addEventListener('input', () => { if (onEdit) onEdit(); active = -1; update(true); });
    input.addEventListener('focus', () => { if (!entries.length) update(false); });
    input.addEventListener('blur', () => close());
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!entries.length) { update(true); return; }
        const n = entries.length;
        active = e.key === 'ArrowDown' ? (active + 1) % n : (active <= 0 ? n - 1 : active - 1);
        render();
      } else if (e.key === 'Enter' && active >= 0 && entries[active]) {
        e.preventDefault(); // tells the box's own Enter handler the dropdown dealt with it
        pick(active);
      } else if (e.key === 'Escape' && entries.length) {
        e.preventDefault();
        close();
      }
    });
    // mousedown (not click) with preventDefault keeps focus in the box, so blur doesn't close the
    // list before the pick registers, and scrolling the list with its scrollbar works.
    list.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const item = e.target.closest('.autocomplete-item');
      if (item) pick(parseInt(item.dataset.acIndex, 10));
    });

    return { close, items: () => entries.map((en) => en.item) };
  }

  // lastSyncAt is an ISO date string, so newest-first is a reverse string comparison.
  const byRecentSync = (a, b) => String(b.lastSyncAt || '').localeCompare(String(a.lastSyncAt || ''));

  async function savedUsers() {
    const db = await dbPromise;
    if (!db) return [];
    const metas = await idbGetAll(db, 'user_meta');
    return metas
      .sort(byRecentSync)
      .map((m) => ({ login: m.username, name: '', icon: '', count: m.count || 0 }));
  }

  async function savedPlaces() {
    const db = await dbPromise;
    if (!db) return [];
    const metas = await idbGetAll(db, 'place_search_meta');
    return metas
      .sort(byRecentSync)
      .map((m) => ({ id: m.placeId, name: m.placeName, display_name: m.displayName || m.placeName, admin_level: m.adminLevel, savedCount: m.count || 0 }));
  }

  const PLACE_LEVEL_NAMES = { 0: 'Country', 10: 'State / province', 20: 'County / parish', 30: 'Town', 100: 'Park' };
  const plural = (n, word) => `${n.toLocaleString()} ${word}${n === 1 ? '' : 's'}`;

  const userAc = createAutocomplete({
    input: el('username'),
    list: el('userSuggestions'),
    savedItems: savedUsers,
    textOf: (u) => `${u.login} ${u.name}`,
    keyOf: (u) => u.login.toLowerCase(),
    fetchRemote: autocompleteUsers,
    itemHtml: (u, saved) => {
      const icon = u.icon
        ? `<img class="ac-icon" src="${escapeHtml(u.icon)}" alt="" loading="lazy">`
        : '<span class="ac-icon"></span>';
      const sub = saved
        ? `${plural(u.count, 'observation')} saved`
        : [u.name, plural(u.count, 'observation')].filter(Boolean).join(' · ');
      return `${icon}<div class="ac-text"><div class="ac-main"><strong>${escapeHtml(u.login)}</strong></div><div class="ac-sub">${escapeHtml(sub)}</div></div>`;
    },
    onPick: (u) => { el('username').value = u.login; el('loadBtn').click(); },
  });

  function selectPlace(p) {
    pendingPlace = { id: p.id, name: p.name, display_name: p.display_name, admin_level: p.admin_level };
    el('placeQuery').value = p.display_name || p.name;
    updatePlaceActionButtons();
    try { localStorage.setItem('inat_last_place', JSON.stringify(pendingPlace)); } catch {}
  }

  const placeAc = createAutocomplete({
    input: el('placeQuery'),
    list: el('placeSuggestions'),
    savedItems: savedPlaces,
    textOf: (p) => p.display_name || p.name,
    keyOf: (p) => String(p.id),
    fetchRemote: autocompletePlaces,
    itemHtml: (p, saved) => {
      const level = PLACE_LEVEL_NAMES[p.admin_level];
      const sub = saved ? `${p.savedCount.toLocaleString()} species saved` : level || '';
      return `<div class="ac-text"><div class="ac-main">${escapeHtml(p.display_name || p.name)}</div>${sub ? `<div class="ac-sub">${escapeHtml(sub)}</div>` : ''}</div>`;
    },
    onPick: (p) => { selectPlace(p); el('placeLoadBtn').click(); },
    onEdit: () => { pendingPlace = null; updatePlaceActionButtons(); },
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.dataset.mode;
      el('userSearchPanel').style.display = mode === 'user' ? '' : 'none';
      el('placeSearchPanel').style.display = mode === 'place' ? '' : 'none';
      el('results').style.display = mode === 'user' && state.currentUsername ? '' : 'none';
      el('placeResults').style.display = mode === 'place' && placeState.currentPlace ? '' : 'none';
    });
  });

  for (const id of ['compareA', 'compareB']) {
    createAutocomplete({
      input: el(id),
      list: el(id + 'Suggestions'),
      savedItems: savedUsers,
      textOf: (u) => `${u.login} ${u.name}`,
      keyOf: (u) => u.login.toLowerCase(),
      fetchRemote: autocompleteUsers,
      itemHtml: (u, saved) => {
        const icon = u.icon ? `<img class="ac-icon" src="${escapeHtml(u.icon)}" alt="" loading="lazy">` : '<span class="ac-icon"></span>';
        const sub = saved ? `${plural(u.count, 'observation')} saved` : [u.name, plural(u.count, 'observation')].filter(Boolean).join(' · ');
        return `${icon}<div class="ac-text"><div class="ac-main"><strong>${escapeHtml(u.login)}</strong></div><div class="ac-sub">${escapeHtml(sub)}</div></div>`;
      },
      onPick: (u) => { el(id).value = u.login; },
    });
  }

  // Scrollable tab strips: fade whichever edge has more tabs hidden past it, and keep the active tab in view.
  function updateTabFades(strip) {
    const max = strip.scrollWidth - strip.clientWidth;
    strip.classList.toggle('more-left', strip.scrollLeft > 2);
    strip.classList.toggle('more-right', max > 2 && strip.scrollLeft < max - 2);
  }
  function revealActiveTabs() {
    document.querySelectorAll('.tabs').forEach((strip) => {
      const act = strip.querySelector('.active');
      if (act && strip.clientWidth) strip.scrollLeft = Math.max(0, act.offsetLeft - strip.offsetLeft - (strip.clientWidth - act.offsetWidth) / 2);
      updateTabFades(strip);
    });
  }
  document.querySelectorAll('.tabs').forEach((strip) => strip.addEventListener('scroll', () => updateTabFades(strip), { passive: true }));
  window.addEventListener('resize', () => requestAnimationFrame(revealActiveTabs));
  document.addEventListener('click', (e) => { if (e.target.closest('.tab-btn, .mode-btn, .place-tab-btn')) requestAnimationFrame(revealActiveTabs); });
  { const mo = new MutationObserver(() => requestAnimationFrame(revealActiveTabs)); ['results', 'placeResults', 'userSearchPanel', 'placeSearchPanel'].forEach((id) => mo.observe(el(id), { attributes: true, attributeFilter: ['style'] })); }

  // ---------- Overview (user), species groups, Top Observers and Compare (place) ----------

  const ICONIC_LABELS = {
    Aves: 'Birds', Plantae: 'Plants', Insecta: 'Insects', Fungi: 'Fungi', Reptilia: 'Reptiles', Amphibia: 'Amphibians',
    Mammalia: 'Mammals', Actinopterygii: 'Ray-finned fishes', Mollusca: 'Mollusks', Arachnida: 'Arachnids',
    Animalia: 'Other animals', Chromista: 'Kelp, diatoms & allies', Protozoa: 'Protozoans',
  };
  function iconicOf(taxon) {
    if (!taxon) return null;
    if (taxon.iconic_taxon_name) return taxon.iconic_taxon_name;
    const info = taxonInfo.get(taxon.id);
    return (info && info.iconic) || null;
  }
  function groupLabel(iconic) { return iconic ? (ICONIC_LABELS[iconic] || iconic) : 'Other / not yet known'; }
  function groupCounts(taxa) {
    const m = new Map();
    for (const t of taxa) { const g = groupLabel(iconicOf(t)); m.set(g, (m.get(g) || 0) + 1); }
    return [...m.entries()].map(([label, n]) => ({ label, n })).sort((a, b) => b.n - a.n);
  }
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtDate = (iso) => { if (!iso) return '—'; const d = new Date(iso + 'T12:00:00'); return isNaN(d) ? iso : d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }); };
  const pct = (n, d) => (d ? `${Math.round((n / d) * 100)}%` : '—');

  function renderOverview() {
    const box = el('tab-overview');
    if (!box || deferUserTab('overview')) return;
    const obs = state.observations;
    if (!obs.length) { box.innerHTML = '<div class="empty-msg">No observations loaded.</div>'; return; }
    const dates = obs.map((o) => o.observed_on).filter(Boolean).sort();
    const first = dates[0], last = dates[dates.length - 1];
    const days = new Map(); // date -> Set of species
    const perSpecies = new Map(); // taxonId -> { taxon, n, first }
    const years = new Map(), months = new Array(12).fill(0);
    const quality = { research: 0, needs_id: 0, casual: 0 };
    let obscured = 0;
    for (const o of obs) {
      if (o.quality_grade in quality) quality[o.quality_grade]++;
      if (['obscured', 'private'].includes(o.geoprivacy) || ['obscured', 'private'].includes(o.taxon_geoprivacy)) obscured++;
      if (o.observed_on) {
        const y = o.observed_on.slice(0, 4), m = parseInt(o.observed_on.slice(5, 7), 10) - 1;
        years.set(y, (years.get(y) || 0) + 1);
        if (m >= 0 && m < 12) months[m]++;
      }
      if (!isSpeciesRank(o.taxon)) continue;
      const rec = perSpecies.get(o.taxon.id) || { taxon: o.taxon, n: 0 };
      rec.n++;
      perSpecies.set(o.taxon.id, rec);
      if (o.observed_on) {
        if (!days.has(o.observed_on)) days.set(o.observed_on, new Set());
        days.get(o.observed_on).add(o.taxon.id);
      }
    }
    let bestDay = null;
    for (const [d, set] of days) if (!bestDay || set.size > bestDay.n) bestDay = { d, n: set.size };
    const activeDays = new Set(dates).size;
    const singletons = [...perSpecies.values()].filter((r) => r.n === 1).length;
    const span = first && last ? Math.max(1, Math.round((new Date(last) - new Date(first)) / (365.25 * 864e5) * 10) / 10) : 0;
    const counties = new Map();
    for (const o of obs) { const c = getObsPlaceOfLevel(o, state.placeCache, 'county'); if (c) counties.set(c.name, (counties.get(c.name) || 0) + 1); }
    const yearItems = [...years.entries()].sort((a, b) => b[0].localeCompare(a[0])).map(([label, n]) => ({ label, n, href: userObsUrl({ year: label }) }));
    const topSpecies = [...perSpecies.values()].sort((a, b) => b.n - a.n).slice(0, 10);
    const groups = groupCounts([...perSpecies.values()].map((r) => r.taxon));
    const unknownGroups = groups.find((g) => g.label === groupLabel(null));
    const u = encodeURIComponent(state.currentUsername);
    box.innerHTML = `<div class="overview-grid">
      <section><h3>Activity</h3><dl class="facts">
        <dt>First observation</dt><dd>${fmtDate(first)}</dd>
        <dt>Latest observation</dt><dd>${fmtDate(last)}</dd>
        <dt>Years observing</dt><dd>${span ? span.toLocaleString() : '—'}</dd>
        <dt>Days in the field</dt><dd>${activeDays.toLocaleString()}</dd>
        <dt>Observations per field day</dt><dd>${activeDays ? (Math.round((obs.length / activeDays) * 10) / 10).toLocaleString() : '—'}</dd>
        <dt>Best day</dt><dd>${bestDay ? `${bestDay.n.toLocaleString()} species on <a href="https://www.inaturalist.org/observations?user_id=${u}&on=${bestDay.d}" target="_blank" rel="noopener">${fmtDate(bestDay.d)}</a>` : '—'}</dd>
        <dt>Species seen only once</dt><dd>${singletons.toLocaleString()} (${pct(singletons, perSpecies.size)})</dd>
      </dl></section>
      <section><h3>Data quality</h3><dl class="facts">
        <dt>Research Grade</dt><dd>${quality.research.toLocaleString()} (${pct(quality.research, obs.length)})</dd>
        <dt>Needs ID</dt><dd>${quality.needs_id.toLocaleString()} (${pct(quality.needs_id, obs.length)})</dd>
        <dt>Casual</dt><dd>${quality.casual.toLocaleString()} (${pct(quality.casual, obs.length)})</dd>
        <dt>Location obscured</dt><dd>${obscured.toLocaleString()} (${pct(obscured, obs.length)})</dd>
      </dl>
      <p class="muted-note"><a href="https://www.inaturalist.org/observations/identify?user_id=${u}&quality_grade=needs_id" target="_blank" rel="noopener">Help identify this user's Needs ID observations ↗</a></p></section>
      <section><h3>Species by group</h3>${usageBarsHtml(groups, 14)}${unknownGroups ? '<p class="muted-note">Use Refresh to fill in groups for observations cached before this was tracked.</p>' : ''}</section>
      <section><h3>Most-observed species</h3>${usageBarsHtml(topSpecies.map((r) => ({ label: taxonName(r.taxon), n: r.n, href: speciesObsUrl(r.taxon.id) })), 10)}<p class="muted-note">Click a species to see all your observations of it on iNaturalist. <a href="#" data-stat-tab="lifelist">Full life list ›</a></p></section>
      <section><h3>Observations by year</h3>${usageBarsHtml(yearItems, 30)}</section>
      <section><h3>Observations by month (all years)</h3>${usageBarsHtml(MONTHS.map((label, i) => ({ label, n: months[i] })), 12)}</section>
      ${counties.size ? `<section><h3>Top counties / parishes</h3>${usageBarsHtml([...userIndex().places.county.values()].map((r) => ({ label: r.place.name, n: r.n, href: placeObsUrl(r.place.id) })).sort((a, b) => b.n - a.n), 10)}<p class="muted-note"><a href="#" data-stat-places="county">See all counties / parishes and their species ›</a></p></section>` : ''}
      ${overviewExtrasHtml()}
    </div>`;
  }

  // ---------- Life List, Places Visited and per-species links (user mode) ----------

  const INAT_OBS = 'https://www.inaturalist.org/observations';
  const PLACE_LEVELS = ['country', 'state', 'county'];
  const PLACE_LEVEL_LABELS = { country: 'Countries', state: 'States / Provinces', county: 'Counties / Parishes' };
  const PLACE_PARENT_LEVEL = { state: 'country', county: 'state' };
  function userObsUrl(params) {
    const q = new URLSearchParams({ user_id: state.currentUsername, ...params });
    return `${INAT_OBS}?${q.toString()}`;
  }
  const speciesObsUrl = (taxonId) => userObsUrl({ taxon_id: taxonId });
  const placeObsUrl = (placeId, extra) => userObsUrl({ place_id: placeId, ...(extra || {}) });

  // One pass over the user's observations, reused by the stats, Overview, Life List and Places tabs.
  // renderAll() clears it whenever observations or places change.
  let userIndexCache = null;
  function userIndex() {
    if (userIndexCache && userIndexCache.obs === state.observations && userIndexCache.len === state.observations.length) return userIndexCache;
    const species = new Map(); // taxonId -> { taxon, n, first, last, places: { country:Set, state:Set, county:Set } }
    const places = { country: new Map(), state: new Map(), county: new Map() };
    const fieldDays = new Set();
    let researchGrade = 0;
    const minMax = (r, d) => { if (!d) return; if (!r.first || d < r.first) r.first = d; if (!r.last || d > r.last) r.last = d; };
    for (const o of state.observations) {
      if (o.observed_on) fieldDays.add(o.observed_on);
      if (o.quality_grade === 'research') researchGrade++;
      const isSp = isSpeciesRank(o.taxon);
      let sp = null;
      if (isSp) {
        sp = species.get(o.taxon.id);
        if (!sp) { sp = { taxon: o.taxon, n: 0, first: null, last: null, places: { country: new Set(), state: new Set(), county: new Set() } }; species.set(o.taxon.id, sp); }
        sp.n++; minMax(sp, o.observed_on);
      }
      const found = {};
      for (const level of PLACE_LEVELS) found[level] = getObsPlaceOfLevel(o, state.placeCache, level);
      for (const level of PLACE_LEVELS) {
        const p = found[level];
        if (!p) continue;
        let r = places[level].get(p.id);
        if (!r) {
          const parent = PLACE_PARENT_LEVEL[level] ? found[PLACE_PARENT_LEVEL[level]] : null;
          r = { place: p, parent: parent ? parent.name : '', n: 0, rg: 0, first: null, last: null, species: new Map() };
          places[level].set(p.id, r);
        }
        r.n++; if (o.quality_grade === 'research') r.rg++; minMax(r, o.observed_on);
        if (sp) {
          sp.places[level].add(p.id);
          const s = r.species.get(o.taxon.id) || { taxon: o.taxon, n: 0, first: null, last: null };
          s.n++; minMax(s, o.observed_on);
          r.species.set(o.taxon.id, s);
        }
      }
    }
    userIndexCache = { obs: state.observations, len: state.observations.length, species, places, fieldDays: fieldDays.size, researchGrade };
    return userIndexCache;
  }

  function speciesAllLinkHtml(taxon, withExt) {
    const rec = userIndex().species.get(taxon.id);
    const n = rec ? rec.n : 0;
    const label = n > 1 ? `See all ${n.toLocaleString()} of your observations of this species` : 'See your observations of this species';
    const ext = withExt ? extLinksHtml(taxon) : '';
    return `<div class="evidence sp-all"><a class="ev-link" href="${escapeHtml(speciesObsUrl(taxon.id))}" target="_blank" rel="noopener">${label} ↗</a>${ext ? ` ${ext}` : ''}</div>`;
  }


  // eBird (birds) and BugGuide (insects, spiders and kin) links for a species. Each starts as a
  // search link and becomes a direct species-page link once its code/node has been looked up.
  function ebirdHref(t) {
    const code = ebirdCodeCache.get(t.id);
    return code ? `https://ebird.org/species/${code}` : `https://ebird.org/explore?q=${encodeURIComponent(t.preferred_common_name || t.name)}`;
  }
  function bugguideHref(t, lookup) {
    const node = lookup ? bugguideNode(t.id) : bugguideNodes.get(String(t.id));
    return node ? `https://bugguide.net/node/view/${node}` : `https://bugguide.net/index.php?q=search&keys=${encodeURIComponent(t.name)}`;
  }
  function speciesExtLinks(t) {
    if (!t || !isSpeciesRank(t)) return [];
    const g = iconicOf(t);
    if (g === 'Aves') { queueEbirdCode(t); return [{ label: 'eBird', href: ebirdHref(t), attr: `data-ext-ebird="${t.id}"` }]; }
    if (g === 'Insecta' || g === 'Arachnida') return [{ label: 'BugGuide', href: bugguideHref(t, true), attr: `data-ext-bugguide="${t.id}"` }];
    return [];
  }
  function extLinksHtml(t, cls) {
    return speciesExtLinks(t).map((l) => `<a class="${cls || 'ev-link'}" ${l.attr} href="${escapeHtml(l.href)}" target="_blank" rel="noopener" title="${escapeHtml(t.preferred_common_name || t.name)} on ${l.label}">${l.label} ↗</a>`).join(' ');
  }
  // Swap search links for direct species pages in place, without re-rendering the lists.
  function updateExtLinksInDom() {
    document.querySelectorAll('a[data-ext-ebird]').forEach((a) => {
      const code = ebirdCodeCache.get(Number(a.dataset.extEbird));
      if (code) a.href = `https://ebird.org/species/${code}`;
    });
    document.querySelectorAll('a[data-ext-bugguide]').forEach((a) => {
      const node = bugguideNodes.get(a.dataset.extBugguide);
      if (node) a.href = `https://bugguide.net/node/view/${node}`;
    });
  }

  // ----- Life List -----
  const LIFELIST_SORT_OPTIONS = [
    { value: 'count_desc', label: 'Observations (most first)' },
    { value: 'count_asc', label: 'Observations (fewest first)' },
    { value: 'name_asc', label: 'Name (A–Z)' },
    { value: 'name_desc', label: 'Name (Z–A)' },
    { value: 'date_desc', label: 'Last seen (newest first)' },
    { value: 'first_desc', label: 'First seen (newest first)' },
    { value: 'first_asc', label: 'First seen (oldest first)' },
  ];
  SORT_COMPARATORS.first_desc = (a) => (x, y) => (a.firstFn(y) || '').localeCompare(a.firstFn(x) || '');
  SORT_COMPARATORS.first_asc = (a) => (x, y) => (a.firstFn(x) || '\uffff').localeCompare(a.firstFn(y) || '\uffff');
  state.listControls.lifelist = { sort: 'count_desc', page: 1, pageSize: DEFAULT_PAGE_SIZE };

  function lifeListCardHtml(r) {
    const t = r.taxon;
    const img = photoUrl(t);
    const common = taxonName(t);
    const showSci = common !== t.name;
    const pc = r.places;
    const where = [pc.country.size > 1 ? `${pc.country.size} countries` : '', pc.state.size ? `${pc.state.size} state${pc.state.size === 1 ? '' : 's'}` : '', pc.county.size ? `${pc.county.size} count${pc.county.size === 1 ? 'y' : 'ies'}/parish${pc.county.size === 1 ? '' : 'es'}` : ''].filter(Boolean).join(', ');
    const badges = [{ text: `${r.n.toLocaleString()} observation${r.n === 1 ? '' : 's'}` }, { text: groupLabel(iconicOf(t)) }];
    const ext = extLinksHtml(t);
    return `<div class="obs-card ev-card"><a class="card-cover" href="${escapeHtml(speciesObsUrl(t.id))}" target="_blank" rel="noopener" title="Open all your observations of ${escapeHtml(common)} on iNaturalist" aria-label="Open all your observations of ${escapeHtml(common)} on iNaturalist"></a>
        ${img ? `<img class="obs-thumb" src="${img}" alt="" loading="lazy">` : `<div class="obs-thumb"></div>`}
        <div class="obs-info">
          <div class="obs-name">${escapeHtml(common)}${showSci ? ` <span class="obs-sci">${escapeHtml(t.name)}</span>` : ''}</div>
          <div class="obs-meta">First seen ${escapeHtml(fmtDate(r.first))} &middot; last seen ${escapeHtml(fmtDate(r.last))}${where ? ` &middot; ${escapeHtml(where)}` : ''}</div>
          <div class="badge-row">${badges.map((b) => `<span class="badge">${escapeHtml(b.text)}</span>`).join('')}<span class="badge confirmed">View on iNaturalist ↗</span></div>
          ${ext ? `<div class="evidence">Also on: ${ext}</div>` : ''}
        </div>
      </div>`;
  }

  function renderLifeList() {
    const box = el('tab-lifelist');
    if (!box || deferUserTab('lifelist')) return;
    const filterText = el('filterInput').value;
    const controls = state.listControls.lifelist;
    const all = [...userIndex().species.values()];
    const filtered = all.filter((r) => matchesFilter(r.taxon, filterText));
    const { pageItems, totalPages, totalCount } = paginateAndSort(filtered, controls, {
      countFn: (r) => r.n,
      nameFn: (r) => taxonName(r.taxon).toLowerCase(),
      dateFn: (r) => r.last,
      firstFn: (r) => r.first,
    });
    const intro = `<p class="tab-intro">Every species you've observed (${all.length.toLocaleString()}). Click a species to see all of your observations of it on iNaturalist. <a href="${escapeHtml(userObsUrl({ view: 'species' }))}" target="_blank" rel="noopener">Open your full species list on iNaturalist ↗</a></p>`;
    const controlsHtml = listControlsHtml('user', 'lifelist', LIFELIST_SORT_OPTIONS, controls);
    if (!totalCount) { box.innerHTML = intro + controlsHtml + '<div class="empty-msg">No species match.</div>'; return; }
    box.innerHTML = intro + controlsHtml +
      `<div class="card-list">${pageItems.map(lifeListCardHtml).join('')}</div>` +
      paginationHtml('user', 'lifelist', totalPages, totalCount, controls);
  }

  // ----- Places Visited -----
  state.placesLevel = 'county';
  state.placesSort = 'n_desc';
  state.openPlaces = new Set();
  const PLACES_SORTS = {
    n_desc: { label: 'Observations (most first)', fn: (a, b) => b.n - a.n },
    sp_desc: { label: 'Species (most first)', fn: (a, b) => b.species.size - a.species.size },
    name_asc: { label: 'Name (A–Z)', fn: (a, b) => a.place.name.localeCompare(b.place.name) },
    last_desc: { label: 'Most recently visited', fn: (a, b) => (b.last || '').localeCompare(a.last || '') },
    first_asc: { label: 'First visited (oldest first)', fn: (a, b) => (a.first || '\uffff').localeCompare(b.first || '\uffff') },
  };

  function placeMatches(r, f) {
    if (!f) return { show: true, speciesFilter: '' };
    const lc = f.toLowerCase();
    if ((r.place.name + ' ' + r.parent).toLowerCase().includes(lc)) return { show: true, speciesFilter: '' };
    for (const s of r.species.values()) if (matchesFilter(s.taxon, f)) return { show: true, speciesFilter: f };
    return { show: false };
  }

  function placeBodyHtml(r, speciesFilter) {
    const id = r.place.id;
    const list = [...r.species.values()].filter((s) => matchesFilter(s.taxon, speciesFilter)).sort((a, b) => b.n - a.n || taxonName(a.taxon).localeCompare(taxonName(b.taxon)));
    const links = `<div class="pr-links">
        <a href="${escapeHtml(placeObsUrl(id))}" target="_blank" rel="noopener">All ${r.n.toLocaleString()} observations here ↗</a>
        <a href="${escapeHtml(placeObsUrl(id, { view: 'species' }))}" target="_blank" rel="noopener">Species list on iNaturalist ↗</a>
        <a href="${escapeHtml(placeObsUrl(id, { view: 'map' }))}" target="_blank" rel="noopener">Map ↗</a>
        <a href="https://www.inaturalist.org/places/${id}" target="_blank" rel="noopener">About this place ↗</a>
      </div>`;
    if (!list.length) return links + '<div class="muted-note">No species-level observations here yet.</div>';
    return links + (speciesFilter ? `<p class="muted-note" style="margin:0 0 6px;">Showing species matching “${escapeHtml(speciesFilter)}”.</p>` : '') +
      `<div class="sp-grid">${list.map((s) => {
        const img = photoUrl(s.taxon);
        const common = taxonName(s.taxon);
        const ext = extLinksHtml(s.taxon, 'sp-ext');
        return `<div class="sp-row"><a class="sp-main" href="${escapeHtml(placeObsUrl(id, { taxon_id: s.taxon.id }))}" target="_blank" rel="noopener" title="${escapeHtml(common)}: ${s.n} observation${s.n === 1 ? '' : 's'} here, last ${escapeHtml(fmtDate(s.last))}">
          ${img ? `<img src="${img}" alt="" loading="lazy">` : '<span class="ph"></span>'}
          <span class="nm">${escapeHtml(common)}${common !== s.taxon.name ? ` <i>${escapeHtml(s.taxon.name)}</i>` : ''}</span>
          <span class="ct">${s.n.toLocaleString()}</span></a>${ext}</div>`;
      }).join('')}</div>`;
  }

  function renderPlacesVisited() {
    const box = el('tab-places');
    if (!box || deferUserTab('places')) return;
    const idx = userIndex();
    const level = state.placesLevel;
    const f = el('filterInput').value.trim();
    const rows = [...idx.places[level].values()].sort(PLACES_SORTS[state.placesSort].fn);
    const chips = PLACE_LEVELS.map((l) => `<button class="chip${l === level ? ' active' : ''}" data-places-chip="${l}">${PLACE_LEVEL_LABELS[l]} (${idx.places[l].size.toLocaleString()})</button>`).join('');
    const sortHtml = `<div class="list-controls"><label>Sort by <select data-places-sort>${Object.entries(PLACES_SORTS).map(([k, v]) => `<option value="${k}"${k === state.placesSort ? ' selected' : ''}>${v.label}</option>`).join('')}</select></label></div>`;
    const intro = `<p class="tab-intro">Expand a place to see every species you observed there. Each species, and the links at the top, open those observations on iNaturalist. The filter box matches place names or species (to find where you saw something).</p>`;
    let shown = 0;
    const items = rows.map((r) => {
      const m = placeMatches(r, f);
      if (!m.show) return '';
      shown++;
      const open = state.openPlaces.has(r.place.id) || (m.speciesFilter && shown <= 25);
      const dates = r.first ? (r.first === r.last ? fmtDate(r.first) : `${fmtDate(r.first)} – ${fmtDate(r.last)}`) : '';
      return `<details class="place-row" data-place-row="${r.place.id}" data-level="${level}"${open ? ' open' : ''}${m.speciesFilter ? ` data-sp-filter="${escapeHtml(m.speciesFilter)}"` : ''}>
        <summary><span class="pr-name">${escapeHtml(r.place.name)}${r.parent ? ` <small>${escapeHtml(r.parent)}</small>` : ''}</span>
          <span class="pr-stats">${r.n.toLocaleString()} obs &middot; ${r.species.size.toLocaleString()} species${dates ? ` &middot; ${dates}` : ''}</span></summary>
        <div class="pr-body">${open ? placeBodyHtml(r, m.speciesFilter) : ''}</div>
      </details>`;
    }).join('');
    box.innerHTML = intro + `<div class="chip-row" style="margin-top:0;">${chips}</div>` + sortHtml +
      (shown ? `<div class="place-list">${items}</div><div class="pagination"><span class="page-summary">${shown.toLocaleString()} place${shown === 1 ? '' : 's'}</span></div>`
        : `<div class="empty-msg">${rows.length ? 'No places match the filter.' : `No ${PLACE_LEVEL_LABELS[level].toLowerCase()} found. Places are filled in after observations load (use Refresh if this stays empty).`}</div>`);
  }

  function showPlacesTab(level) {
    if (level) { state.placesLevel = level; }
    const btn = document.querySelector('.tab-btn[data-tab="places"]');
    if (btn) btn.click();
    renderPlacesVisited();
    btn && btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // <details> toggle doesn't bubble, so listen in the capture phase; bodies render lazily on first open.
  document.addEventListener('toggle', (e) => {
    const d = e.target;
    if (!(d instanceof HTMLElement) || !d.matches('details[data-place-row]')) return;
    const id = Number(d.dataset.placeRow);
    if (d.open) {
      if (!d.dataset.spFilter) state.openPlaces.add(id);
      const body = d.querySelector('.pr-body');
      if (body && !body.innerHTML.trim()) {
        const r = userIndex().places[d.dataset.level].get(id);
        if (r) body.innerHTML = placeBodyHtml(r, d.dataset.spFilter || '');
      }
    } else state.openPlaces.delete(id);
  }, true);

  document.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-places-chip]');
    if (chip) { state.placesLevel = chip.dataset.placesChip; renderPlacesVisited(); return; }
    const stat = e.target.closest('[data-stat-places]');
    if (stat) { e.preventDefault(); showPlacesTab(stat.dataset.statPlaces); return; }
    const statTab = e.target.closest('[data-stat-tab]');
    if (statTab) { e.preventDefault(); const b = document.querySelector(`.tab-btn[data-tab="${statTab.dataset.statTab}"]`); if (b) { b.click(); b.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } }
  });
  document.addEventListener('change', (e) => {
    const s = e.target.closest('[data-places-sort]');
    if (s) { state.placesSort = s.value; renderPlacesVisited(); }
  });

  // Extra Overview facts: streaks, best days/years, weekdays, new species per year.
  function overviewExtrasHtml() {
    const obs = state.observations;
    const idx = userIndex();
    const dayCounts = new Map(), daySpecies = new Map(), yearSpecies = new Map(), monthSpecies = new Map();
    const weekdays = new Array(7).fill(0);
    for (const o of obs) {
      const d = o.observed_on;
      if (!d) continue;
      dayCounts.set(d, (dayCounts.get(d) || 0) + 1);
      const wd = new Date(d + 'T12:00:00').getDay();
      if (!isNaN(wd)) weekdays[wd]++;
      if (isSpeciesRank(o.taxon)) {
        const y = d.slice(0, 4), ym = d.slice(0, 7);
        if (!yearSpecies.has(y)) yearSpecies.set(y, new Set());
        yearSpecies.get(y).add(o.taxon.id);
        if (!monthSpecies.has(ym)) monthSpecies.set(ym, new Set());
        monthSpecies.get(ym).add(o.taxon.id);
      }
    }
    // Longest run of consecutive days with at least one observation.
    const days = [...dayCounts.keys()].sort();
    let best = { len: 0, start: null, end: null }, runStart = null, prev = null, len = 0;
    for (const d of days) {
      const t = new Date(d + 'T12:00:00').getTime();
      if (prev != null && Math.round((t - prev) / 864e5) === 1) len++;
      else { len = 1; runStart = d; }
      if (len > best.len) best = { len, start: runStart, end: d };
      prev = t;
    }
    let busiest = null;
    for (const [d, n] of dayCounts) if (!busiest || n > busiest.n) busiest = { d, n };
    let bestYear = null;
    for (const [y, s] of yearSpecies) if (!bestYear || s.size > bestYear.n) bestYear = { y, n: s.size };
    let bestMonth = null;
    for (const [ym, s] of monthSpecies) if (!bestMonth || s.size > bestMonth.n) bestMonth = { ym, n: s.size };
    const newPerYear = new Map();
    for (const r of idx.species.values()) if (r.first) { const y = r.first.slice(0, 4); newPerYear.set(y, (newPerYear.get(y) || 0) + 1); }
    const thisYear = String(new Date().getFullYear());
    const speciesThisYear = yearSpecies.has(thisYear) ? yearSpecies.get(thisYear).size : 0;
    const newThisYear = newPerYear.get(thisYear) || 0;
    const ymLabel = (ym) => { const [y, m] = ym.split('-'); return `${MONTHS[parseInt(m, 10) - 1]} ${y}`; };
    const placeBars = (level) => [...idx.places[level].values()].sort((a, b) => b.species.size - a.species.size)
      .map((r) => ({ label: r.place.name, n: r.species.size, href: placeObsUrl(r.place.id, { view: 'species' }) }));
    const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const yearBars = [...newPerYear.entries()].sort((a, b) => b[0].localeCompare(a[0])).map(([y, n]) => ({ label: y, n, href: userObsUrl({ year: y, view: 'species' }) }));
    const a = (href, text) => `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${text}</a>`;
    return `
      <section><h3>Records &amp; streaks</h3><dl class="facts">
        <dt>Longest daily streak</dt><dd>${best.len ? `${best.len.toLocaleString()} day${best.len === 1 ? '' : 's'}${best.len > 1 ? ` (${fmtDate(best.start)} – ${fmtDate(best.end)})` : ''}` : '—'}</dd>
        <dt>Most observations in a day</dt><dd>${busiest ? `${busiest.n.toLocaleString()} on ${a(userObsUrl({ on: busiest.d }), fmtDate(busiest.d))}` : '—'}</dd>
        <dt>Best year</dt><dd>${bestYear ? `${bestYear.n.toLocaleString()} species in ${a(userObsUrl({ year: bestYear.y, view: 'species' }), bestYear.y)}` : '—'}</dd>
        <dt>Best month</dt><dd>${bestMonth ? `${bestMonth.n.toLocaleString()} species in ${a(userObsUrl({ year: bestMonth.ym.slice(0, 4), month: String(parseInt(bestMonth.ym.slice(5, 7), 10)), view: 'species' }), ymLabel(bestMonth.ym))}` : '—'}</dd>
        <dt>Species in ${thisYear}</dt><dd>${a(userObsUrl({ year: thisYear, view: 'species' }), speciesThisYear.toLocaleString())} (${newThisYear.toLocaleString()} new to your list)</dd>
        <dt>Avg. species per field day</dt><dd>${daySpeciesAvg(obs)}</dd>
      </dl></section>
      <section><h3>New species added per year</h3>${usageBarsHtml(yearBars, 30)}</section>
      <section><h3>Observations by weekday</h3>${usageBarsHtml(WD.map((label, i) => ({ label, n: weekdays[i] })), 7)}</section>
      ${idx.places.country.size > 1 ? `<section><h3>Species by country</h3>${usageBarsHtml(placeBars('country'), 10)}<p class="muted-note"><a href="#" data-stat-places="country">See all countries ›</a></p></section>` : ''}
      ${idx.places.state.size ? `<section><h3>Species by state / province</h3>${usageBarsHtml(placeBars('state'), 10)}<p class="muted-note"><a href="#" data-stat-places="state">See all states ›</a></p></section>` : ''}`;
  }
  function daySpeciesAvg(obs) {
    const m = new Map();
    for (const o of obs) if (o.observed_on && isSpeciesRank(o.taxon)) { if (!m.has(o.observed_on)) m.set(o.observed_on, new Set()); m.get(o.observed_on).add(o.taxon.id); }
    if (!m.size) return '—';
    let t = 0; for (const s of m.values()) t += s.size;
    return (Math.round((t / m.size) * 10) / 10).toLocaleString();
  }

  function renderPlaceGroups() {
    const box = el('placeGroupBreakdown');
    if (!box) return;
    const species = placeState.speciesList.filter((e) => isSpeciesRank(e.taxon));
    if (!species.length) { box.innerHTML = ''; return; }
    const wasOpen = box.querySelector('details') && box.querySelector('details').open;
    box.innerHTML = `<details class="group-breakdown"${wasOpen ? ' open' : ''}><summary>Species by group</summary>${usageBarsHtml(groupCounts(species.map((e) => e.taxon)), 16)}</details>`;
  }

  // --- Top Observers: who has the most observations / species in this place ---
  const observersState = { placeId: null, order: 'observation_count', list: [], total: 0, loading: false, error: '' };

  async function loadObservers(force) {
    const place = placeState.currentPlace;
    if (!place) return;
    if (!force && observersState.placeId === place.id && (observersState.list.length || observersState.loading)) return;
    Object.assign(observersState, { placeId: place.id, list: [], total: 0, loading: true, error: '' });
    renderPlaceObservers();
    const myPlace = place.id, myOrder = observersState.order;
    const stale = () => observersState.placeId !== myPlace || observersState.order !== myOrder;
    try {
      const data = await throttledFetch(`${API_BASE}/observations/observers?place_id=${myPlace}&verifiable=true&per_page=100&order_by=${myOrder}`, stale);
      if (stale()) return;
      observersState.list = (data.results || []).map((r) => ({
        login: r.user ? r.user.login : String(r.user_id), name: (r.user && r.user.name) || '',
        icon: (r.user && (r.user.icon_url || r.user.icon)) || '', obs: r.observation_count || 0, species: r.species_count || 0,
      }));
      observersState.total = data.total_results || observersState.list.length;
    } catch (e) {
      if (stale()) return;
      observersState.error = e.message;
    }
    observersState.loading = false;
    renderPlaceObservers();
    renderPlaceStats();
  }

  function renderPlaceObservers() {
    const box = el('tab-place-observers');
    if (!box) return;
    const place = placeState.currentPlace;
    if (!place) { box.innerHTML = ''; return; }
    const head = `<div class="list-controls"><label>Rank by
        <select id="observersOrder">
          <option value="observation_count"${observersState.order === 'observation_count' ? ' selected' : ''}>Observations</option>
          <option value="species_count"${observersState.order === 'species_count' ? ' selected' : ''}>Species</option>
        </select></label></div>`;
    if (observersState.placeId !== place.id || observersState.loading) { box.innerHTML = head + '<div class="empty-msg">Loading observers…</div>'; return; }
    if (observersState.error) { box.innerHTML = head + `<div class="empty-msg">Could not load observers: ${escapeHtml(observersState.error)} <button class="secondary" id="observersRetry">Try again</button></div>`; return; }
    const filterText = el('placeFilterInput').value.trim().toLowerCase();
    const rows = observersState.list.map((o, i) => ({ ...o, rank: i + 1 }))
      .filter((o) => !filterText || o.login.toLowerCase().includes(filterText) || o.name.toLowerCase().includes(filterText));
    box.innerHTML = head +
      `<p class="muted-note" style="margin:0 0 10px;">${observersState.total.toLocaleString()} people have verifiable observations in ${escapeHtml(place.display_name || place.name)}. Showing the top ${observersState.list.length}. The filter box above matches names here.</p>` +
      (rows.length ? `<div class="card-list">${rows.map((o) => `
        <div class="obs-card">
          <span class="obs-rank">${o.rank}</span>
          ${o.icon ? `<img class="obs-thumb round" src="${escapeHtml(o.icon)}" alt="" loading="lazy">` : '<div class="obs-thumb round"></div>'}
          <div class="obs-info">
            <div class="obs-name"><a href="https://www.inaturalist.org/people/${encodeURIComponent(o.login)}" target="_blank" rel="noopener">${escapeHtml(o.login)}</a>${o.name ? ` <span class="obs-sci" style="font-style:normal">${escapeHtml(o.name)}</span>` : ''}</div>
            <div class="obs-meta"><a href="https://www.inaturalist.org/observations?place_id=${place.id}&user_id=${encodeURIComponent(o.login)}&verifiable=true" target="_blank" rel="noopener">${o.obs.toLocaleString()} observations</a> · <a href="https://www.inaturalist.org/observations?place_id=${place.id}&user_id=${encodeURIComponent(o.login)}&verifiable=true&view=species" target="_blank" rel="noopener">${o.species.toLocaleString()} species</a></div>
            <div class="card-actions">
              <button class="secondary" data-compare-set="A" data-login="${escapeHtml(o.login)}">Compare as 1st</button>
              <button class="secondary" data-compare-set="B" data-login="${escapeHtml(o.login)}">Compare as 2nd</button>
            </div>
          </div>
        </div>`).join('')}</div>` : '<div class="empty-msg">No observers match the filter.</div>');
  }

  // --- Compare: two observers' species lists in this place ---
  const compareState = { placeId: null, a: '', b: '', listA: null, listB: null, view: 'onlyA', running: false, error: '', gen: 0 };
  const compareListCache = new Map(); // `${placeId}|${login}` -> { at, list }
  const COMPARE_CACHE_MS = 30 * 60 * 1000;

  async function fetchUserPlaceSpecies(placeId, login, isCancelled, onProgress) {
    const key = `${placeId}|${login.toLowerCase()}`;
    const hit = compareListCache.get(key);
    if (hit && Date.now() - hit.at < COMPARE_CACHE_MS) return hit.list;
    const out = [];
    for (let page = 1; page <= 1000; page++) {
      const data = await throttledFetch(`${API_BASE}/observations/species_counts?place_id=${placeId}&user_id=${encodeURIComponent(login)}&per_page=500&page=${page}`, isCancelled);
      for (const r of data.results || []) if (isSpeciesRank(r.taxon)) out.push({ taxonId: r.taxon.id, taxon: trimTaxon(r.taxon), count: r.count });
      if (onProgress) onProgress(out.length, data.total_results || 0);
      if (!data.results || data.results.length < 500) break;
    }
    compareListCache.set(key, { at: Date.now(), list: out });
    return out;
  }

  function setCompareStatus(t) { const n = el('compareStatusLine'); if (n) n.textContent = t; }

  async function runCompare() {
    const place = placeState.currentPlace;
    const a = el('compareA').value.trim().replace(/^@/, ''), b = el('compareB').value.trim().replace(/^@/, '');
    if (!place) return;
    if (!a || !b) { setCompareStatus('Enter two iNaturalist logins to compare.'); return; }
    if (a.toLowerCase() === b.toLowerCase()) { setCompareStatus('Pick two different observers.'); return; }
    const gen = ++compareState.gen;
    const isCancelled = () => gen !== compareState.gen;
    Object.assign(compareState, { placeId: place.id, a, b, listA: null, listB: null, running: true, error: '' });
    placeState.listControls.compare.page = 1;
    el('compareBtn').disabled = true;
    renderCompare();
    try { localStorage.setItem('inat_compare_pair', JSON.stringify([a, b])); } catch {}
    try {
      setCompareStatus(`Fetching ${a}'s species in ${place.display_name || place.name}…`);
      const listA = await fetchUserPlaceSpecies(place.id, a, isCancelled, (n) => setCompareStatus(`Fetching ${a}'s species… ${n.toLocaleString()}`));
      setCompareStatus(`Fetching ${b}'s species…`);
      const listB = await fetchUserPlaceSpecies(place.id, b, isCancelled, (n) => setCompareStatus(`Fetching ${b}'s species… ${n.toLocaleString()}`));
      if (isCancelled()) return;
      Object.assign(compareState, { listA, listB });
      const empty = [!listA.length && a, !listB.length && b].filter(Boolean);
      setCompareStatus(empty.length ? `No species-level observations here for ${empty.join(' or ')} — check the spelling of the login.` : '');
    } catch (e) {
      if (isCancelled()) return;
      compareState.error = e.message;
      setCompareStatus(`Could not compare: ${e.message}`);
    } finally {
      if (!isCancelled()) { compareState.running = false; el('compareBtn').disabled = false; renderCompare(); }
    }
  }

  function compareRows() {
    const { listA, listB } = compareState;
    const mA = new Map(listA.map((e) => [e.taxonId, e])), mB = new Map(listB.map((e) => [e.taxonId, e]));
    const placeCounts = new Map(placeState.speciesList.map((e) => [e.taxonId, e.count]));
    const rows = new Map();
    const add = (e) => { if (!rows.has(e.taxonId)) rows.set(e.taxonId, { taxonId: e.taxonId, taxon: e.taxon, a: (mA.get(e.taxonId) || {}).count || 0, b: (mB.get(e.taxonId) || {}).count || 0, place: placeCounts.get(e.taxonId) || 0 }); };
    listA.forEach(add); listB.forEach(add);
    const neither = placeState.speciesList.filter((e) => isSpeciesRank(e.taxon) && !mA.has(e.taxonId) && !mB.has(e.taxonId))
      .map((e) => ({ taxonId: e.taxonId, taxon: e.taxon, a: 0, b: 0, place: e.count }));
    const all = [...rows.values()];
    return { onlyA: all.filter((r) => r.a && !r.b), onlyB: all.filter((r) => r.b && !r.a), both: all.filter((r) => r.a && r.b), neither, union: all };
  }

  const COMPARE_SORT_OPTIONS = [
    { value: 'count_desc', label: 'Observations (most first)' },
    { value: 'count_asc', label: 'Observations (fewest first)' },
    { value: 'name_asc', label: 'Name (A–Z)' },
    { value: 'name_desc', label: 'Name (Z–A)' },
    { value: 'rarity_asc', label: 'Rarest in this place first' },
  ];

  function compareCardHtml(r) {
    const t = r.taxon, place = placeState.currentPlace;
    const common = taxonName(t), img = photoUrl(t);
    const users = [r.a ? compareState.a : null, r.b ? compareState.b : null].filter(Boolean);
    const href = `https://www.inaturalist.org/observations?place_id=${place.id}&taxon_id=${t.id}${users.length ? `&user_id=${encodeURIComponent(users.join(','))}` : ''}&verifiable=any`;
    return `
      <a class="obs-card" href="${href}" target="_blank" rel="noopener">
        ${img ? `<img class="obs-thumb" src="${img}" alt="" loading="lazy">` : '<div class="obs-thumb"></div>'}
        <div class="obs-info">
          <div class="obs-name">${escapeHtml(common)}${common !== t.name ? ` <span class="obs-sci">${escapeHtml(t.name)}</span>` : ''}</div>
          <div class="obs-meta">${escapeHtml(compareState.a)}: ${r.a.toLocaleString()} · ${escapeHtml(compareState.b)}: ${r.b.toLocaleString()} · ${r.place.toLocaleString()} in this place overall</div>
          ${r.place && r.place <= 5 ? '<div class="badge-row"><span class="badge warn">Rare here</span></div>' : ''}
        </div>
      </a>`;
  }

  function renderCompare() {
    const box = el('compareResults');
    if (!box) return;
    const place = placeState.currentPlace;
    if (!place || compareState.placeId !== place.id) {
      box.innerHTML = '<p class="muted-note">Compare two people\'s species lists for this place: what each has found that the other hasn\'t, what they share, and which of the place\'s species neither has seen yet. Pick names here or use "Compare" on the Top Observers tab.</p>';
      return;
    }
    if (compareState.running) { box.innerHTML = '<div class="empty-msg">Comparing…</div>'; return; }
    if (!compareState.listA || !compareState.listB) { box.innerHTML = ''; return; }
    const { a, b } = compareState;
    const sets = compareRows();
    const union = sets.union.length;
    const stats = [
      { label: `${a} species`, num: compareState.listA.length },
      { label: `${b} species`, num: compareState.listB.length },
      { label: 'Seen by both', num: sets.both.length },
      { label: `Only ${a}`, num: sets.onlyA.length },
      { label: `Only ${b}`, num: sets.onlyB.length },
      { label: 'Overlap (shared ÷ combined)', num: pct(sets.both.length, union) },
      { label: 'Combined species', num: union },
      { label: 'Place species neither has', num: sets.neither.length },
    ];
    // Group table: what each person has per group, and how much of the place's list that covers.
    const groups = new Map();
    const bump = (taxon, key) => { const g = groupLabel(iconicOf(taxon)); const row = groups.get(g) || { a: 0, b: 0, both: 0, place: 0 }; row[key]++; groups.set(g, row); };
    compareState.listA.forEach((e) => bump(e.taxon, 'a'));
    compareState.listB.forEach((e) => bump(e.taxon, 'b'));
    sets.both.forEach((e) => bump(e.taxon, 'both'));
    placeState.speciesList.filter((e) => isSpeciesRank(e.taxon)).forEach((e) => bump(e.taxon, 'place'));
    const groupRows = [...groups.entries()].filter(([, r]) => r.a || r.b).sort((x, y) => (y[1].a + y[1].b) - (x[1].a + x[1].b));
    const views = [
      { key: 'onlyA', label: `Only ${a}`, n: sets.onlyA.length },
      { key: 'onlyB', label: `Only ${b}`, n: sets.onlyB.length },
      { key: 'both', label: 'Both', n: sets.both.length },
      { key: 'neither', label: 'Neither yet', n: sets.neither.length },
    ];
    const filterText = el('placeFilterInput').value;
    const items = sets[compareState.view].filter((r) => matchesFilter(r.taxon, filterText));
    const controls = placeState.listControls.compare;
    const { pageItems, totalPages, totalCount } = paginateAndSort(items, controls, {
      nameFn: (r) => taxonName(r.taxon).toLowerCase(),
      countFn: (r) => (compareState.view === 'neither' ? r.place : r.a + r.b),
      rarityFn: (r) => r.place || 1e12,
    });
    const ids = [...new Set(items.map((r) => r.taxonId))];
    const linkScope = { place_id: place.id };
    if (compareState.view === 'onlyA') linkScope.user_id = a;
    else if (compareState.view === 'onlyB') linkScope.user_id = b;
    else if (compareState.view === 'both') linkScope.user_id = `${a},${b}`;
    const viewLink = ids.length && compareState.view !== 'neither'
      ? `<div class="notable-link-row"><a class="secondary" href="${escapeHtml(inatTaxaUrl(linkScope, ids))}" target="_blank" rel="noopener">View these on iNaturalist${ids.length > MAX_LINK_TAXA ? ` (first ${MAX_LINK_TAXA.toLocaleString()})` : ''} ↗</a></div>` : '';
    box.innerHTML = `
      <div class="stat-grid" style="margin-top:12px;">${stats.map((s) => `<div class="stat-card"><div class="num">${typeof s.num === 'number' ? s.num.toLocaleString() : s.num}</div><div class="label">${escapeHtml(s.label)}</div></div>`).join('')}</div>
      <details class="group-breakdown"><summary>By group</summary><div class="table-scroll"><table class="compare-table">
        <thead><tr><th>Group</th><th>${escapeHtml(a)}</th><th>${escapeHtml(b)}</th><th>Both</th><th>In place</th></tr></thead>
        <tbody>${groupRows.map(([g, r]) => `<tr><td>${escapeHtml(g)}</td><td>${r.a.toLocaleString()}</td><td>${r.b.toLocaleString()}</td><td>${r.both.toLocaleString()}</td><td>${r.place.toLocaleString()}</td></tr>`).join('')}</tbody>
      </table></div></details>
      <div class="chip-row" role="tablist">${views.map((v) => `<button class="chip${v.key === compareState.view ? ' active' : ''}" data-compare-view="${v.key}" role="tab" aria-selected="${v.key === compareState.view}">${escapeHtml(v.label)} · ${v.n.toLocaleString()}</button>`).join('')}</div>
      ${listControlsHtml('place', 'compare', COMPARE_SORT_OPTIONS, controls)}
      <div class="report-row" style="margin-top:0;margin-bottom:12px;"><button class="secondary" id="compareCsvBtn">Download comparison (CSV)</button></div>
      ${viewLink}
      ${totalCount ? `<div class="card-list">${pageItems.map(compareCardHtml).join('')}</div>${paginationHtml('place', 'compare', totalPages, totalCount, controls)}` : '<div class="empty-msg">No species in this view.</div>'}`;
  }

  function downloadCompareCsv() {
    const place = placeState.currentPlace;
    const { a, b } = compareState;
    const sets = compareRows();
    const label = { onlyA: `Only ${a}`, onlyB: `Only ${b}`, both: 'Both', neither: 'Neither' };
    const rows = [['Category', 'Common name', 'Scientific name', 'Group', `${a} observations`, `${b} observations`, 'Observations in place', 'Taxon ID']];
    for (const key of ['onlyA', 'onlyB', 'both', 'neither']) {
      for (const r of sets[key]) rows.push([label[key], r.taxon.preferred_common_name || '', r.taxon.name, groupLabel(iconicOf(r.taxon)), r.a, r.b, r.place, r.taxonId]);
    }
    downloadFile(`compare-${slugify(a)}-${slugify(b)}-${slugify(place.display_name || place.name)}.csv`, '﻿' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n') + '\r\n', 'text/csv;charset=utf-8');
  }

  document.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-compare-view]');
    if (chip) { compareState.view = chip.dataset.compareView; placeState.listControls.compare.page = 1; renderCompare(); return; }
    if (e.target.closest('#compareCsvBtn')) { downloadCompareCsv(); return; }
    if (e.target.closest('#observersRetry')) { loadObservers(true); return; }
    const setBtn = e.target.closest('[data-compare-set]');
    if (setBtn) {
      el(setBtn.dataset.compareSet === 'A' ? 'compareA' : 'compareB').value = setBtn.dataset.login;
      if (el('compareA').value.trim() && el('compareB').value.trim()) {
        document.querySelector('.place-tab-btn[data-place-tab="compare"]').click();
        runCompare();
      } else {
        setBtn.textContent = 'Added ✓ — now pick the other';
      }
    }
  });
  document.addEventListener('change', (e) => {
    if (e.target.id === 'observersOrder') { observersState.order = e.target.value; loadObservers(true); }
  });
  el('compareBtn').addEventListener('click', runCompare);
  el('compareSwapBtn').addEventListener('click', () => {
    const a = el('compareA').value; el('compareA').value = el('compareB').value; el('compareB').value = a;
    if (compareState.listA && compareState.listB) {
      Object.assign(compareState, { a: compareState.b, b: compareState.a, listA: compareState.listB, listB: compareState.listA,
        view: { onlyA: 'onlyB', onlyB: 'onlyA' }[compareState.view] || compareState.view });
      renderCompare();
    }
  });
  for (const id of ['compareA', 'compareB']) {
    el(id).addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.defaultPrevented) runCompare(); });
  }
  try {
    const pair = JSON.parse(localStorage.getItem('inat_compare_pair') || 'null');
    if (Array.isArray(pair)) { el('compareA').value = pair[0] || ''; el('compareB').value = pair[1] || ''; }
  } catch {}

  function setStatus(text) { el('statusLine').textContent = text; }
  function setProgress(fraction) {
    const track = el('progressTrack');
    if (fraction == null) { track.classList.remove('active'); return; }
    track.classList.add('active');
    el('progressFill').style.width = `${Math.min(100, Math.round(fraction * 100))}%`;
  }

  // mode: 'load' (use cache if present, else full fetch), 'diff' (incremental sync since last
  // visit, falling back to a full fetch if this user was never cached), or 'full' (wipe the
  // cache for this user and redownload everything, e.g. to reconcile upstream deletions).
  async function loadUser(username, mode) {
    const myGen = ++currentGeneration;
    el('loadBtn').disabled = true;
    el('stopBtn').disabled = false;
    el('results').style.display = 'none';
    for (const tab of Object.keys(state.listControls)) state.listControls[tab].page = 1; // keep sort/page-size prefs, reset position
    state.verifyResults = {};
    state.verifyProgress = { done: 0, total: 0, confirmed: 0 };
    setVerifyStatusLine('');

    try {
      setStatus(dbBlockedMessage || "Opening saved data...");
      const db = await dbPromise;
      const usernameKey = username.toLowerCase();
      const syncStartedAt = new Date().toISOString();
      const meta = mode === 'full' ? undefined : await idbGet(db, 'user_meta', usernameKey);
      let observations = null;
      let syncSummary = null;

      if (mode === 'full') {
        setStatus('Clearing cached data for this user...');
        await deleteObservationsForUser(db, usernameKey);
      }

      if (mode === 'load' && meta) {
        observations = await getObservationsForUser(db, usernameKey);
        syncSummary = `Loaded ${observations.length} observations from local cache (last synced ${new Date(meta.lastSyncAt).toLocaleString()}). Click Refresh to check for updates.`;
        setStatus(syncSummary);
      } else if (mode === 'diff' && meta) {
        setStatus('Checking for new and edited observations since last sync...');
        setProgress(0);
        const touched = await fetchObservationDiff(username, myGen, db, meta.lastSyncAt, (found) => {
          setStatus(`Checking for updates: ${found} added/edited observation${found === 1 ? '' : 's'} found so far...`);
        });
        if (myGen !== currentGeneration) return;
        observations = await getObservationsForUser(db, usernameKey);
        await idbPut(db, 'user_meta', { username: usernameKey, lastSyncAt: syncStartedAt, count: observations.length });
        setProgress(null);
        syncSummary = `Synced — ${touched.length} observation${touched.length === 1 ? '' : 's'} added or updated. ${observations.length} total for ${username}.`;
      } else {
        setStatus('Fetching observations...');
        setProgress(0);
        observations = await fetchAllObservations(username, myGen, db, (loaded, total) => {
          setStatus(`Fetched ${loaded} of ~${total} observations...`);
          setProgress(total ? loaded / total : 0);
        });
        if (myGen === currentGeneration) {
          await idbPut(db, 'user_meta', { username: usernameKey, lastSyncAt: syncStartedAt, count: observations.length });
        }
      }

      if (myGen !== currentGeneration) return;
      if (!observations.length) { setStatus('No observations found for this user.'); setProgress(null); return; }

      const placeIds = new Set();
      for (const obs of observations) for (const pid of (obs.place_ids || [])) placeIds.add(pid);

      // Show everything that's already known straight away; place names that aren't cached yet
      // are fetched afterwards and the page fills in, instead of waiting behind a blank screen.
      let placeCache = await loadCachedPlaces();
      const missingPlaces = Array.from(placeIds).filter((id) => !placeCache[id]);
      if (myGen !== currentGeneration) return;
      state.currentUsername = username;
      state.observations = observations;
      state.lifers = buildLifers(observations);
      state.notable = identifyNotable(observations);
      const applyPlaces = (cache) => {
        state.placeCache = cache;
        state.placeFirsts = buildPersonalPlaceFirsts(observations, cache);
      };
      applyPlaces(placeCache);
      await loadTaxonInfoCache();
      if (myGen !== currentGeneration) return;
      el('results').style.display = '';
      renderAll();

      if (missingPlaces.length) {
        setStatus(`Showing what's cached; resolving ${missingPlaces.length.toLocaleString()} place name${missingPlaces.length === 1 ? '' : 's'} (country/state/county)...`);
        placeCache = await fetchPlaces(missingPlaces, myGen, (done, total) => {
          if (total) { setStatus(`Resolving places: ${done}/${total}...`); setProgress(done / total); }
        }, placeCache);
        if (myGen !== currentGeneration) return;
        applyPlaces(placeCache);
        renderAll();
      }
      setProgress(null);
      setStatus(syncSummary || `Done. Loaded ${observations.length} observations for ${username}.`);

      // Both background jobs share the throttled request queue, so they interleave politely.
      startAutoVerification(myGen);
      enrichTaxa('user', state.notable.filter((c) => isSpeciesRank(c.obs.taxon)).map((c) => c.obs.taxon.id), userGenCheck(myGen), () => scheduleNotableRerender('user'))
        .then(() => { if (myGen === currentGeneration) refreshGbifForLoaded(); });
    } catch (err) {
      if (myGen !== currentGeneration) return;
      setProgress(null);
      setStatus(`Error: ${err.message}`);
    } finally {
      if (myGen === currentGeneration) {
        el('loadBtn').disabled = false;
        el('stopBtn').disabled = true;
      }
    }
  }

  function setPlaceStatus(text) { el('placeStatusLine').textContent = text; }
  function setPlaceProgress(fraction) {
    const track = el('placeProgressTrack');
    if (fraction == null) { track.classList.remove('active'); return; }
    track.classList.add('active');
    el('placeProgressFill').style.width = `${Math.min(100, Math.round(fraction * 100))}%`;
  }

  // mode: 'load' (use cache if present, else full fetch), 'refresh' (re-fetch the species list
  // fresh — species_counts has no incremental "since" filter, so unlike user mode this can't be a
  // true diff — while keeping cached "first found" lookups, since those facts rarely change), or
  // 'full' (wipe all cached data for this place, including first-found lookups, and start over).
  async function loadPlace(place, mode) {
    const myGen = ++currentPlaceGeneration;
    const isCancelled = placeGenCheck(myGen);
    el('placeLoadBtn').disabled = true;
    el('placeRefreshBtn').disabled = true;
    el('placeFullResyncBtn').disabled = true;
    el('placeStopBtn').disabled = false;
    el('placeResults').style.display = 'none';
    for (const tab of Object.keys(placeState.listControls)) placeState.listControls[tab].page = 1;
    placeState.recordResults = {};
    setPlaceStatus('');

    try {
      setPlaceStatus(dbBlockedMessage || "Opening saved data...");
      const db = await dbPromise;
      const placeId = place.id;
      const syncStartedAt = new Date().toISOString();
      let meta = mode === 'full' ? undefined : await idbGet(db, 'place_search_meta', placeId);
      if (mode === 'load' && await ensureStarterPlace(placeId, meta, setPlaceStatus)) {
        if (myGen !== currentPlaceGeneration) return;
        meta = await idbGet(db, 'place_search_meta', placeId);
      }
      let speciesList = null;
      let syncSummary = null;

      if (mode === 'full') {
        setPlaceStatus('Clearing cached data for this place...');
        await deleteSpeciesForPlace(db, placeId);
        await deleteRecordsForPlace(db, placeId);
      }

      if (mode === 'load' && meta) {
        speciesList = await getSpeciesForPlace(db, placeId);
        syncSummary = `Loaded ${speciesList.length} species from local cache (last synced ${new Date(meta.lastSyncAt).toLocaleString()}). Click Refresh to check for updates.`;
        setPlaceStatus(syncSummary);
      } else {
        setPlaceStatus(`Fetching species observed in ${place.display_name || place.name}...`);
        setPlaceProgress(0);
        speciesList = await fetchAllSpeciesCounts(placeId, isCancelled, (loaded, total) => {
          setPlaceStatus(`Fetched ${loaded} of ~${total} species...`);
          setPlaceProgress(total ? loaded / total : 0);
        });
        if (myGen !== currentPlaceGeneration) return;
        // Overwrite, not merge, and only once the new list arrived whole, so a failed refresh keeps the old one.
        if (mode === 'refresh') await deleteSpeciesForPlace(db, placeId);
        await putSpeciesBatch(db, placeId, speciesList);
        syncSummary = `Synced — ${speciesList.length} species found in ${place.display_name || place.name}.`;
      }

      if (myGen !== currentPlaceGeneration) return;
      if (!speciesList.length) { setPlaceStatus('No species found for this place.'); setPlaceProgress(null); return; }

      setPlaceStatus('Fetching total observation count...');
      const totalObservations = await fetchPlaceTotalObservations(placeId, isCancelled);
      if (myGen !== currentPlaceGeneration) return;

      await idbPut(db, 'place_search_meta', { placeId, placeName: place.name, displayName: place.display_name || place.name, adminLevel: place.admin_level, lastSyncAt: syncStartedAt, count: speciesList.length });

      const cachedRecords = await getRecordsForPlace(db, placeId);
      const recordMap = {};
      for (const r of cachedRecords) recordMap[r.key] = r;

      setPlaceProgress(null);
      placeState.currentPlace = place;
      placeState.speciesList = speciesList;
      placeState.totalObservations = totalObservations;
      placeState.recordResults = recordMap;
      await loadTaxonInfoCache();
      if (myGen !== currentPlaceGeneration) return;

      setPlaceStatus(syncSummary || `Done. Loaded ${speciesList.length} species for ${place.display_name || place.name}.`);
      el('placeResults').style.display = '';
      renderPlaceAll();

      enrichTaxa('place', speciesList.filter((e) => isSpeciesRank(e.taxon)).map((e) => e.taxonId), isCancelled, () => scheduleNotableRerender('place'))
        .then(() => { if (!isCancelled()) refreshGbifForLoaded(); });
    } catch (err) {
      if (myGen !== currentPlaceGeneration) return;
      setPlaceProgress(null);
      setPlaceStatus(`Error: ${err.message}`);
    } finally {
      if (myGen === currentPlaceGeneration) {
        el('placeLoadBtn').disabled = false;
        el('placeRefreshBtn').disabled = false;
        el('placeFullResyncBtn').disabled = false;
        el('placeStopBtn').disabled = true;
      }
    }
  }

  el('loadBtn').addEventListener('click', () => {
    const username = el('username').value.trim();
    if (!username) return;
    try { localStorage.setItem('inat_last_username', username); } catch {}
    loadUser(username, 'load');
  });

  el('refreshBtn').addEventListener('click', () => {
    const username = el('username').value.trim();
    if (!username) return;
    loadUser(username, 'diff');
  });

  el('fullResyncBtn').addEventListener('click', () => {
    const username = el('username').value.trim();
    if (!username) return;
    loadUser(username, 'full');
  });

  el('stopBtn').addEventListener('click', () => {
    currentGeneration++; // invalidates any in-flight fetch/verification loop
    setStatus('Stopped.');
    setProgress(null);
    setVerifyStatusLine('');
    el('loadBtn').disabled = false;
    el('stopBtn').disabled = true;
  });

  el('username').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.defaultPrevented) return;
    userAc.close();
    el('loadBtn').click();
  });

  el('placeLoadBtn').addEventListener('click', () => {
    if (!pendingPlace) return;
    loadPlace(pendingPlace, 'load');
  });

  el('placeRefreshBtn').addEventListener('click', () => {
    if (!pendingPlace) return;
    loadPlace(pendingPlace, 'refresh');
  });

  el('placeFullResyncBtn').addEventListener('click', () => {
    if (!pendingPlace) return;
    loadPlace(pendingPlace, 'full');
  });

  el('placeStopBtn').addEventListener('click', () => {
    currentPlaceGeneration++; // invalidates any in-flight fetch/verification loop
    setPlaceStatus('Stopped.');
    setPlaceProgress(null);
    updatePlaceActionButtons();
    el('placeStopBtn').disabled = true;
  });

  // Enter submits even if the user never clicked a dropdown suggestion — otherwise typing a
  // full, correct place name and hitting Enter (the obvious first thing to try) silently does
  // nothing, since Load stays disabled until a real place id is resolved. We resolve one here:
  // whatever's already in the dropdown, or — if Enter beat the debounce/network — a fresh lookup.
  el('placeQuery').addEventListener('keydown', async (e) => {
    if (e.key !== 'Enter' || e.defaultPrevented) return;
    if (pendingPlace) { placeAc.close(); el('placeLoadBtn').click(); return; }
    const query = el('placeQuery').value;
    if (!query.trim()) return;
    const shown = placeAc.items();
    placeAc.close();
    if (shown.length) {
      selectPlace(shown[0]);
      el('placeLoadBtn').click();
      return;
    }
    try {
      const results = await autocompletePlaces(query);
      if (!results.length || el('placeQuery').value !== query) return;
      selectPlace(results[0]);
      el('placeLoadBtn').click();
    } catch (err) { /* transient network error — leave the field as-is */ }
  });

  try {
    const last = localStorage.getItem('inat_last_username');
    if (last) el('username').value = last;
  } catch {}

  try {
    const lastPlace = localStorage.getItem('inat_last_place');
    if (lastPlace) {
      pendingPlace = JSON.parse(lastPlace);
      el('placeQuery').value = pendingPlace.display_name || pendingPlace.name;
      updatePlaceActionButtons();
    }
  } catch {}

  // ---------- Backup data file wiring ----------

  const backupButtons = ['exportBtn', 'shareBtn', 'importBtn', 'linkFileBtn', 'resumeAutoSaveBtn', 'unlinkFileBtn'];
  async function withBackupButtonsDisabled(fn) {
    backupButtons.forEach((id) => { el(id).disabled = true; });
    try { await fn(); } finally {
      backupButtons.forEach((id) => { el(id).disabled = false; });
      updateBackupUI();
    }
  }

  // "Choose what to export": one checkbox per cached user and searched place. Everything is
  // ticked by default; if every box stays ticked, the export is a full backup.
  async function renderExportChoices() {
    const box = el('exportChoices');
    box.textContent = 'Loading...';
    const { users, places } = await listBackupContents();
    if (!users.length && !places.length) { box.textContent = 'Nothing is cached yet.'; return; }
    const row = (attr, value, label) => `<label class="export-choice"><input type="checkbox" ${attr}="${escapeHtml(String(value))}" checked> ${escapeHtml(label)}</label>`;
    box.innerHTML = `
      <div class="export-choice-actions">
        <button type="button" class="secondary" data-export-all="1">Select all</button>
        <button type="button" class="secondary" data-export-all="0">Select none</button>
      </div>
      ${users.length ? `<div class="export-group"><div class="export-group-title">Users</div>${users.map((u) => row('data-export-user', u.username, `${u.username} (${u.count.toLocaleString()} observations)`)).join('')}</div>` : ''}
      ${places.length ? `<div class="export-group"><div class="export-group-title">Places</div>${places.map((p) => row('data-export-place', p.placeId, `${p.name} (${p.count.toLocaleString()} species)`)).join('')}</div>` : ''}`;
  }

  el('exportChooser').addEventListener('toggle', () => { if (el('exportChooser').open) renderExportChoices(); });
  el('exportChoices').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-export-all]');
    if (!btn) return;
    el('exportChoices').querySelectorAll('input[type="checkbox"]').forEach((cb) => { cb.checked = btn.dataset.exportAll === '1'; });
  });

  // Returns null (export everything) or { selection, label } for a partial export.
  function currentExportSelection() {
    if (!el('exportChooser').open) return null;
    const boxes = [...el('exportChoices').querySelectorAll('input[type="checkbox"]')];
    if (!boxes.length || boxes.every((cb) => cb.checked)) return null;
    const users = boxes.filter((cb) => cb.checked && cb.dataset.exportUser != null).map((cb) => cb.dataset.exportUser);
    const places = boxes.filter((cb) => cb.checked && cb.dataset.exportPlace != null).map((cb) => Number(cb.dataset.exportPlace));
    const names = [...users, ...boxes.filter((cb) => cb.checked && cb.dataset.exportPlace != null).map((cb) => cb.parentElement.textContent.trim().replace(/\s*\(.*\)$/, ''))];
    return { selection: { users: new Set(users), places: new Set(places) }, label: names.length === 1 ? names[0] : (names.length ? 'selection' : '') };
  }

  el('exportBtn').addEventListener('click', () => withBackupButtonsDisabled(async () => {
    const chosen = currentExportSelection();
    if (chosen && !chosen.selection.users.size && !chosen.selection.places.size) { setBackupStatus('Nothing selected to export.'); return; }
    setBackupStatus('Preparing backup file...');
    try {
      const started = performance.now();
      const summary = await exportBackupDownload(chosen && chosen.selection, chosen && chosen.label, shareExtras());
      setBackupStatus(`Exported ${summarizeBackup(summary)}${summary.savedTo ? ` to ${summary.savedTo}` : ''} in ${((performance.now() - started) / 1000).toFixed(1)}s.`);
    } catch (err) { setBackupStatus(err && err.name === 'AbortError' ? 'Export cancelled.' : `Export failed: ${err.message}`); }
  }));

  el('importBtn').addEventListener('click', () => el('importFileInput').click());

  function shareExtras() {
    const sharedBy = el('exportSharedBy').value.trim();
    const note = el('exportNote').value.trim();
    try { localStorage.setItem('inat_share_name', sharedBy); } catch {}
    return { sharedBy, note };
  }
  try { el('exportSharedBy').value = localStorage.getItem('inat_share_name') || ''; } catch {}

  // Share… sends the file to another app (phones, and desktop browsers with the share sheet).
  const canShareFiles = (() => {
    try { return !!(navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.zip', { type: 'application/zip' })] })); } catch { return false; }
  })();
  if (canShareFiles) el('shareBtn').style.display = '';
  el('shareBtn').addEventListener('click', () => withBackupButtonsDisabled(async () => {
    const chosen = currentExportSelection();
    if (chosen && !chosen.selection.users.size && !chosen.selection.places.size) { setBackupStatus('Nothing selected to share.'); return; }
    setBackupStatus('Preparing file to share...');
    try {
      const extras = shareExtras();
      const { blob, summary } = await buildBackup(chosen && chosen.selection, 'zip', extras);
      const file = new File([blob], backupFileName(chosen && chosen.label), { type: blob.type || 'application/zip' });
      await navigator.share({ files: [file], title: 'iNaturalist Highlights data', text: extras.note || 'Open iNaturalist Highlights and use "Import from file" to load this.' });
      setBackupStatus(`Shared ${summarizeBackup(summary)}.`);
    } catch (err) {
      setBackupStatus(err && err.name === 'AbortError' ? 'Sharing cancelled.' : `Share failed: ${err.message}`);
    }
  }));


  // ---------- Cloud backup: OneDrive, Google Drive, Dropbox ----------
  // A static GitHub Pages site can't keep a secret, so each provider uses its public-client
  // sign-in (OAuth with PKCE for OneDrive and Dropbox, Google's browser token flow), with client
  // IDs from shared/cloud.json. A provider without a client ID stays hidden. iCloud and Box have
  // no browser API that works without a server; they're covered by synced folders and the share
  // sheet (see the help text in the panel). Tokens stay in this browser's localStorage.
  const CLOUD_REDIRECT = new URL('cloud-callback.html', location.href).href.replace(/[?#].*$/, '');
  const cloudFileName = () => (canZip ? 'inat-highlights-backup.zip' : 'inat-highlights-backup.json');
  const CLOUD_AUTO_DELAY_MS = 60000;
  let siteCloudConfig = {}; // optional defaults from shared/cloud.json
  let userCloudConfig = {}; // this browser's own setup (from the wizard or an imported backup)
  let cloudAvailable = false;
  const cloudCfg = (id) => {
    const own = userCloudConfig[id], site = siteCloudConfig[id];
    if (own && own.clientId) return own;
    if (site && site.clientId) return site;
    return null;
  };
  // Only client IDs travel in backup files: they identify the app registration, aren't secret,
  // and let another device (or a friend on this same site) connect without redoing the wizard.
  // Sign-in tokens never leave this browser.
  const CLOUD_ID_PATTERNS = {
    onedrive: /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    gdrive: /^[0-9a-z-]+\.apps\.googleusercontent\.com$/i,
    dropbox: /^[a-z0-9]{8,32}$/i,
  };
  function sanitizeCloudSetup(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object') return out;
    for (const id of Object.keys(CLOUD_ID_PATTERNS)) {
      const c = raw[id];
      if (!c || typeof c.clientId !== 'string') continue;
      const clientId = c.clientId.trim();
      if (!CLOUD_ID_PATTERNS[id].test(clientId)) continue;
      out[id] = { clientId, ...(id === 'onedrive' ? { tenant: /^[\w.-]{1,64}$/.test(c.tenant || '') ? c.tenant : 'common' } : {}), setupAt: typeof c.setupAt === 'string' ? c.setupAt : null };
    }
    return out;
  }
  function cloudSetupForBackup() {
    const setup = sanitizeCloudSetup(userCloudConfig);
    return Object.keys(setup).length ? { cloudSetup: setup } : {};
  }
  async function saveUserCloudConfig() {
    await settingsSet('cloudClients', sanitizeCloudSetup(userCloudConfig));
    scheduleAutoSave(); // linked files and cloud backups pick up the new setup
  }
  const cloudBusy = {}; // id -> 'connecting' | 'saving' | 'loading'
  let cloudAuthCancel = null;

  const b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  async function pkcePair() {
    const verifier = b64url(crypto.getRandomValues(new Uint8Array(32)));
    const challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
    return { verifier, challenge };
  }
  function cloudGet(id) { try { return JSON.parse(localStorage.getItem(`nd_cloud_${id}`) || 'null') || {}; } catch { return {}; } }
  function cloudSet(id, rec) { try { if (rec) localStorage.setItem(`nd_cloud_${id}`, JSON.stringify(rec)); else localStorage.removeItem(`nd_cloud_${id}`); } catch {} }
  const cloudConnected = (rec) => !!(rec && (rec.access || rec.refresh) && !rec.needsReconnect);

  async function cloudJson(r, what) {
    if (r.ok) return r.json();
    let msg = '';
    try { const j = await r.json(); msg = (j.error && (j.error.message || j.error_summary || j.error)) || j.error_description || j.error_summary || ''; } catch {}
    throw new Error(`${what} failed (${r.status}${msg ? `: ${typeof msg === 'string' ? msg : JSON.stringify(msg)}` : ''})`);
  }

  const CLOUD_PROVIDERS = {
    onedrive: {
      name: 'OneDrive',
      where: 'OneDrive › Apps › (this app’s folder)',
      scope: 'Files.ReadWrite.AppFolder User.Read offline_access',
      authUrl(cfg, pk, state) {
        return `https://login.microsoftonline.com/${encodeURIComponent(cfg.tenant || 'common')}/oauth2/v2.0/authorize?` + new URLSearchParams({
          client_id: cfg.clientId, response_type: 'code', redirect_uri: CLOUD_REDIRECT, scope: this.scope,
          code_challenge: pk.challenge, code_challenge_method: 'S256', state, prompt: 'select_account', response_mode: 'query',
        });
      },
      tokenUrl: (cfg) => `https://login.microsoftonline.com/${encodeURIComponent(cfg.tenant || 'common')}/oauth2/v2.0/token`,
      tokenExtra() { return { scope: this.scope }; },
      async account(api) { const j = await cloudJson(await api('https://graph.microsoft.com/v1.0/me'), 'Reading your account'); return j.userPrincipalName || j.mail || j.displayName || ''; },
      itemUrl: () => `https://graph.microsoft.com/v1.0/me/drive/special/approot:/${encodeURIComponent(cloudFileName())}`,
      async info(api) {
        const r = await api(this.itemUrl());
        if (r.status === 404) return null;
        const j = await cloudJson(r, 'Checking the backup');
        return { modified: Date.parse(j.lastModifiedDateTime) || 0, size: j.size || 0, downloadUrl: j['@microsoft.graph.downloadUrl'] };
      },
      async upload(api, blob) {
        // Simple upload handles up to 250 MB; larger files go through an upload session.
        if (blob.size <= 200 * 1024 * 1024) {
          const j = await cloudJson(await api(`${this.itemUrl()}:/content`, { method: 'PUT', headers: { 'Content-Type': blob.type || 'application/octet-stream' }, body: blob }), 'Uploading');
          return { modified: Date.parse(j.lastModifiedDateTime) || Date.now() };
        }
        const s = await cloudJson(await api(`${this.itemUrl()}:/createUploadSession`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ item: { '@microsoft.graph.conflictBehavior': 'replace' } }) }), 'Starting the upload');
        const chunk = 10 * 320 * 1024;
        let j = null;
        for (let start = 0; start < blob.size; start += chunk) {
          const end = Math.min(blob.size, start + chunk);
          const r = await fetch(s.uploadUrl, { method: 'PUT', headers: { 'Content-Range': `bytes ${start}-${end - 1}/${blob.size}` }, body: blob.slice(start, end) });
          if (!r.ok) await cloudJson(r, 'Uploading');
          if (end === blob.size) j = await r.json();
        }
        return { modified: Date.parse(j && j.lastModifiedDateTime) || Date.now() };
      },
      async download(api) {
        const info = await this.info(api);
        if (!info) return null;
        const r = await fetch(info.downloadUrl);
        if (!r.ok) throw new Error(`Downloading failed (${r.status})`);
        return { blob: await r.blob(), modified: info.modified };
      },
    },

    gdrive: {
      name: 'Google Drive',
      where: 'Google Drive › My Drive',
      implicit: true, // Google's browser flow: no refresh token, so sign-in lasts about an hour
      authUrl(cfg, pk, state, hint) {
        return 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
          client_id: cfg.clientId, redirect_uri: CLOUD_REDIRECT, response_type: 'token', state,
          scope: 'https://www.googleapis.com/auth/drive.file', include_granted_scopes: 'true',
          ...(hint ? { login_hint: hint } : { prompt: 'select_account' }),
        });
      },
      async account(api) { const j = await cloudJson(await api('https://www.googleapis.com/drive/v3/about?fields=user(emailAddress,displayName)'), 'Reading your account'); return (j.user && (j.user.emailAddress || j.user.displayName)) || ''; },
      async find(api) {
        const q = encodeURIComponent(`name='${cloudFileName()}' and trashed=false`);
        const j = await cloudJson(await api(`https://www.googleapis.com/drive/v3/files?q=${q}&spaces=drive&orderBy=modifiedTime%20desc&pageSize=1&fields=files(id,modifiedTime,size)`), 'Checking the backup');
        const f = j.files && j.files[0];
        return f ? { id: f.id, modified: Date.parse(f.modifiedTime) || 0, size: Number(f.size) || 0 } : null;
      },
      info(api) { return this.find(api); },
      async upload(api, blob) {
        const existing = await this.find(api);
        let r;
        if (existing) {
          r = await api(`https://www.googleapis.com/upload/drive/v3/files/${existing.id}?uploadType=media&fields=id,modifiedTime`, { method: 'PATCH', headers: { 'Content-Type': blob.type || 'application/octet-stream' }, body: blob });
        } else {
          const boundary = `nd${Date.now().toString(36)}`;
          const meta = JSON.stringify({ name: cloudFileName(), mimeType: blob.type || 'application/octet-stream', description: 'iNaturalist Highlights backup (Louisiana Field Guides)' });
          const body = new Blob([`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: ${blob.type || 'application/octet-stream'}\r\n\r\n`, blob, `\r\n--${boundary}--`]);
          r = await api('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,modifiedTime', { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${boundary}` }, body });
        }
        const j = await cloudJson(r, 'Uploading');
        return { modified: Date.parse(j.modifiedTime) || Date.now() };
      },
      async download(api) {
        const f = await this.find(api);
        if (!f) return null;
        const r = await api(`https://www.googleapis.com/drive/v3/files/${f.id}?alt=media`);
        if (!r.ok) await cloudJson(r, 'Downloading');
        return { blob: await r.blob(), modified: f.modified };
      },
    },

    dropbox: {
      name: 'Dropbox',
      where: 'Dropbox › Apps › (this app’s folder)',
      authUrl(cfg, pk, state) {
        return 'https://www.dropbox.com/oauth2/authorize?' + new URLSearchParams({
          client_id: cfg.clientId, response_type: 'code', redirect_uri: CLOUD_REDIRECT, state,
          code_challenge: pk.challenge, code_challenge_method: 'S256', token_access_type: 'offline',
        });
      },
      tokenUrl: () => 'https://api.dropboxapi.com/oauth2/token',
      tokenExtra: () => ({}),
      async account(api) { const j = await cloudJson(await api('https://api.dropboxapi.com/2/users/get_current_account', { method: 'POST' }), 'Reading your account'); return j.email || (j.name && j.name.display_name) || ''; },
      async info(api) {
        const r = await api('https://api.dropboxapi.com/2/files/get_metadata', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: `/${cloudFileName()}` }) });
        if (r.status === 409) return null; // path/not_found
        const j = await cloudJson(r, 'Checking the backup');
        return { modified: Date.parse(j.server_modified) || 0, size: j.size || 0 };
      },
      async upload(api, blob) {
        const arg = { path: `/${cloudFileName()}`, mode: 'overwrite', mute: true };
        if (blob.size <= 140 * 1024 * 1024) {
          const j = await cloudJson(await api('https://content.dropboxapi.com/2/files/upload', { method: 'POST', headers: { 'Content-Type': 'application/octet-stream', 'Dropbox-API-Arg': JSON.stringify(arg) }, body: blob }), 'Uploading');
          return { modified: Date.parse(j.server_modified) || Date.now() };
        }
        const chunk = 100 * 1024 * 1024;
        const s = await cloudJson(await api('https://content.dropboxapi.com/2/files/upload_session/start', { method: 'POST', headers: { 'Content-Type': 'application/octet-stream', 'Dropbox-API-Arg': JSON.stringify({ close: false }) }, body: blob.slice(0, chunk) }), 'Uploading');
        let offset = chunk;
        for (; offset + chunk < blob.size; offset += chunk) {
          const r = await api('https://content.dropboxapi.com/2/files/upload_session/append_v2', { method: 'POST', headers: { 'Content-Type': 'application/octet-stream', 'Dropbox-API-Arg': JSON.stringify({ cursor: { session_id: s.session_id, offset }, close: false }) }, body: blob.slice(offset, offset + chunk) });
          if (!r.ok) await cloudJson(r, 'Uploading');
        }
        const j = await cloudJson(await api('https://content.dropboxapi.com/2/files/upload_session/finish', { method: 'POST', headers: { 'Content-Type': 'application/octet-stream', 'Dropbox-API-Arg': JSON.stringify({ cursor: { session_id: s.session_id, offset }, commit: arg }) }, body: blob.slice(offset) }), 'Uploading');
        return { modified: Date.parse(j.server_modified) || Date.now() };
      },
      async download(api) {
        const r = await api('https://content.dropboxapi.com/2/files/download', { method: 'POST', headers: { 'Dropbox-API-Arg': JSON.stringify({ path: `/${cloudFileName()}` }) } });
        if (r.status === 409) return null;
        if (!r.ok) await cloudJson(r, 'Downloading');
        let modified = 0;
        try { modified = Date.parse(JSON.parse(r.headers.get('Dropbox-API-Result') || '{}').server_modified) || 0; } catch {}
        return { blob: await r.blob(), modified };
      },
    },
  };

  const cloudIds = () => Object.keys(CLOUD_PROVIDERS).filter((id) => cloudCfg(id));

  // Opens the sign-in pop-up and waits for cloud-callback.html to hand back its URL. The window
  // is opened before any await so pop-up blockers (Safari especially) see the click.
  function authPopup(win, url) {
    return new Promise((resolve, reject) => {
      try { localStorage.removeItem('nd_cloud_auth'); } catch {}
      let done = false, bc = null;
      const cleanup = () => {
        done = true; clearInterval(timer); clearTimeout(giveUp); cloudAuthCancel = null;
        window.removeEventListener('message', onMsg); window.removeEventListener('storage', onStorage);
        try { bc && bc.close(); } catch {}
        try { localStorage.removeItem('nd_cloud_auth'); } catch {}
      };
      const finish = (href) => { if (done) return; cleanup(); try { win.close(); } catch {} resolve(new URL(href)); };
      const fail = (msg) => { if (done) return; cleanup(); try { win.close(); } catch {} reject(new Error(msg)); };
      const onMsg = (e) => { if (e.origin === location.origin && e.data && e.data.type === 'nd-cloud-auth') finish(e.data.url); };
      const onStorage = (e) => { if (e.key === 'nd_cloud_auth' && e.newValue) { try { finish(JSON.parse(e.newValue).url); } catch {} } };
      window.addEventListener('message', onMsg);
      window.addEventListener('storage', onStorage);
      try { bc = new BroadcastChannel('nd-cloud-auth'); bc.onmessage = (e) => onMsg({ origin: location.origin, data: e.data }); } catch {}
      // Some sign-in pages cut the link to this window, so "closed" can't be trusted to mean the
      // person gave up; keep listening for a few minutes, with a Cancel button in the panel.
      const timer = setInterval(() => {
        try { const v = localStorage.getItem('nd_cloud_auth'); if (v) finish(JSON.parse(v).url); } catch {}
      }, 700);
      const giveUp = setTimeout(() => fail('Sign-in timed out.'), 5 * 60 * 1000);
      cloudAuthCancel = () => fail('Sign-in cancelled.');
      try { win.location.href = url; } catch { fail('Could not open the sign-in window.'); }
    });
  }

  async function cloudTokenRequest(id, params) {
    const p = CLOUD_PROVIDERS[id], cfg = cloudCfg(id);
    const r = await fetch(p.tokenUrl(cfg), {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ client_id: cfg.clientId, ...p.tokenExtra(), ...params }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.access_token) throw new Error(j.error_description || j.error || `Sign-in failed (${r.status})`);
    return { access: j.access_token, refresh: j.refresh_token || params.refresh_token || null, expiresAt: Date.now() + ((j.expires_in || 3600) - 60) * 1000 };
  }

  async function cloudConnect(id) {
    const p = CLOUD_PROVIDERS[id], cfg = cloudCfg(id);
    const win = window.open('', 'nd-cloud-auth', 'popup,width=520,height=700');
    if (!win) throw new Error('The sign-in window was blocked. Allow pop-ups for this site, then try again.');
    try { win.document.title = `Sign in to ${p.name}`; win.document.body.textContent = `Opening ${p.name} sign-in…`; } catch {}
    cloudBusy[id] = 'connecting'; renderCloud();
    try {
      const state = b64url(crypto.getRandomValues(new Uint8Array(16)));
      const pk = p.implicit ? null : await pkcePair();
      const prev = cloudGet(id);
      const back = await authPopup(win, p.authUrl(cfg, pk, state, prev.account));
      const params = p.implicit ? new URLSearchParams(back.hash.slice(1)) : back.searchParams;
      if (params.get('error')) throw new Error(params.get('error_description') || params.get('error'));
      if (params.get('state') !== state) throw new Error('The sign-in reply did not match this request. Please try again.');
      const tok = p.implicit
        ? { access: params.get('access_token'), refresh: null, expiresAt: Date.now() + ((Number(params.get('expires_in')) || 3600) - 60) * 1000 }
        : await cloudTokenRequest(id, { grant_type: 'authorization_code', code: params.get('code'), redirect_uri: CLOUD_REDIRECT, code_verifier: pk.verifier });
      cloudSet(id, { ...prev, ...tok, needsReconnect: false });
      const api = cloudApiFor(id);
      try { cloudSet(id, { ...cloudGet(id), account: await p.account(api) }); } catch {}
      setBackupStatus(`Connected to ${p.name}.`);
      await cloudCheckRemote(id);
    } finally {
      delete cloudBusy[id];
      renderCloud();
    }
  }

  async function cloudAccessToken(id) {
    const rec = cloudGet(id);
    if (rec.access && Date.now() < (rec.expiresAt || 0)) return rec.access;
    if (rec.refresh) {
      try {
        const t = await cloudTokenRequest(id, { grant_type: 'refresh_token', refresh_token: rec.refresh });
        cloudSet(id, { ...cloudGet(id), ...t });
        return t.access;
      } catch { /* refresh token expired or revoked */ }
    }
    if (rec.access || rec.refresh) cloudSet(id, { ...rec, access: null, refresh: null, needsReconnect: true });
    const err = new Error(`Sign in to ${CLOUD_PROVIDERS[id].name} again to continue.`);
    err.reconnect = true;
    throw err;
  }

  // fetch with the provider's token; a 401 forces one refresh and retry.
  function cloudApiFor(id) {
    return async function api(url, opts = {}) {
      for (let attempt = 0; ; attempt++) {
        const tok = await cloudAccessToken(id);
        const r = await fetch(url, { ...opts, headers: { ...(opts.headers || {}), Authorization: `Bearer ${tok}` } });
        if (r.status !== 401 || attempt) return r;
        cloudSet(id, { ...cloudGet(id), expiresAt: 0 });
      }
    };
  }

  async function cloudSave(id, auto) {
    const p = CLOUD_PROVIDERS[id];
    if (cloudBusy[id]) return;
    cloudBusy[id] = 'saving'; renderCloud();
    try {
      if (!auto) setBackupStatus(`Preparing backup for ${p.name}…`);
      const { blob, summary } = await buildBackup(null, canZip ? 'zip' : 'json');
      setBackupStatus(`${auto ? 'Auto-saving' : 'Uploading'} to ${p.name} (${formatBytes(blob.size)})…`);
      const res = await p.upload(cloudApiFor(id), blob);
      cloudSet(id, { ...cloudGet(id), lastSaved: res.modified || Date.now(), remoteModified: res.modified || Date.now() });
      setBackupStatus(`${auto ? 'Auto-saved' : 'Saved'} ${summarizeBackup(summary)} to ${p.name} at ${new Date().toLocaleTimeString()}.`);
    } catch (err) {
      setBackupStatus(`${auto ? 'Auto-save' : 'Saving'} to ${p.name} failed: ${err.message}`);
      if (!auto && !err.reconnect) throw err;
    } finally {
      delete cloudBusy[id];
      renderCloud();
    }
  }

  async function cloudLoad(id) {
    const p = CLOUD_PROVIDERS[id];
    cloudBusy[id] = 'loading'; renderCloud();
    try {
      setBackupStatus(`Downloading the backup from ${p.name}…`);
      const got = await p.download(cloudApiFor(id));
      if (!got) { setBackupStatus(`There's no backup in ${p.name} yet. Use "Save now" first.`); return; }
      cloudSet(id, { ...cloudGet(id), remoteModified: got.modified || 0, lastLoaded: got.modified || Date.now() });
      await showImportPreview(new File([got.blob], `${cloudFileName()} from ${p.name}`, { type: got.blob.type || 'application/zip' }));
    } catch (err) {
      setBackupStatus(`Loading from ${p.name} failed: ${err.message}`);
    } finally {
      delete cloudBusy[id];
      renderCloud();
    }
  }

  // Notices a backup saved from another device so the panel can offer to load it.
  async function cloudCheckRemote(id) {
    const rec = cloudGet(id);
    if (!cloudConnected(rec)) return;
    try {
      const info = await CLOUD_PROVIDERS[id].info(cloudApiFor(id));
      cloudSet(id, { ...cloudGet(id), remoteModified: info ? info.modified : 0, remoteSize: info ? info.size : 0 });
    } catch { /* offline, or needs reconnecting; renderCloud shows that */ }
    renderCloud();
  }

  let cloudAutoTimer = null;
  function scheduleCloudAutoSave() {
    if (importInProgress || cloudAutoTimer) return;
    if (!cloudIds().some((id) => cloudGet(id).auto && cloudConnected(cloudGet(id)))) return;
    cloudAutoTimer = setTimeout(async () => {
      cloudAutoTimer = null;
      for (const id of cloudIds()) {
        const rec = cloudGet(id);
        if (rec.auto && cloudConnected(rec)) await cloudSave(id, true);
      }
    }, CLOUD_AUTO_DELAY_MS);
  }

  const fmtWhen = (t) => (t ? new Date(t).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '');

  function renderCloud() {
    const box = el('cloudProviders');
    if (!box) return;
    el('cloudDirect').style.display = cloudAvailable ? '' : 'none';
    el('cloudUnavailable').style.display = cloudAvailable ? 'none' : '';
    box.innerHTML = Object.keys(CLOUD_PROVIDERS).map((id) => {
      const p = CLOUD_PROVIDERS[id], rec = cloudGet(id), busy = cloudBusy[id], cfg = cloudCfg(id);
      const on = !!cfg && cloudConnected(rec);
      const own = !!(userCloudConfig[id] && userCloudConfig[id].clientId);
      let status;
      if (!cfg) status = `Not set up yet. The setup guide walks you through a free ${p.name} app registration (about 5 minutes, once).`;
      else if (busy === 'connecting') status = 'Finish signing in in the pop-up window…';
      else if (busy === 'saving') status = 'Saving…';
      else if (busy === 'loading') status = 'Downloading…';
      else if (rec.needsReconnect) status = `Signed out${rec.account ? ` (${escapeHtml(rec.account)})` : ''}. Connect again to keep saving.`;
      else if (!on) status = `Set up${own ? '' : ' by this site'}. Not connected yet.`;
      else {
        const parts = [`Connected${rec.account ? ` as ${escapeHtml(rec.account)}` : ''}.`];
        if (rec.lastSaved) parts.push(`Last saved from here ${fmtWhen(rec.lastSaved)}.`);
        if (rec.remoteModified && rec.remoteModified > Math.max(rec.lastSaved || 0, rec.lastLoaded || 0) + 60000) parts.push(`<strong>A newer backup (${fmtWhen(rec.remoteModified)}) is in ${p.name}. Use Load backup to bring it in.</strong>`);
        else if (rec.remoteModified === 0) parts.push('No backup saved there yet.');
        status = parts.join(' ');
      }
      const btn = (action, label, cls = 'secondary') => `<button type="button" class="${cls}" data-cloud-action="${action}" data-cloud-id="${id}"${busy && action !== 'cancel' ? ' disabled' : ''}>${label}</button>`;
      let actions;
      if (!cfg) actions = btn('setup', `Set up ${p.name}`, '');
      else if (busy === 'connecting') actions = btn('cancel', 'Cancel');
      else if (on) actions = `${btn('save', 'Save now', '')}${btn('load', 'Load backup')}<label class="cloud-auto"><input type="checkbox" data-cloud-auto="${id}"${rec.auto ? ' checked' : ''}${busy ? ' disabled' : ''}> Auto-save</label>${btn('disconnect', 'Disconnect')}${btn('setup', 'Setup')}`;
      else actions = `${btn('connect', rec.needsReconnect ? 'Reconnect' : `Connect ${p.name}`, '')}${btn('setup', own ? 'Edit setup' : 'Setup')}`;
      return `<div class="cloud-provider" data-provider="${id}">
          <div class="cloud-provider-head"><strong>${p.name}</strong><span class="cloud-where">${escapeHtml(p.where)}</span></div>
          <div class="cloud-status">${status}</div>
          <div class="cloud-actions">${actions}</div>
        </div>`;
    }).join('');
  }

  // ---------- Setup wizard: one guided registration per provider ----------
  const copyField = (text, label) => `<div class="copy-field"><code>${escapeHtml(text)}</code><button type="button" class="secondary" data-copy="${escapeHtml(text)}" aria-label="Copy ${escapeHtml(label || text)}">Copy</button></div>`;
  const extLink = (href, text) => `<a class="secondary wiz-link" href="${href}" target="_blank" rel="noopener">${text} ↗</a>`;
  function wizardSteps(id) {
    const redirect = copyField(CLOUD_REDIRECT, 'redirect URI');
    const origin = copyField(location.origin, 'site address');
    const steps = {
      onedrive: [
        { title: 'Open Microsoft app registrations', html: `<p>Sign in with your Microsoft account. Anyone can then sign in to the finished app with their own personal or work/school account.</p>${extLink('https://portal.azure.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade', 'Open App registrations')}<p class="muted-note">Personal Outlook/Hotmail accounts can only register apps inside a directory. If <strong>New registration</strong> says registering outside a directory is deprecated, sign up for a free Azure account first (${'<a href="https://azure.microsoft.com/free/" target="_blank" rel="noopener">azure.microsoft.com/free</a>'}); it creates one. App registrations themselves are free.</p>` },
        { title: 'Register the app', html: `<ol><li>Click <strong>New registration</strong>.</li><li>Name: anything, e.g. <em>Louisiana Field Guides</em>.</li><li>Supported account types: <strong>Accounts in any organizational directory and personal Microsoft accounts</strong> (the portal may call it <em>Any Entra ID Tenant + Personal Microsoft accounts</em>). Not “Personal accounts only”: that choice makes sign-in fail with a misleading redirect_uri error.</li><li>Redirect URI: choose the platform <strong>Single-page application (SPA)</strong> (not “Web”) and paste:</li></ol>${redirect}<p>Then click <strong>Register</strong>.</p>` },
        { title: 'Allow OneDrive access', html: `<ol><li>Open <strong>API permissions</strong> → <strong>Add a permission</strong> → <strong>Microsoft Graph</strong> → <strong>Delegated permissions</strong>.</li><li>Tick these three, then <strong>Add permissions</strong>:</li></ol>${copyField('Files.ReadWrite.AppFolder')}${copyField('User.Read')}${copyField('offline_access')}<p class="muted-note">Files.ReadWrite.AppFolder only reaches this app's own folder (OneDrive › Apps), never your other files.</p>` },
        { title: 'Copy the client ID', html: `<p>Go back to <strong>Overview</strong> and copy the <strong>Application (client) ID</strong>. It looks like <code>1a2b3c4d-…-…</code>.</p>`, field: true },
      ],
      gdrive: [
        { title: 'Create a Google Cloud project', html: `<p>Sign in with the Google account whose Drive you want to use, then create a project (any name).</p>${extLink('https://console.cloud.google.com/projectcreate', 'Create a project')}` },
        { title: 'Turn on the Drive API', html: `<p>With the new project selected, click <strong>Enable</strong>.</p>${extLink('https://console.cloud.google.com/apis/library/drive.googleapis.com', 'Google Drive API')}` },
        { title: 'Set up the sign-in screen', html: `${extLink('https://console.cloud.google.com/auth/overview', 'Open Google Auth Platform')}<ol><li>Click <strong>Get started</strong>. Enter an app name and your email, choose <strong>External</strong>, then finish.</li><li><strong>Data access</strong> → <strong>Add or remove scopes</strong>, add this one, then save:</li></ol>${copyField('https://www.googleapis.com/auth/drive.file', 'Drive scope')}<ol start="3"><li><strong>Audience</strong>: add your Gmail address under <strong>Test users</strong>, or click <strong>Publish app</strong> so anyone can sign in.</li></ol><p class="muted-note">drive.file only lets this page see files it created itself.</p>` },
        { title: 'Create the client', html: `${extLink('https://console.cloud.google.com/auth/clients/create', 'Create OAuth client')}<ol><li>Application type: <strong>Web application</strong>.</li><li><strong>Authorized JavaScript origins</strong>: add</li></ol>${origin}<ol start="3"><li><strong>Authorized redirect URIs</strong>: add</li></ol>${redirect}<p>Click <strong>Create</strong>.</p>` },
        { title: 'Copy the client ID', html: `<p>Copy the <strong>Client ID</strong>. It ends in <code>.apps.googleusercontent.com</code>. You don't need the client secret.</p>`, field: true },
      ],
      dropbox: [
        { title: 'Create a Dropbox app', html: `${extLink('https://www.dropbox.com/developers/apps/create', 'Create app')}<ol><li>Choose <strong>Scoped access</strong>.</li><li>Choose <strong>App folder</strong>, so it only reaches its own folder.</li><li>Give it a name nobody else has used (e.g. <em>LA Field Guides ${escapeHtml(Math.random().toString(36).slice(2, 6))}</em>) and click <strong>Create app</strong>.</li></ol>` },
        { title: 'Allow file access', html: `<p>On the <strong>Permissions</strong> tab, tick these, then click <strong>Submit</strong>:</p>${copyField('files.metadata.read')}${copyField('files.content.read')}${copyField('files.content.write')}${copyField('account_info.read')}` },
        { title: 'Add this site', html: `<p>On the <strong>Settings</strong> tab:</p><ol><li>Under <strong>OAuth 2 → Redirect URIs</strong>, add:</li></ol>${redirect}<ol start="2"><li>Set <strong>Allow public clients (Implicit Grant &amp; PKCE)</strong> to <strong>Allow</strong>.</li></ol>` },
        { title: 'Copy the app key', html: `<p>On the same <strong>Settings</strong> tab, copy the <strong>App key</strong>. You don't need the app secret.</p>`, field: true },
      ],
    };
    return steps[id];
  }

  // Sign-in errors that point at a setup step, in words a person can act on.
  function cloudErrorHint(id, err) {
    const name = CLOUD_PROVIDERS[id].name, msg = String(err && err.message || err).replace(/\.$/, '');
    let hint = 'If the sign-in page showed an error, reopen Setup and check each step.';
    if (/redirect_uri|redirect uri|reply url/i.test(msg)) hint = id === 'onedrive'
      ? 'Check the registration: the redirect URI must be a Single-page application entry exactly as shown in Setup, and Supported account types must include personal Microsoft accounts.'
      : 'Check that the redirect URI in the app registration exactly matches the one shown in Setup.';
    else if (/cross-origin|AADSTS9002326/i.test(msg)) hint = 'The redirect URI is registered under the “Web” platform; move it to “Single-page application”.';
    else if (/unauthorized_client|not enabled for consumers|AADSTS700016/i.test(msg)) hint = 'Check the client ID and the supported account types in the registration.';
    return `${name}: ${msg}. ${hint}`;
  }

  const wizard = { id: null, step: 0 };
  function openCloudWizard(id) {
    wizard.id = id; wizard.step = 0;
    const dlg = el('cloudWizard');
    renderWizard();
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function closeCloudWizard() { const dlg = el('cloudWizard'); if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  function renderWizard() {
    const id = wizard.id, p = CLOUD_PROVIDERS[id], steps = wizardSteps(id), st = steps[wizard.step];
    const last = wizard.step === steps.length - 1;
    const own = userCloudConfig[id] || {};
    const current = cloudCfg(id);
    el('wizTitle').textContent = `Set up ${p.name}`;
    el('wizDots').innerHTML = steps.map((_, i) => `<span class="${i <= wizard.step ? 'on' : ''}"></span>`).join('');
    el('wizBody').innerHTML = `<div class="wiz-step-label">Step ${wizard.step + 1} of ${steps.length}</div><h3>${st.title}</h3>${st.html}` +
      (wizard.step === 0 && current ? `<p class="muted-note">Already set up${own.clientId ? ' in this browser' : ' by this site'}. To use a different registration, continue to the last step and enter its ID.</p>` : '') +
      (wizard.step === 0 ? `<p class="muted-note">Already registered on another device? Skip to the last step and paste the same ID, or import a backup file from that device; the setup travels with it.</p>` : '') +
      (st.field ? `
        <label class="wiz-field">${id === 'dropbox' ? 'App key' : 'Client ID'}
          <input type="text" id="wizClientId" autocomplete="off" spellcheck="false" value="${escapeHtml(own.clientId || '')}" placeholder="${id === 'onedrive' ? '00000000-0000-0000-0000-000000000000' : id === 'gdrive' ? '123…apps.googleusercontent.com' : 'abc123xyz…'}">
        </label>
        ${id === 'onedrive' ? `<details class="wiz-adv"><summary>Advanced</summary><label class="wiz-field">Tenant (leave as “common” unless your organization says otherwise)<input type="text" id="wizTenant" value="${escapeHtml(own.tenant || 'common')}"></label></details>` : ''}
        <div class="wiz-error" id="wizError" role="alert"></div>
        <p class="muted-note">The ID is saved in this browser and included in your backup files. It isn't a password; sign-in still happens with your own ${p.name} account.</p>` : '');
    el('wizBack').disabled = wizard.step === 0;
    el('wizNext').textContent = last ? 'Save and connect' : 'Next';
    el('wizSkip').style.display = last ? 'none' : '';
    el('wizRemove').style.display = last && own.clientId ? '' : 'none';
    el('wizBody').scrollTop = 0;
  }
  el('wizBack').addEventListener('click', () => { if (wizard.step > 0) { wizard.step--; renderWizard(); } });
  el('wizSkip').addEventListener('click', () => { wizard.step = wizardSteps(wizard.id).length - 1; renderWizard(); });
  el('wizClose').addEventListener('click', closeCloudWizard);
  el('wizNext').addEventListener('click', () => {
    const id = wizard.id, steps = wizardSteps(id);
    if (wizard.step < steps.length - 1) { wizard.step++; renderWizard(); return; }
    const clientId = el('wizClientId').value.trim();
    const tenant = el('wizTenant') ? (el('wizTenant').value.trim() || 'common') : undefined;
    if (!CLOUD_ID_PATTERNS[id].test(clientId)) {
      el('wizError').textContent = id === 'onedrive' ? 'That doesn’t look like an Application (client) ID: it should be 36 characters like 1a2b3c4d-1234-5678-9abc-1234567890ab.'
        : id === 'gdrive' ? 'That doesn’t look like a Google client ID: it should end in .apps.googleusercontent.com.'
        : 'That doesn’t look like a Dropbox app key: it should be letters and numbers only.';
      return;
    }
    const prev = userCloudConfig[id] || {};
    userCloudConfig[id] = { clientId, ...(tenant ? { tenant } : {}), setupAt: new Date().toISOString() };
    if (prev.clientId && prev.clientId !== clientId) cloudSet(id, null); // old sign-in belonged to the old registration
    closeCloudWizard();
    saveUserCloudConfig();
    renderCloud();
    // Still inside the click, so the sign-in pop-up isn't blocked.
    cloudConnect(id).catch((err) => { setBackupStatus(cloudErrorHint(id, err)); renderCloud(); });
  });
  el('wizRemove').addEventListener('click', () => {
    const id = wizard.id;
    delete userCloudConfig[id];
    cloudSet(id, null);
    saveUserCloudConfig();
    closeCloudWizard();
    renderCloud();
    setBackupStatus(`Removed the ${CLOUD_PROVIDERS[id].name} setup from this browser.`);
  });
  el('cloudWizard').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]');
    if (b) {
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
      catch { const r = document.createRange(); r.selectNodeContents(b.previousElementSibling); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); b.textContent = 'Selected'; }
      setTimeout(() => { b.textContent = 'Copy'; }, 1500);
      return;
    }
    if (e.target === el('cloudWizard')) closeCloudWizard(); // click on the backdrop
  });
  el('cloudWizard').addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'wizClientId') { e.preventDefault(); el('wizNext').click(); } });

  el('cloudProviders').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-cloud-action]');
    if (!b) return;
    const id = b.dataset.cloudId, action = b.dataset.cloudAction, name = CLOUD_PROVIDERS[id].name;
    try {
      if (action === 'setup') openCloudWizard(id);
      else if (action === 'connect') await cloudConnect(id);
      else if (action === 'cancel') { if (cloudAuthCancel) cloudAuthCancel(); }
      else if (action === 'save') await cloudSave(id, false);
      else if (action === 'load') await cloudLoad(id);
      else if (action === 'disconnect') {
        const rec = cloudGet(id);
        cloudSet(id, null);
        // Dropbox can revoke the token outright; the others expire on their own.
        if (id === 'dropbox' && rec.access) fetch('https://api.dropboxapi.com/2/auth/token/revoke', { method: 'POST', headers: { Authorization: `Bearer ${rec.access}` } }).catch(() => {});
        setBackupStatus(`Disconnected from ${name}. The backup already saved there is untouched.`);
        renderCloud();
      }
    } catch (err) {
      setBackupStatus(action === 'connect' ? cloudErrorHint(id, err) : `${name}: ${err.message}`);
      renderCloud();
    }
  });
  el('cloudProviders').addEventListener('change', (e) => {
    const cb = e.target.closest('[data-cloud-auto]');
    if (!cb) return;
    const id = cb.dataset.cloudAuto;
    cloudSet(id, { ...cloudGet(id), auto: cb.checked });
    if (cb.checked) { setBackupStatus(`Auto-save to ${CLOUD_PROVIDERS[id].name} is on: changes are uploaded about a minute after they happen.`); cloudSave(id, true); }
  });

  (async () => {
    cloudAvailable = /^https?:$/.test(location.protocol) && !!(window.crypto && crypto.subtle); // needs a web address, not a file opened from disk
    try { userCloudConfig = sanitizeCloudSetup(await settingsGet('cloudClients')); } catch {}
    if (cloudAvailable) {
      try {
        const r = await fetch(new URL('shared/cloud.json', location.href), { cache: 'no-cache' });
        if (r.ok) siteCloudConfig = sanitizeCloudSetup(await r.json());
      } catch { /* no site defaults; each browser sets up its own */ }
    }
    renderCloud();
    if (!cloudAvailable) return;
    for (const id of cloudIds()) cloudCheckRemote(id);
  })();
  const cloudCheckedAt = {};
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    for (const id of cloudIds()) {
      if (cloudBusy[id] || Date.now() - (cloudCheckedAt[id] || 0) < 120000) continue;
      cloudCheckedAt[id] = Date.now();
      cloudCheckRemote(id);
    }
  });

  let pendingImport = null;

  function importStateHtml(local, incoming, what) {
    if (!local) return `<span class="import-choice-state newer">new to this browser</span>`;
    if (isNewerSync(local, incoming)) return `<span class="import-choice-state newer">file is newer (synced ${escapeHtml(new Date(incoming.lastSyncAt).toLocaleDateString())}) — replaces yours, adds missing checks</span>`;
    if (incoming && local.lastSyncAt === incoming.lastSyncAt) return `<span class="import-choice-state">same sync as yours — only adds anything missing</span>`;
    return `<span class="import-choice-state older">your copy is newer — only adds ${what} you don't have</span>`;
  }

  async function showImportPreview(file) {
    const box = el('importPreview');
    setBackupStatus(`Reading ${file.name}...`);
    let preview;
    try { preview = await previewBackupFile(file); } catch (err) { setBackupStatus(`Import failed: ${err.message}`); return; }
    const db = await dbPromise;
    const [lUser, lPlace] = await Promise.all([idbGetAll(db, 'user_meta'), idbGetAll(db, 'place_search_meta')]);
    const uMeta = new Map(lUser.map((m) => [m.username, m]));
    const pMeta = new Map(lPlace.map((m) => [m.placeId, m]));
    pendingImport = preview;
    const row = (attr, value, label, stateHtml) => `<label class="export-choice"><input type="checkbox" ${attr}="${escapeHtml(String(value))}" checked> ${escapeHtml(label)} ${stateHtml}</label>`;
    const n = (x) => x.toLocaleString();
    const from = [preview.sharedBy ? `shared by ${escapeHtml(preview.sharedBy)}` : '', preview.exportedAt ? `exported ${escapeHtml(new Date(preview.exportedAt).toLocaleString())}` : ''].filter(Boolean).join(', ');
    box.innerHTML = `
      <div class="export-group-title">Import ${escapeHtml(preview.fileName)}${from ? ` — ${from}` : ''}</div>
      ${preview.note ? `<div class="import-note">${escapeHtml(preview.note)}</div>` : ''}
      ${preview.users.length ? `<div class="export-group"><div class="export-group-title">Users</div>${preview.users.map((u) => row('data-import-user', u.username, `${u.username} (${n(u.observations)} observations, ${n(u.verifications)} first-record checks)`, importStateHtml(uMeta.get(u.username), u.meta, 'observations and checks'))).join('')}</div>` : ''}
      ${preview.places.length ? `<div class="export-group"><div class="export-group-title">Places</div>${preview.places.map((p) => row('data-import-place', p.placeId, `${(p.meta && p.meta.placeName) || `Place ${p.placeId}`} (${n(p.species)} species, ${n(p.records)} first-finder records)`, importStateHtml(pMeta.get(p.placeId), p.meta, 'species and records'))).join('')}</div>` : ''}
      ${Object.keys(preview.cloudSetup).length ? `<div class="export-group"><div class="export-group-title">Cloud backup setup</div>${Object.entries(preview.cloudSetup).map(([id, c]) => {
        const mine = userCloudConfig[id] && userCloudConfig[id].clientId;
        const same = mine === c.clientId;
        const stateHtml = !mine ? '<span class="import-choice-state newer">not set up here yet</span>' : same ? '<span class="import-choice-state">same as yours</span>' : '<span class="import-choice-state older">different from yours (replaces it if ticked)</span>';
        return `<label class="export-choice"><input type="checkbox" data-import-cloud="${id}"${same || !mine ? ' checked' : ''}> ${CLOUD_PROVIDERS[id].name} ${stateHtml}</label>`;
      }).join('')}</div>` : ''}
      ${!preview.users.length && !preview.places.length ? '<div class="status-line">This file only holds shared lookups (species facts); importing adds those.</div>' : ''}
      <div class="export-choice-actions">
        <button type="button" data-import-confirm>Import selected</button>
        <button type="button" class="secondary" data-import-cancel>Cancel</button>
      </div>
      <div class="status-line">Nothing in this browser is lost: finished checks are never replaced by unfinished ones, and the more recently synced copy of each user or place wins.</div>`;
    box.style.display = '';
    setBackupStatus('');
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  el('importPreview').addEventListener('click', (e) => {
    if (e.target.closest('[data-import-cancel]')) { pendingImport = null; el('importPreview').style.display = 'none'; setBackupStatus('Import cancelled.'); return; }
    if (!e.target.closest('[data-import-confirm]') || !pendingImport) return;
    const preview = pendingImport;
    const cloudBoxes = [...el('importPreview').querySelectorAll('input[data-import-cloud]')];
    const cloudPicked = cloudBoxes.filter((cb) => cb.checked).map((cb) => cb.dataset.importCloud);
    const boxes = [...el('importPreview').querySelectorAll('input[type="checkbox"]:not([data-import-cloud])')];
    const all = boxes.every((cb) => cb.checked);
    if (cloudPicked.length) {
      for (const id of cloudPicked) {
        const prev = userCloudConfig[id];
        if (prev && prev.clientId !== preview.cloudSetup[id].clientId) cloudSet(id, null);
        userCloudConfig[id] = preview.cloudSetup[id];
      }
      saveUserCloudConfig();
      renderCloud();
    }
    const sel = all ? null : {
      users: new Set(boxes.filter((cb) => cb.checked && cb.dataset.importUser != null).map((cb) => cb.dataset.importUser)),
      places: new Set(boxes.filter((cb) => cb.checked && cb.dataset.importPlace != null).map((cb) => Number(cb.dataset.importPlace))),
    };
    pendingImport = null;
    el('importPreview').style.display = 'none';
    withBackupButtonsDisabled(async () => {
      try {
        const res = await mergeImportStores(selectImportStores(preview.decoded.stores, sel), (done, total) => {
          setBackupStatus(`Importing ${preview.fileName}: ${done.toLocaleString()} / ${total.toLocaleString()} records...`);
        });
        const kept = [...res.keptLocalUsers, ...res.keptLocalPlaces.map((p) => { const x = preview.places.find((q) => q.placeId === p); return (x && x.meta && x.meta.placeName) || `place ${p}`; })];
        setBackupStatus(`Imported ${res.written.toLocaleString()} records from ${preview.fileName}` +
          (res.skipped ? ` (${res.skipped.toLocaleString()} skipped because this browser already had the same or newer data)` : '') +
          (kept.length ? `. Kept your newer copy of: ${kept.join(', ')}` : '') + '. Click Load to view a user or place.');
        if (el('exportChooser').open) renderExportChoices();
      } catch (err) { setBackupStatus(`Import failed: ${err.message}`); }
    });
  });

  el('importFileInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = ''; // allow re-importing the same file later
    if (file) showImportPreview(file);
  });

  // Drop a backup file anywhere on the page to import it.
  let dragDepth = 0;
  const isFileDrag = (e) => e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files');
  document.addEventListener('dragenter', (e) => { if (!isFileDrag(e)) return; dragDepth++; document.body.classList.add('drag-import'); });
  document.addEventListener('dragleave', (e) => { if (!isFileDrag(e)) return; dragDepth = Math.max(0, dragDepth - 1); if (!dragDepth) document.body.classList.remove('drag-import'); });
  document.addEventListener('dragover', (e) => { if (isFileDrag(e)) e.preventDefault(); });
  document.addEventListener('drop', (e) => {
    if (!isFileDrag(e)) return;
    e.preventDefault();
    dragDepth = 0;
    document.body.classList.remove('drag-import');
    const file = [...e.dataTransfer.files].find((f) => /\.(zip|json|gz)$/i.test(f.name));
    if (file) showImportPreview(file);
    else setBackupStatus('Drop an iNaturalist Highlights backup (.zip, .json or .gz) to import it.');
  });

  el('linkFileBtn').addEventListener('click', () => withBackupButtonsDisabled(async () => {
    let handle;
    try {
      const switching = linkedFileHandle && /\.json$/i.test(linkedFileHandle.name);
      const opts = {
        suggestedName: !canZip ? 'inat-highlights-backup.json'
          : switching ? linkedFileHandle.name.replace(/\.json$/i, '.zip') : 'inat-highlights-backup.zip',
        types: canZip
          ? [{ description: 'Zipped backup', accept: { 'application/zip': ['.zip'] } }]
          : [{ description: 'iNaturalist Highlights backup', accept: { 'application/json': ['.json'] } }],
      };
      if (linkedFileHandle) opts.startIn = linkedFileHandle; // open in the current file's folder
      try { handle = await window.showSaveFilePicker(opts); } catch (err) {
        if (err.name === 'AbortError' || !opts.startIn) throw err;
        delete opts.startIn; // the old file may have been moved or deleted
        handle = await window.showSaveFilePicker(opts);
      }
    } catch { return; } // picker cancelled
    linkedFileHandle = handle;
    zipSwitchFailed = false;
    await settingsSet('linkedFileHandle', handle);
    setBackupStatus(`Writing current cache to ${handle.name}...`);
    try {
      const summary = await writeLinkedFile();
      setBackupStatus(`${takeRenameNotice()}Linked ${handle.name} and saved ${summarizeBackup(summary)}. It will be updated automatically from now on.`);
    } catch (err) { setBackupStatus(`Could not write ${handle.name}: ${err.message}`); }
  }));

  el('resumeAutoSaveBtn').addEventListener('click', () => withBackupButtonsDisabled(async () => {
    if (await linkedFilePermission(true) !== 'granted') { setBackupStatus('Permission to write the linked file was not granted.'); return; }
    setBackupStatus(`Saving to ${linkedFileHandle.name}...`);
    try {
      await writeLinkedFile();
      setBackupStatus(`${takeRenameNotice()}Auto-save resumed; saved to ${linkedFileHandle.name}.`);
    } catch (err) { setBackupStatus(`Could not write ${linkedFileHandle.name}: ${err.message}`); }
  }));

  el('unlinkFileBtn').addEventListener('click', () => withBackupButtonsDisabled(async () => {
    const name = linkedFileHandle && linkedFileHandle.name;
    clearTimeout(autoSaveTimer);
    autoSaveTimer = null;
    linkedFileHandle = null;
    zipSwitchFailed = false;
    await settingsSet('linkedFileHandle', undefined);
    setBackupStatus(name ? `Unlinked ${name}. The file itself was left as-is.` : '');
  }));

  // ---------- Starter dataset shipped with the site (written by tools/make_starter.py) ----------
  //
  // assets/highlights-starter-info.js (loaded with the page) lists the starter's parts: one per
  // place (assets/starter/<placeId>.js) plus, optionally, one with users. Each part is a zipped,
  // base64-encoded backup in a .js file, so it also loads from a copy of the site opened straight
  // from disk, and is only fetched when used:
  //   - "auto" parts load into an empty browser on the first visit (or with the panel's button);
  //   - every place part, auto or not, loads when someone searches that place and this browser
  //     doesn't have it yet (see loadPlace), so big neighbouring states cost nothing until asked for.
  // Parts go through the same merge as "Import from file": anything newer already here is kept.
  const STARTER = window.ND_HIGHLIGHTS_STARTER && Array.isArray(window.ND_HIGHLIGHTS_STARTER.parts) ? window.ND_HIGHLIGHTS_STARTER : null;
  const starterParts = STARTER ? STARTER.parts : [];
  const autoParts = starterParts.filter((p) => p.auto);
  let starterApplied = null; // { partKey: version } of parts merged into this browser
  let starterChain = Promise.resolve(); // one part at a time

  async function starterAppliedMap() {
    if (!starterApplied) {
      try { starterApplied = (await settingsGet('starterParts')) || {}; } catch { starterApplied = {}; }
    }
    return starterApplied;
  }
  function starterPlacePart(placeId) { return starterParts.find((p) => p.kind === 'place' && p.placeId === placeId) || null; }
  function setStarterStatus(text) { const s = el('starterStatus'); if (s) s.textContent = text; }
  const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;

  function loadPartScript(part) {
    const have = window.ND_HIGHLIGHTS_STARTER_PARTS && window.ND_HIGHLIGHTS_STARTER_PARTS[part.key];
    if (have) return Promise.resolve(have);
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = new URL(`${part.file}?v=${encodeURIComponent(part.version)}`, location.href).href;
      s.onload = () => {
        const b64 = window.ND_HIGHLIGHTS_STARTER_PARTS && window.ND_HIGHLIGHTS_STARTER_PARTS[part.key];
        s.remove();
        b64 ? resolve(b64) : reject(new Error('the starter file is empty'));
      };
      s.onerror = () => { s.remove(); reject(new Error('the starter data could not be downloaded')); };
      document.head.appendChild(s);
    });
  }

  // Downloads and merges one part. Returns mergeImportStores' result.
  function applyStarterPart(part, onProgress) {
    const run = starterChain.then(async () => {
      const applied = await starterAppliedMap();
      if (applied[part.key] === part.version) return { written: 0, skipped: 0 };
      const b64 = await loadPartScript(part);
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const { stores } = decodeBackup(JSON.parse(await readZipJsonText(bytes)));
      const res = await mergeImportStores(stores, onProgress);
      delete window.ND_HIGHLIGHTS_STARTER_PARTS[part.key]; // free the memory; it is in the cache now
      applied[part.key] = part.version;
      await settingsSet('starterParts', { ...applied });
      return res;
    });
    starterChain = run.catch(() => {});
    return run;
  }

  // Called by loadPlace before it looks at the cache: if the starter has this place and this
  // browser has no copy (or an older one), merge the starter's copy in first.
  async function ensureStarterPlace(placeId, meta, say) {
    const part = starterPlacePart(placeId);
    if (!part) return false;
    const applied = await starterAppliedMap();
    if (applied[part.key] === part.version) return false;
    if (meta && meta.lastSyncAt && part.lastSyncAt && meta.lastSyncAt >= part.lastSyncAt) return false;
    say(`Loading ${part.name} from the site's starter data (${mb(part.bytes)}) instead of downloading it all from iNaturalist...`);
    try {
      await applyStarterPart(part, (done, total) => say(`Loading ${part.name} from the starter data: ${done.toLocaleString()} / ${total.toLocaleString()} records...`));
      return true;
    } catch (err) {
      say(`Could not load the starter data (${err.message}); fetching from iNaturalist instead...`);
      return false;
    }
  }

  async function applyAutoParts(auto) {
    const applied = await starterAppliedMap();
    const todo = autoParts.filter((p) => applied[p.key] !== p.version);
    if (!todo.length) return;
    el('starterLoadBtn').disabled = true;
    const say = (t) => { setStarterStatus(t); setBackupStatus(t); };
    const total = todo.reduce((n, p) => n + p.bytes, 0);
    let written = 0, skipped = 0;
    try {
      say(`${auto ? 'First visit: loading' : 'Loading'} the starter data (${mb(total)}), so you don't have to download it all from iNaturalist...`);
      await withBackupButtonsDisabled(async () => {
        for (const part of todo) {
          const label = part.kind === 'place' ? part.name : 'observers';
          const res = await applyStarterPart(part, (done, n) => say(`Loading the starter data (${label}): ${done.toLocaleString()} / ${n.toLocaleString()} records...`));
          written += res.written; skipped += res.skipped;
        }
      });
      const asOf = STARTER.exportedAt ? new Date(STARTER.exportedAt).toLocaleDateString() : '';
      say(`Starter data loaded${asOf ? ` (as of ${asOf})` : ''}: ${written.toLocaleString()} records` +
        (skipped ? `, ${skipped.toLocaleString()} skipped because this browser already had the same or newer data` : '') +
        '. Load a user or place: only what changed since then is fetched from iNaturalist.');
      el('starterLoadBtn').style.display = 'none';
    } catch (err) {
      say(`Could not load the starter data: ${err.message}. You can still search; everything is fetched from iNaturalist instead.`);
      el('starterLoadBtn').disabled = false;
    }
  }

  function starterSummaryText() {
    const n = (x) => x.toLocaleString();
    const placeList = (ps) => ps.map((p) => `${p.name} (${n(p.species)} species)`).join(', ');
    const autoPlaces = autoParts.filter((p) => p.kind === 'place');
    const lazyPlaces = starterParts.filter((p) => p.kind === 'place' && !p.auto);
    const users = autoParts.filter((p) => p.kind === 'users').flatMap((p) => p.users.map((u) => u.username));
    const parts = [];
    if (autoPlaces.length) parts.push(`${placeList(autoPlaces)}`);
    if (users.length) parts.push(`${users.length} observer${users.length === 1 ? '' : 's'}: ${users.join(', ')}`);
    if (lazyPlaces.length) {
      // name the big places; counties/parishes (admin level 20) are summarised as a count
      const local = lazyPlaces.filter((p) => p.adminLevel === 20);
      const named = lazyPlaces.filter((p) => p.adminLevel !== 20);
      const word = local.every((p) => /parish/i.test(p.displayName || p.name)) ? 'parish' : 'county';
      const plural = word === 'parish' ? 'parishes' : 'counties';
      const bits = [];
      if (named.length) bits.push(placeList(named));
      if (local.length) bits.push(local.length === 1 ? placeList(local) : `${n(local.length)} ${plural}`);
      parts.push(`and, when you search them, ${bits.join(' and ')}`);
    }
    return parts.join('; ');
  }

  (async () => {
    if (canLinkFile) {
      try { linkedFileHandle = (await settingsGet('linkedFileHandle')) || null; } catch { linkedFileHandle = null; }
    }
    await updateBackupUI();
    const db = await dbPromise;
    const meta = db ? await idbGetAll(db, 'user_meta') : [];
    const placeMeta = db ? await idbGetAll(db, 'place_search_meta') : [];
    const empty = db && !meta.length && !placeMeta.length;
    if (STARTER && db && starterParts.length) {
      const asOf = STARTER.exportedAt ? new Date(STARTER.exportedAt).toLocaleDateString() : '';
      el('starterText').textContent = `Starter data${asOf ? `, as of ${asOf}` : ''}${STARTER.sharedBy ? `, shared by ${STARTER.sharedBy}` : ''}: ${starterSummaryText()}.`;
      el('starterNote').textContent = STARTER.note || '';
      el('starterLoadBtn').addEventListener('click', () => applyAutoParts(false));
      const applied = await starterAppliedMap();
      const pending = autoParts.filter((p) => applied[p.key] !== p.version);
      if (!pending.length) return;
      el('starterPanel').style.display = '';
      if (empty) { applyAutoParts(true); return; }
      setStarterStatus(pending.some((p) => applied[p.key])
        ? 'An updated starter dataset is available. Loading it keeps anything newer you already have.'
        : 'Load it to skip downloading these from iNaturalist. Anything newer you already have is kept.');
      return;
    }
    if (empty) {
      setBackupStatus('The local cache is empty. If you have a backup file from before, click "Import from file" to restore it.');
    }
  })();
})();
