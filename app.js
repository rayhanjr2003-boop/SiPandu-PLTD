const PART_LOOKUP_INDEX = [
      { part_no: "GASKET OIL DRAIN TURBO", name: "Gasket Oil Drain Turbocharger / Turbo Oil Drain Line Gasket", book: "Part Book YAS", pdf_path: "PART BOOK YAS.pdf", page: 162, location: "Turbocharger & Exhaust / Oil Drain Line (CAT 3516 YAS)" },
      { part_no: "GASKET OIL DRAIN TURBO", name: "Gasket Oil Drain Turbocharger / Turbo Oil Drain Line Gasket", book: "Part Book Seri YAT", pdf_path: "Part Book Seri YAT.pdf", page: 120, location: "Turbocharger & Exhaust / Oil Drain Line (CAT 3516B YAT)" },
      { part_no: "240-6652", name: "Cylinder Block Group (includes 101-1173 Cylinder Block As)", book: "Part Book YAS", pdf_path: "PART BOOK YAS.pdf", page: 56, location: "Basic Engine — Cylinder Block Group (S/N: YAS1-Up)" },
      { part_no: "101-1173", name: "Cylinder Block Assembly (Field replacement 115-5160)", book: "Part Book YAS", pdf_path: "PART BOOK YAS.pdf", page: 53, location: "Basic Engine — Cylinder Block Assembly" },
      { part_no: "7C-4711", name: "Oil Pan Group (Lubrication Oil Sump)", book: "Part Book YAS", pdf_path: "PART BOOK YAS.pdf", page: 92, location: "Lubrication System — Oil Pan Group" },
      { part_no: "4W-6874", name: "Engine Oil Filter Group - RH", book: "Part Book YAS", pdf_path: "PART BOOK YAS.pdf", page: 127, location: "Lubrication System — Oil Filter Group" },
      { part_no: "8N-0358", name: "Aftercooler Group - Water", book: "Part Book YAS", pdf_path: "PART BOOK YAS.pdf", page: 150, location: "Cooling System / Air Inlet & Exhaust — Aftercooler Group" },
      { part_no: "9Y-9171", name: "Housing & Regulator Group - Outlet Control (Thermostat)", book: "Part Book YAS", pdf_path: "PART BOOK YAS.pdf", page: 185, location: "Cooling System — Water Temperature Regulator Housing" },
      { part_no: "325-9340", name: "Engine Arrangement - Genset (1500 RPM)", book: "Part Book YAS", pdf_path: "PART BOOK YAS.pdf", page: 39, location: "Engine Arrangement — 1500 RPM (S/N: YAS1-Up)" },
      { part_no: "325-9341", name: "Engine Arrangement - Genset (1800 RPM)", book: "Part Book YAS", pdf_path: "PART BOOK YAS.pdf", page: 40, location: "Engine Arrangement — 1800 RPM (S/N: YAS1-Up)" }
    ];

    let DEFAULT_DB = {
      app_meta: {
        title: "SIPANDU PLTD",
        subtitle: "SISTEM PANDUAN CERDAS",
        company: "PT Sumberdaya Sewatama",
        site: "PLTD Tarakan",
        credit: "by Rayhan Hidayat",
        version: "2.3.0",
        ai_provider: "gemini",
        ai_model: "gemini-3.8-flash",
        ai_api_key: "",
        ai_endpoint: "",
        sync_url: "",
        sync_token: ""
      },
      credentials: {
        operator: { user: "PLTD", pass: "Operator", role: "Operator", access: "Read & AI Q&A" },
        trainer: { user: "PLTD", pass: "Trainer", role: "Trainer", access: "Read & Training Mode" },
        developer: { user: "Rayhan", pass: "4000555", role: "Developer", access: "All Access (CRUD Database & Format)" }
      },
      documents: [],
      offline_qa: [],
      coolant_table: []
    };

    fetch('sipandu_database.json')
      .then(r => r.json())
      .then(data => {
        if (data && Array.isArray(data.documents)) {
          DEFAULT_DB = data;
          const saved = localStorage.getItem('sipandu_pltd_db_v3');
          if (!saved) {
            appDB = JSON.parse(JSON.stringify(DEFAULT_DB));
            if (typeof updateStatusText === 'function') updateStatusText();
            if (typeof renderHomeSearchResults === 'function') renderHomeSearchResults();
      renderPartLookupResults();
            if (typeof onCategoryChange === 'function') onCategoryChange();
            if (typeof renderCoolantTable === 'function') renderCoolantTable();
            if (typeof renderDevList === 'function') renderDevList();
            if (typeof renderProfileTab === 'function') renderProfileTab();
          }
        }
      })
      .catch(() => {});

    const STORAGE_KEY = 'sipandu_pltd_db_v3';
    const SESSION_KEY = 'sipandu_pltd_session_v3';
    const USER_PROFILE_KEY = 'sipandu_pltd_user_profile_v1';
    const ONLINE_CFG_KEY = 'sipandu_pltd_online_cfg_v1';

    let appDB = loadDB();
    let currentUser = null;
    let aiMode = 'online';
    let selectedDocTitleId = null;
    let selectedSystemSub = 'ALL';
    let userProfile = loadUserProfile();
    let onlineHistory = [];

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function loadDB() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && Array.isArray(parsed.documents)) return parsed;
        }
      } catch (e) {}
      return JSON.parse(JSON.stringify(DEFAULT_DB));
    }

    function saveDB() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appDB));
      updateStatusText();
    }

    function loadUserProfile() {
      try {
        const saved = localStorage.getItem(USER_PROFILE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          return {
            displayName: parsed.displayName || '',
            downloads: Array.isArray(parsed.downloads) ? parsed.downloads : [],
            continueReading: Array.isArray(parsed.continueReading) ? parsed.continueReading : [],
            likedIds: Array.isArray(parsed.likedIds) ? parsed.likedIds : []
          };
        }
      } catch (e) {}
      return { displayName: '', downloads: [], continueReading: [], likedIds: [] };
    }

    function saveUserProfile() {
      localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(userProfile));
    }

    function getActiveUserName() {
      if (userProfile.displayName && userProfile.displayName.trim()) {
        return userProfile.displayName.trim();
      }
      return currentUser ? currentUser.user : 'User';
    }

    function updateActiveUserName(val) {
      userProfile.displayName = val;
      saveUserProfile();
      refreshUserGreetings();
      renderHomeSearchResults();
    }

    function refreshUserGreetings() {
      const name = getActiveUserName();
      const role = currentUser ? currentUser.role : 'Operator';

      const homeGreet = document.getElementById('homeGreeting');
      const homeSub = document.getElementById('homeSubgreeting');
      const homeBadge = document.getElementById('homeUserBadge');
      const homeBannerGreet = document.getElementById('homeBannerGreeting');
      const homeNameInput = document.getElementById('homeUserNameInput');

      if (homeGreet) homeGreet.textContent = `Halo, ${name} — Beranda SIPANDU PLTD`;
      if (homeSub) homeSub.textContent = `Akses ${role} • Masukkan kata kunci file atau part number untuk langsung menampilkan dokumen.`;
      if (homeBadge) homeBadge.textContent = name.toUpperCase();
      if (homeBannerGreet) homeBannerGreet.textContent = `Selamat bertugas, ${name}`;
      if (homeNameInput && document.activeElement !== homeNameInput) {
        homeNameInput.value = userProfile.displayName || '';
      }

      const geminiTitle = document.getElementById('geminiTurnTitle');
      if (geminiTitle) geminiTitle.textContent = `Giliran Anda, ${name}`;

      const offlineGreet = document.getElementById('offlineUserGreeting');
      if (offlineGreet) offlineGreet.textContent = `Mode Offline terpisah untuk ${name} — cari jawaban & part number tersimpan di database lokal.`;

      renderProfileTab();
      syncOnlineConfigInputs();
    }

    function updateStatusText() {
      const el = document.getElementById('dbStatusText');
      if (el) el.textContent = `${appDB.documents.length} Item Database • ${appDB.offline_qa.length} Q&A Offline`;
    }

    window.addEventListener('DOMContentLoaded', () => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
      window.addEventListener('online', refreshOnlineStatusBadge);
      window.addEventListener('offline', refreshOnlineStatusBadge);
      setTimeout(() => {
        const splash = document.getElementById('splashScreen');
        splash.style.opacity = '0';
        setTimeout(() => {
          splash.classList.add('hidden');
          const savedSession = localStorage.getItem(SESSION_KEY);
          if (savedSession) {
            try {
              currentUser = JSON.parse(savedSession);
              enterApp();
              return;
            } catch (e) {}
          }
          document.getElementById('loginScreen').classList.remove('hidden');
        }, 450);
      }, 1400);
    });

    function presetRole(role, btn) {
      document.querySelectorAll('.role-pill').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const cred = appDB.credentials[role];
      if (cred) {
        document.getElementById('loginUser').value = cred.user;
        document.getElementById('loginPass').value = '';
        document.getElementById('loginPass').focus();
      }
    }

    function handleLogin(e) {
      e.preventDefault();
      const u = document.getElementById('loginUser').value.trim();
      const p = document.getElementById('loginPass').value.trim();
      const creds = appDB.credentials;

      let matched = null;
      if (u === creds.operator.user && p === creds.operator.pass) matched = creds.operator;
      else if (u === creds.trainer.user && p === creds.trainer.pass) matched = creds.trainer;
      else if (u === creds.developer.user && p === creds.developer.pass) matched = creds.developer;

      if (!matched) {
        document.getElementById('loginError').classList.remove('hidden');
        return;
      }
      document.getElementById('loginError').classList.add('hidden');
      currentUser = matched;
      if (!userProfile.displayName) {
        userProfile.displayName = matched.user;
        saveUserProfile();
      }
      if (document.getElementById('rememberMe').checked) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(matched));
      }
      enterApp();
    }

    function logout() {
      localStorage.removeItem(SESSION_KEY);
      currentUser = null;
      document.getElementById('mainApp').classList.add('hidden');
      document.getElementById('loginScreen').classList.remove('hidden');
    }

    function enterApp() {
      document.getElementById('loginScreen').classList.add('hidden');
      document.getElementById('mainApp').classList.remove('hidden');
      document.getElementById('roleBadge').textContent = currentUser.role.toUpperCase();

      const devBtn = document.getElementById('devTabBtn');
      if (currentUser.role === 'Developer') {
        devBtn.classList.remove('hidden');
      } else {
        devBtn.classList.add('hidden');
      }

      updateStatusText();
      refreshUserGreetings();
      renderHomeSearchResults();
      onCategoryChange();
      renderCoolantTable();
      renderDevList();
      renderProfileTab();
    }

    function switchTab(tabId, btn) {
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      if (btn) btn.classList.add('active');
      ['tabHome', 'tabDocs', 'tabAI', 'tabProfile', 'tabCoolant', 'tabPart', 'tabDev'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
      });
      document.getElementById(tabId).classList.remove('hidden');
      refreshUserGreetings();
      if (tabId === 'tabProfile') renderProfileTab();
    }

    /* BERANDA */
    function renderHomeSearchResults() {
      const grid = document.getElementById('homeDocGrid');
      const heading = document.getElementById('homeSearchHeading');
      const rawKw = document.getElementById('homeFileSearchInput')?.value || '';
      const kw = rawKw.toLowerCase().trim();
      const userName = getActiveUserName();

      if (!grid) return;
      grid.innerHTML = '';

      const matches = appDB.documents.filter(d => {
        if (!kw) return true;
        const hay = `${d.title} ${d.file_name} ${d.doc_code} ${d.category} ${d.sub_system || ''} ${d.summary} ${(d.tags || []).join(' ')}`.toLowerCase();
        return hay.includes(kw);
      });

      if (heading) {
        heading.textContent = kw
          ? `Halo ${userName}, hasil file untuk "${rawKw.trim()}" (${matches.length} file)`
          : `Halo ${userName}, daftar file (${matches.length} file)`;
      }

      if (matches.length === 0) {
        grid.innerHTML = `<div class="doc-card"><p class="doc-sum">Tidak ada file yang cocok dengan pencarian tersebut.</p></div>`;
        return;
      }

      matches.forEach(doc => {
        grid.appendChild(createDocCardElement(doc));
      });
    }

    /* KATEGORI & SUB-MENU */
    function onCategoryChange() {
      const cat = document.getElementById('docCatFilter')?.value || 'ALL';
      const sysBar = document.getElementById('systemEngineSubBar');
      const partPanel = document.getElementById('partNumberPanel');

      if (sysBar) {
        if (cat === 'System Engine') sysBar.classList.remove('hidden');
        else {
          sysBar.classList.add('hidden');
          selectedSystemSub = 'ALL';
          document.querySelectorAll('#systemEngineSubBar .subcat-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.sys === 'ALL');
          });
        }
      }

      if (partPanel) {
        if (cat === 'Part Number') {
          partPanel.classList.remove('hidden');
          renderPartLookupResults();
        } else {
          partPanel.classList.add('hidden');
        }
      }

      selectedDocTitleId = null;
      document.getElementById('docFilesSection').classList.add('hidden');
      renderDatabaseTitles();
    }

    function selectSystemEngineSub(subName, btn) {
      selectedSystemSub = subName;
      document.querySelectorAll('#systemEngineSubBar .subcat-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      selectedDocTitleId = null;
      document.getElementById('docFilesSection').classList.add('hidden');
      renderDatabaseTitles();
    }

    /* PENCARIAN PART NUMBER & GAMBAR LETAK KOMPONEN */
    let FULL_PART_CATALOG = [];

    // Muat seluruh 9.673 part number & nama komponen dari parts_catalog_full.json
    fetch('parts_catalog_full.json')
      .then(r => r.json())
      .then(rows => {
        if (!Array.isArray(rows)) return;
        FULL_PART_CATALOG = rows.map(r => {
          if (Array.isArray(r)) {
            return {
              part_no: r[0] || '',
              name: r[1] || '',
              book: r[2] || '',
              pdf_path: r[3] || '',
              page: r[4] || '',
              location: r[5] || ''
            };
          }
          return {
            part_no: r.part_no || r.part_number || '',
            name: r.name || '',
            book: r.book || r.category || '',
            pdf_path: r.pdf_path || '',
            page: r.page || '',
            location: r.location || r.notes || ''
          };
        });
      })
      .catch(() => {
        FULL_PART_CATALOG = PART_LOOKUP_INDEX;
      });

    let selectedPartModel = 'ALL';

    function detectPartModel(item) {
      const text = `${item.book || ''} ${item.pdf_path || ''} ${item.location || ''} ${item.name || ''}`.toLowerCase();
      if (text.includes('yat') || text.includes('3516b') || text.includes(' b ') || text.includes('(b)')) return 'YAT';
      if (text.includes('yas') || text.includes('3516 ta') || text.includes(' ta') || text.includes('(ta)')) return 'YAS';
      return 'OTHER';
    }

    function formatModelLabel(modelCode) {
      if (modelCode === 'YAS') return 'YAS (TA)';
      if (modelCode === 'YAT') return 'YAT (B)';
      return 'Umum';
    }

    function selectPartModel(modelCode, btn) {
      selectedPartModel = modelCode;
      document.querySelectorAll('#partModelSubBar .subcat-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.partModel === modelCode);
      });
      renderPartLookupResults();
    }

    function searchPartCatalog(query, modelFilter = selectedPartModel) {
      const source = FULL_PART_CATALOG.length ? FULL_PART_CATALOG : PART_LOOKUP_INDEX;
      const filteredByModel = source.filter(item => {
        if (!modelFilter || modelFilter === 'ALL') return true;
        return detectPartModel(item) === modelFilter;
      });
      const qLow = String(query || '').toLowerCase().trim();
      if (!qLow) return filteredByModel.slice(0, 15);
      const tokens = qLow.split(/[^a-z0-9-]+/).filter(t => t.length >= 2);

      return filteredByModel
        .map(item => {
          const pairText = `${item.part_no} - ${item.name}`.toLowerCase();
          const pool = `${pairText} ${item.book} ${item.location}`.toLowerCase();
          let score = 0;
          if (String(item.part_no || '').toLowerCase() === qLow) score += 30;
          if (pairText.includes(qLow)) score += 18;
          else if (pool.includes(qLow)) score += 10;
          for (const tok of tokens) {
            if (pairText.includes(tok)) score += 5;
            else if (pool.includes(tok)) score += 2;
          }
          return { item, score };
        })
        .filter(x => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 25)
        .map(x => x.item);
    }

    function buildPartPreviewHtml(hit, idx) {
      const pageUrl = `${encodeURI(hit.pdf_path)}#page=${hit.page}`;
      return `
        <div class="part-hit-card">
          <div class="part-hit-title">${escapeHtml(hit.part_no)} — ${escapeHtml(hit.name)}</div>
          <div class="part-hit-meta">⚙️ Model: <strong>${escapeHtml(formatModelLabel(detectPartModel(hit)))}</strong> • 📘 ${escapeHtml(hit.book)} (${escapeHtml(hit.pdf_path)}) • Halaman ${hit.page}</div>
          <div class="part-hit-desc"><strong>Letak Komponen:</strong> ${escapeHtml(hit.location)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            <a href="${pageUrl}" target="_blank" class="btn-sm cyan">📑 Buka Halaman ${hit.page}</a>
            <button type="button" class="btn-sm gold" onclick="toggleInlinePartImg('partFrame_${idx}', '${pageUrl.replace(/'/g, "\\'")}')">🖼️ Tampilkan / Sembunyikan Gambar Letak</button>
          </div>
          <div id="partFrameWrap_${idx}" class="inline-part-preview">
            <div class="pdf-viewer-bar">
              <span>Gambar Halaman Komponen — ${escapeHtml(hit.book)} (Hal. ${hit.page})</span>
            </div>
            <iframe id="partFrame_${idx}" src="${pageUrl}" title="Letak Komponen ${escapeHtml(hit.part_no)}"></iframe>
          </div>
        </div>
      `;
    }

    function toggleInlinePartImg(frameId, url) {
      const frame = document.getElementById(frameId);
      if (!frame) return;
      const wrap = frame.parentElement;
      if (wrap.classList.contains('hidden')) {
        wrap.classList.remove('hidden');
        frame.src = url;
      } else {
        wrap.classList.add('hidden');
      }
    }

    function renderPartLookupResults() {
      const wrap = document.getElementById('partLookupResults');
      if (!wrap) return;
      const q = document.getElementById('partLookupInput')?.value || '';
      const hits = searchPartCatalog(q);
      if (hits.length === 0) {
        wrap.innerHTML = `<div class="part-hit-card"><div class="part-hit-desc">Part number atau nama komponen "<strong>${escapeHtml(q)}</strong>" belum ditemukan untuk filter <strong>${escapeHtml(formatModelLabel(selectedPartModel))}</strong>. Coba kata kunci seperti <em>gasket oil drain turbo</em>, <em>oil drain</em>, <em>turbo</em>, atau <em>240-6652</em>.</div></div>`;
        return;
      }
      wrap.innerHTML = hits.slice(0, 6).map((h, i) => buildPartPreviewHtml(h, i)).join('');
    }

    /* ASISTEN ONLINE & OFFLINE */
    function setAiMode(mode) {
      aiMode = mode;
      const bOff = document.getElementById('btnModeOffline');
      const bOn = document.getElementById('btnModeOnline');
      const onlineView = document.getElementById('onlineView');
      const offlineView = document.getElementById('offlineView');
      const caption = document.getElementById('aiModeCaption');

      bOff.className = 'mode-btn' + (mode === 'offline' ? ' active-offline' : '');
      bOn.className = 'mode-btn' + (mode === 'online' ? ' active-online' : '');

      if (mode === 'offline') {
        onlineView.classList.add('hidden');
        offlineView.classList.remove('hidden');
        caption.textContent = 'Tampilan terpisah Mode Offline (termasuk Part Number & gambar letak komponen).';
      } else {
        offlineView.classList.add('hidden');
        onlineView.classList.remove('hidden');
        caption.textContent = 'Tanya prosedur, sistem engine, maupun part number & gambar letak komponennya.';
      }
      refreshUserGreetings();
    }

    function appendUserMessage(text) {
      const welcome = document.getElementById('geminiWelcomeState');
      if (welcome) welcome.classList.add('hidden');
      const chat = document.getElementById('chatLog');
      const div = document.createElement('div');
      div.className = 'msg user';
      div.textContent = text;
      chat.appendChild(div);
      chat.scrollTop = chat.scrollHeight;
    }

    function appendAiMessage(htmlBody, refFile) {
      const welcome = document.getElementById('geminiWelcomeState');
      if (welcome) welcome.classList.add('hidden');
      const chat = document.getElementById('chatLog');
      const div = document.createElement('div');
      div.className = 'msg ai';
      div.innerHTML = `${htmlBody}<br/><span class="ref-badge">📄 Referensi File: ${escapeHtml(refFile)}</span>`;
      chat.appendChild(div);
      chat.scrollTop = chat.scrollHeight;
    }

    const AI_STOPWORDS = new Set([
      'yang', 'dan', 'atau', 'di', 'ke', 'dari', 'pada', 'untuk', 'dengan', 'dalam',
      'apa', 'bagaimana', 'gimana', 'kenapa', 'mengapa', 'kapan', 'berapa', 'mana',
      'jika', 'kalau', 'saat', 'ketika', 'itu', 'ini', 'ada', 'adalah', 'saja', 'ya', 'dong', 'nih', 'deh', 'part', 'number', 'letak', 'gambar'
    ]);

    function extractAiKeywords(text) {
      return String(text || '')
        .toLowerCase()
        .replace(/[^a-z0-9.°%/-]+/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(w => w.length >= 2 && !AI_STOPWORDS.has(w));
    }

    function scoreAiMatch(query, keywords = [], textPool = '') {
      const qLow = String(query || '').toLowerCase().trim();
      const qWords = extractAiKeywords(qLow);
      const poolLow = String(textPool || '').toLowerCase();
      let score = 0;

      if (!qLow) return 0;
      if (poolLow.includes(qLow)) score += 10;

      for (const kw of keywords) {
        const kLow = String(kw || '').toLowerCase().trim();
        if (!kLow) continue;
        if (qLow === kLow) score += 18;
        else if (qLow.includes(kLow)) score += 8;
      }

      for (const w of qWords) {
        const hasDigit = /\d/.test(w);
        if (poolLow.includes(w)) {
          score += hasDigit ? 5 : 2.5;
        }
      }

      return score;
    }

    function getPartAttachmentForQuery(q) {
      const qLow = String(q || '').toLowerCase();
      const looksLikePartQuery =
        qLow.includes('part') ||
        qLow.includes('gasket') ||
        qLow.includes('drain') ||
        qLow.includes('turbo') ||
        qLow.includes('yas') ||
        qLow.includes('yat') ||
        /\b[0-9]{1,3}[a-z0-9]{0,2}-[0-9]{4}\b/i.test(qLow);

      if (!looksLikePartQuery) return null;
      const hits = searchPartCatalog(q);
      if (!hits.length) return null;
      const top = hits[0];
      return {
        html: buildPartPreviewHtml(top, 'ai_' + Date.now()),
        ref: `${top.pdf_path} (Hal. ${top.page})`
      };
    }

    function getOnlineConfig() {
      const meta = appDB.app_meta || {};
      let saved = {};
      try {
        saved = JSON.parse(localStorage.getItem(ONLINE_CFG_KEY) || '{}');
      } catch (e) {}
      return {
        provider: saved.provider || meta.ai_provider || 'gemini',
        model: (saved.model || meta.ai_model || 'gemini-3.8-flash').trim(),
        apiKey: (saved.apiKey || meta.ai_api_key || '').trim(),
        endpoint: (saved.endpoint || meta.ai_endpoint || '').trim(),
        syncUrl: (saved.syncUrl || meta.sync_url || '').trim(),
        syncToken: (saved.syncToken || meta.sync_token || '').trim()
      };
    }

    function syncOnlineConfigInputs() {
      const cfg = getOnlineConfig();
      const pEl = document.getElementById('cfgAiProvider');
      const mEl = document.getElementById('cfgAiModel');
      const kEl = document.getElementById('cfgAiKey');
      const eEl = document.getElementById('cfgAiEndpoint');
      const suEl = document.getElementById('cfgSyncUrl');
      const stEl = document.getElementById('cfgSyncToken');
      if (pEl) pEl.value = cfg.provider;
      if (mEl) mEl.value = cfg.model;
      if (kEl) kEl.value = cfg.apiKey;
      if (eEl) eEl.value = cfg.endpoint;
      if (suEl) suEl.value = cfg.syncUrl;
      if (stEl) stEl.value = cfg.syncToken;
      refreshOnlineStatusBadge();
    }

    function onProviderChange() {
      const p = document.getElementById('cfgAiProvider')?.value || 'gemini';
      const mEl = document.getElementById('cfgAiModel');
      if (p === 'gemini' && mEl && !mEl.value.trim()) {
        mEl.value = 'gemini-3.8-flash';
      }
    }

    function toggleOnlineConfig() {
      const form = document.getElementById('onlineConfigForm');
      if (!form) return;
      form.classList.toggle('hidden');
      syncOnlineConfigInputs();
    }

    function saveOnlineSettings() {
      const cfg = {
        provider: document.getElementById('cfgAiProvider')?.value || 'gemini',
        model: (document.getElementById('cfgAiModel')?.value || 'gemini-3.8-flash').trim(),
        apiKey: (document.getElementById('cfgAiKey')?.value || '').trim(),
        endpoint: (document.getElementById('cfgAiEndpoint')?.value || '').trim(),
        syncUrl: (document.getElementById('cfgSyncUrl')?.value || '').trim(),
        syncToken: (document.getElementById('cfgSyncToken')?.value || '').trim()
      };
      localStorage.setItem(ONLINE_CFG_KEY, JSON.stringify(cfg));
      appDB.app_meta = {
        ...(appDB.app_meta || {}),
        ai_provider: cfg.provider,
        ai_model: cfg.model,
        ai_api_key: cfg.apiKey,
        ai_endpoint: cfg.endpoint,
        sync_url: cfg.syncUrl,
        sync_token: cfg.syncToken
      };
      saveDB();
      refreshOnlineStatusBadge();
      alert('Pengaturan koneksi online tersimpan di perangkat ini.');
    }

    function refreshOnlineStatusBadge() {
      const badge = document.getElementById('liveConnStatus');
      if (!badge) return;
      const cfg = getOnlineConfig();
      const hasNet = navigator.onLine;
      if (!hasNet) {
        badge.style.color = 'var(--orange)';
        badge.textContent = 'Koneksi Online: Perangkat Offline (Fallback Database Lokal Aktif)';
        return;
      }
      if (cfg.provider === 'custom' && cfg.endpoint) {
        badge.style.color = 'var(--green)';
        badge.textContent = `Koneksi Online Aktif: Custom Endpoint (${cfg.endpoint})`;
      } else if (cfg.apiKey) {
        badge.style.color = 'var(--green)';
        badge.textContent = `Koneksi Online Aktif: Gemini (${cfg.model || 'gemini-3.8-flash'})`;
      } else {
        badge.style.color = 'var(--gold)';
        badge.textContent = 'Koneksi Online: Belum Ada API Key / Endpoint (Pakai Database Lokal + Part Lookup)';
      }
    }

    function buildDatabaseContext(query) {
      const qLow = String(query || '').toLowerCase();
      const scoredDocs = [];
      (appDB.documents || []).forEach(doc => {
        (doc.sections || []).forEach(sec => {
          const pool = `${doc.title || ''} ${doc.doc_code || ''} ${sec.heading || ''} ${sec.content || ''} ${(doc.tags || []).join(' ')}`;
          const s = scoreAiMatch(qLow, doc.tags || [], pool);
          scoredDocs.push({ score: s, file: doc.file_name, title: doc.title, heading: sec.heading, content: sec.content });
        });
      });
      scoredDocs.sort((a, b) => b.score - a.score);

      const scoredQa = (appDB.offline_qa || []).map(item => {
        const pool = `${item.category || ''} ${item.question || ''} ${item.answer || ''} ${(item.keywords || []).join(' ')}`;
        return { score: scoreAiMatch(qLow, item.keywords || [], pool), item };
      }).sort((a, b) => b.score - a.score);

      const topDocs = scoredDocs.slice(0, 4).map(d =>
        `[File: ${d.file} | ${d.title} - ${d.heading}] ${d.content}`
      ).join('\n');

      const topQa = scoredQa.slice(0, 4).map(qItem =>
        `[File: ${qItem.item.reference_file} | Q: ${qItem.item.question}] ${qItem.item.answer}`
      ).join('\n');

      return {
        contextText: `REFERENSI DOKUMEN:\n${topDocs}\n\nREFERENSI Q&A:\n${topQa}`,
        topFile: (scoredDocs[0] && scoredDocs[0].score >= 2.5)
          ? scoredDocs[0].file
          : ((scoredQa[0] && scoredQa[0].score >= 2.5) ? scoredQa[0].item.reference_file : 'Database SIPANDU PLTD')
      };
    }

    function formatAiTextToHtml(text) {
      return escapeHtml(text || '')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/^[•\-]\s+/gm, '• ')
        .replace(/\n/g, '<br/>');
    }

    async function callRealOnlineAI(promptText, userName) {
      const cfg = getOnlineConfig();
      const ctx = buildDatabaseContext(promptText);
      const systemInstruction = [
        `Anda adalah asisten AI Mode Online di SIPANDU PLTD untuk ${userName} di PT Sumberdaya Sewatama / PLTD Tarakan.`,
        'Jawab pertanyaan secara luas, tuntas, dan akurat—baik topik PLTD/genset/mekanik/elektrikal maupun pengetahuan umum, teknis, atau pemecahan masalah.',
        'WAJIB langsung ke inti tanpa bertele-tele atau mutar-mutar, gunakan poin-poin (•) yang jelas, terstruktur, dan ringkas.',
        'Jika relevan dengan konteks database SIPANDU PLTD di bawah, utamakan data tersebut dan sertakan nama file referensinya.',
        ctx.contextText
      ].join('\n\n');

      if (cfg.provider === 'custom' && cfg.endpoint) {
        const headers = { 'Content-Type': 'application/json' };
        if (cfg.apiKey) headers['Authorization'] = `Bearer ${cfg.apiKey}`;
        const res = await fetch(cfg.endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            prompt: promptText,
            user: userName,
            history: onlineHistory.slice(-8),
            context: ctx.contextText,
            systemInstruction
          })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const answer = data.reply || data.answer || data.text || data.message || JSON.stringify(data);
        return { text: answer, refFile: data.reference_file || ctx.topFile };
      }

      if (!cfg.apiKey) throw new Error('NO_API_KEY');

      const modelName = cfg.model || 'gemini-3.8-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
      const contents = [
        ...onlineHistory.slice(-6).map(h => ({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        })),
        { role: 'user', parts: [{ text: promptText }] }
      ];

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { temperature: 0.35 }
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
      const replyText = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
      if (!replyText) throw new Error('Respons kosong dari server AI');
      return { text: replyText, refFile: `${ctx.topFile} • ${modelName}` };
    }

    function runLocalFallbackAnswer(q, userName) {
      const partAtt = getPartAttachmentForQuery(q);
      if (partAtt) {
        return {
          html: `<strong>Hasil Part Number & Letak Komponen untuk ${escapeHtml(userName)}:</strong>${partAtt.html}`,
          ref: partAtt.ref
        };
      }

      const qLow = q.toLowerCase();
      const tokens = extractAiKeywords(qLow);
      let bestQa = null;
      let bestQaScore = 0;
      (appDB.offline_qa || []).forEach(item => {
        const pool = `${item.category || ''} ${item.question || ''} ${item.answer || ''} ${(item.keywords || []).join(' ')}`;
        const score = scoreAiMatch(qLow, item.keywords || [], pool);
        if (score > bestQaScore) {
          bestQaScore = score;
          bestQa = item;
        }
      });

      const docHit = searchDocuments(qLow, tokens);
      const docScore = docHit ? docHit.score : 0;

      if (docHit && docScore >= bestQaScore && docScore >= 2.5) {
        return {
          html: `<strong>Untuk ${escapeHtml(userName)} (${escapeHtml(docHit.doc.title)}):</strong><br/><strong>${escapeHtml(docHit.section.heading)}:</strong> ${escapeHtml(docHit.section.content)}`,
          ref: `${docHit.doc.file_name} (Lokal)`
        };
      }
      if (bestQa && bestQaScore >= 2.5) {
        return {
          html: `<strong>Untuk ${escapeHtml(userName)} (${escapeHtml(bestQa.category)}):</strong><br/>${escapeHtml(bestQa.answer)}`,
          ref: `${bestQa.reference_file} (Lokal)`
        };
      }
      return {
        html: `Maaf ${escapeHtml(userName)}, koneksi AI online belum aktif/terjangkau dan informasi tersebut belum ditemukan di database lokal SIPANDU PLTD.`,
        ref: 'Database SIPANDU PLTD'
      };
    }

    async function askOnlineAI(e) {
      e.preventDefault();
      const input = document.getElementById('aiInput');
      const q = input.value.trim();
      if (!q) return;
      const userName = getActiveUserName();
      appendUserMessage(q);
      input.value = '';
      onlineHistory.push({ role: 'user', text: q });

      const partAtt = getPartAttachmentForQuery(q);

      const chat = document.getElementById('chatLog');
      const pendingDiv = document.createElement('div');
      pendingDiv.className = 'msg ai';
      pendingDiv.innerHTML = `<em>Memproses pertanyaan untuk ${escapeHtml(userName)}...</em>`;
      chat.appendChild(pendingDiv);
      chat.scrollTop = chat.scrollHeight;

      try {
        const liveRes = await callRealOnlineAI(q, userName);
        pendingDiv.remove();
        onlineHistory.push({ role: 'model', text: liveRes.text });
        const extraImg = partAtt ? partAtt.html : '';
        appendAiMessage(
          `<strong>Untuk ${escapeHtml(userName)}:</strong><br/>${formatAiTextToHtml(liveRes.text)}${extraImg}`,
          partAtt ? `${liveRes.refFile} | ${partAtt.ref}` : liveRes.refFile
        );
      } catch (err) {
        pendingDiv.remove();
        const fb = runLocalFallbackAnswer(q, userName);
        const note = partAtt
          ? ''
          : (err.message === 'NO_API_KEY'
            ? `<div style="font-size:11px;color:var(--gold);margin-bottom:6px;">Menampilkan hasil database lokal SIPANDU PLTD:</div>`
            : `<div style="font-size:11px;color:#FDBA74;margin-bottom:6px;">Koneksi online belum tersedia (${escapeHtml(err.message)}) — menampilkan hasil database lokal:</div>`);
        appendAiMessage(`${note}${fb.html}`, fb.ref);
      }
    }

    async function testOnlineConnection() {
      const userName = getActiveUserName();
      try {
        const res = await callRealOnlineAI('Jawab singkat: Koneksi SIPANDU PLTD siap.', userName);
        alert(`Koneksi Online Berhasil!\n\nBalasan: ${res.text}`);
      } catch (err) {
        alert(`Tes Koneksi Gagal: ${err.message}`);
      }
    }

    async function pullCloudDatabase() {
      const cfg = getOnlineConfig();
      if (!cfg.syncUrl) {
        alert('Isi URL Sinkronisasi Database Cloud terlebih dahulu.');
        return;
      }
      try {
        const headers = {};
        if (cfg.syncToken) headers['Authorization'] = `Bearer ${cfg.syncToken}`;
        const res = await fetch(cfg.syncUrl, { headers });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const cloudDb = await res.json();
        if (!cloudDb.documents || !cloudDb.offline_qa) {
          throw new Error('Format JSON cloud tidak memuat documents & offline_qa');
        }
        const mergedMeta = { ...(appDB.app_meta || {}), ...(cloudDb.app_meta || {}) };
        appDB = { ...cloudDb, app_meta: mergedMeta };
        saveDB();
        renderHomeSearchResults();
        onCategoryChange();
        renderCoolantTable();
        renderDevList();
        renderProfileTab();
        alert('Database berhasil ditarik dari cloud.');
      } catch (err) {
        alert(`Gagal tarik DB cloud: ${err.message}`);
      }
    }

    async function pushCloudDatabase() {
      const cfg = getOnlineConfig();
      if (!cfg.syncUrl) {
        alert('Isi URL Sinkronisasi Database Cloud terlebih dahulu.');
        return;
      }
      try {
        const headers = { 'Content-Type': 'application/json' };
        if (cfg.syncToken) headers['Authorization'] = `Bearer ${cfg.syncToken}`;
        const payload = JSON.parse(JSON.stringify(appDB));
        if (payload.app_meta) {
          delete payload.app_meta.ai_api_key;
          delete payload.app_meta.sync_token;
        }
        const res = await fetch(cfg.syncUrl, {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        alert('Database berhasil dikirim ke cloud.');
      } catch (err) {
        alert(`Gagal kirim DB ke cloud: ${err.message}`);
      }
    }

    function searchOfflineMode(e) {
      e.preventDefault();
      const input = document.getElementById('offlineSearchInput');
      const box = document.getElementById('offlineResultBox');
      const q = input.value.trim();
      if (!q) return;

      const userName = getActiveUserName();
      const partAtt = getPartAttachmentForQuery(q);
      if (partAtt) {
        box.innerHTML = `
          <div style="font-weight:800;color:var(--green);margin-bottom:4px;">Hasil Offline Part Number & Letak Komponen untuk ${escapeHtml(userName)}</div>
          ${partAtt.html}
          <span class="ref-badge">📄 Referensi File: ${escapeHtml(partAtt.ref)}</span>
        `;
        return;
      }

      const qLow = q.toLowerCase();
      const tokens = qLow.split(/[^a-z0-9]+/).filter(t => t.length >= 2);

      let bestQa = null;
      let bestScore = 0;
      (appDB.offline_qa || []).forEach(item => {
        let score = 0;
        (item.keywords || []).forEach(kw => {
          if (qLow.includes(kw.toLowerCase())) score += 4;
        });
        tokens.forEach(tok => {
          if (item.question.toLowerCase().includes(tok)) score += 1.5;
          if (item.answer.toLowerCase().includes(tok)) score += 1.5;
        });
        if (score > bestScore) {
          bestScore = score;
          bestQa = item;
        }
      });

      if (bestQa && bestScore >= 2.5) {
        box.innerHTML = `
          <div style="font-weight:800;color:var(--green);margin-bottom:4px;">Hasil Offline untuk ${escapeHtml(userName)} — ${escapeHtml(bestQa.category)}</div>
          <div style="font-weight:700;color:#fff;margin-bottom:6px;">${escapeHtml(bestQa.question)}</div>
          <div>${escapeHtml(bestQa.answer)}</div>
          <span class="ref-badge">📄 Referensi File: ${escapeHtml(bestQa.reference_file)}</span>
        `;
      } else {
        box.innerHTML = `<div style="color:#FDBA74;">Tidak ditemukan kasus offline yang cocok untuk "<strong>${escapeHtml(q)}</strong>", ${escapeHtml(userName)}.</div>`;
      }
    }

    function searchDocuments(qLow, tokens) {
      let best = null;
      appDB.documents.forEach(doc => {
        let tagBonus = 0;
        (doc.tags || []).forEach(tg => {
          const tLow = String(tg || '').toLowerCase().trim();
          if (!tLow) return;
          if (qLow === tLow) tagBonus += 12;
          else if (qLow.includes(tLow)) tagBonus += 6;
        });
        (doc.sections || []).forEach(sec => {
          const hay = `${doc.title || ''} ${doc.summary || ''} ${sec.heading || ''} ${sec.content || ''}`;
          const score = tagBonus + scoreAiMatch(qLow, [], hay);
          if (score >= 2.5 && (!best || score > best.score)) {
            best = { doc, section: sec, score };
          }
        });
      });
      return best;
    }

    /* DATABASE BERTINGKAT: DAFTAR JUDUL -> DAFTAR ISI FILE */
    function getFilteredDocs() {
      const kw = (document.getElementById('docSearch')?.value || '').toLowerCase().trim();
      const cat = document.getElementById('docCatFilter')?.value || 'ALL';
      return appDB.documents.filter(d => {
        const matchCat = cat === 'ALL' || d.category === cat;
        const matchSub = cat !== 'System Engine' || selectedSystemSub === 'ALL' || d.sub_system === selectedSystemSub;
        const matchKw = !kw || (d.title + ' ' + d.file_name + ' ' + d.doc_code + ' ' + d.summary + ' ' + (d.sub_system || '') + ' ' + (d.tags || []).join(' ')).toLowerCase().includes(kw);
        return matchCat && matchSub && matchKw;
      });
    }

    function renderDatabaseTitles() {
      const listEl = document.getElementById('docTitleList');
      const filesSection = document.getElementById('docFilesSection');
      if (!listEl) return;

      const filtered = getFilteredDocs();
      listEl.innerHTML = '';

      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="doc-card"><p class="doc-sum">Tidak ada judul dokumen yang sesuai.</p></div>`;
        filesSection.classList.add('hidden');
        return;
      }

      if (selectedDocTitleId && !filtered.some(d => d.id === selectedDocTitleId)) {
        selectedDocTitleId = null;
        filesSection.classList.add('hidden');
      }

      filtered.forEach(doc => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'title-item-btn' + (doc.id === selectedDocTitleId ? ' active' : '');
        const subInfo = doc.sub_system ? ` • ${doc.sub_system}` : '';
        btn.innerHTML = `
          <div>
            <div class="title-item-main">${escapeHtml(doc.title)}</div>
            <div class="title-item-meta">${escapeHtml(doc.category)}${escapeHtml(subInfo)} • ${escapeHtml(doc.doc_code)}</div>
          </div>
          <span class="title-item-badge">${doc.id === selectedDocTitleId ? 'Terbuka' : 'Lihat Isi'}</span>
        `;
        btn.onclick = () => selectDocTitle(doc.id);
        listEl.appendChild(btn);
      });

      if (selectedDocTitleId) {
        renderSelectedTitleFiles();
      }
    }

    function selectDocTitle(docId) {
      selectedDocTitleId = docId;
      renderDatabaseTitles();
      renderSelectedTitleFiles();
      document.getElementById('docFilesSection').classList.remove('hidden');
    }

    function clearSelectedTitle() {
      selectedDocTitleId = null;
      document.getElementById('docFilesSection').classList.add('hidden');
      renderDatabaseTitles();
    }

    function renderSelectedTitleFiles() {
      const grid = document.getElementById('docGrid');
      const heading = document.getElementById('selectedTitleHeading');
      const doc = appDB.documents.find(d => d.id === selectedDocTitleId);
      if (!grid || !doc) return;

      heading.textContent = `Daftar Isi File — ${doc.title}`;
      grid.innerHTML = '';
      grid.appendChild(createDocCardElement(doc));
    }

    function createDocCardElement(doc) {
      const card = document.createElement('div');
      card.className = 'doc-card';
      const isLiked = userProfile.likedIds.includes(doc.id);
      const pdfBtn = doc.pdf_path
        ? `<button type="button" class="btn-sm cyan" onclick="openDocPdf('${doc.id}')">📑 Baca PDF</button>`
        : '';
      const subTag = doc.sub_system ? ` • ${doc.sub_system}` : '';

      card.innerHTML = `
        <div>
          <span class="doc-cat">${escapeHtml(doc.category)}${escapeHtml(subTag)} • ${escapeHtml(doc.doc_code)}</span>
          <div class="doc-title">${escapeHtml(doc.title)}</div>
          <div class="doc-file">📄 ${escapeHtml(doc.file_name)}</div>
          <p class="doc-sum" style="margin-top:8px;">${escapeHtml(doc.summary)}</p>
        </div>
        <div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;">
          <button class="btn-sm gold" style="flex:1;" onclick="openDocModal('${doc.id}')">📖 Baca Ringkasan</button>
          <button class="btn-sm ${isLiked ? 'liked' : ''}" onclick="toggleLikeDoc('${doc.id}')">${isLiked ? '★ Disukai' : '☆ Suka'}</button>
          ${pdfBtn}
        </div>
      `;
      return card;
    }

    /* PROFIL */
    function recordContinueReading(doc) {
      userProfile.continueReading = [
        { id: doc.id, title: doc.title, file_name: doc.file_name, category: doc.category, updatedAt: new Date().toLocaleString('id-ID') },
        ...userProfile.continueReading.filter(item => item.id !== doc.id)
      ].slice(0, 8);
      saveUserProfile();
      renderProfileTab();
    }

    function recordDownloadedFile(id, fileName, title) {
      userProfile.downloads = [
        { id, file_name: fileName, title: title || fileName, downloadedAt: new Date().toLocaleString('id-ID') },
        ...userProfile.downloads.filter(item => item.file_name !== fileName)
      ].slice(0, 12);
      saveUserProfile();
      renderProfileTab();
    }

    function toggleLikeDoc(docId) {
      if (userProfile.likedIds.includes(docId)) {
        userProfile.likedIds = userProfile.likedIds.filter(id => id !== docId);
      } else {
        userProfile.likedIds = [docId, ...userProfile.likedIds];
      }
      saveUserProfile();
      renderHomeSearchResults();
      if (selectedDocTitleId) renderSelectedTitleFiles();
      renderProfileTab();
    }

    function renderProfileTab() {
      const nameEl = document.getElementById('profileUserName');
      const metaEl = document.getElementById('profileUserMeta');
      const dlEl = document.getElementById('profileDownloadedList');
      const contEl = document.getElementById('profileContinueList');
      const likeEl = document.getElementById('profileLikedList');

      if (!nameEl || !dlEl || !contEl || !likeEl) return;

      const activeName = getActiveUserName();
      nameEl.textContent = activeName;
      metaEl.textContent = `Role: ${currentUser ? currentUser.role : 'Operator'} • SIPANDU PLTD`;

      if (userProfile.downloads.length === 0) {
        dlEl.innerHTML = `<div class="profile-item"><span class="doc-sum">Belum ada file yang didownload.</span></div>`;
      } else {
        dlEl.innerHTML = userProfile.downloads.map(item => `
          <div class="profile-item">
            <div>
              <div style="font-size:13px;font-weight:800;color:#fff;">${escapeHtml(item.file_name)}</div>
              <div style="font-size:11px;color:var(--text-muted);">${escapeHtml(item.title)} • ${escapeHtml(item.downloadedAt)}</div>
            </div>
            <button type="button" class="btn-sm gold" onclick="openDocModal('${item.id}')">Buka</button>
          </div>
        `).join('');
      }

      if (userProfile.continueReading.length === 0) {
        contEl.innerHTML = `<div class="profile-item"><span class="doc-sum">Belum ada riwayat bacaan.</span></div>`;
      } else {
        contEl.innerHTML = userProfile.continueReading.map(item => `
          <div class="profile-item">
            <div>
              <div style="font-size:13px;font-weight:800;color:#fff;">${escapeHtml(item.title)}</div>
              <div style="font-size:11px;color:var(--cyan);">${escapeHtml(item.file_name)} • ${escapeHtml(item.updatedAt)}</div>
            </div>
            <button type="button" class="btn-sm gold" onclick="openDocModal('${item.id}')">Lanjutkan Membaca</button>
          </div>
        `).join('');
      }

      const likedDocs = userProfile.likedIds
        .map(id => appDB.documents.find(d => d.id === id))
        .filter(Boolean);

      if (likedDocs.length === 0) {
        likeEl.innerHTML = `<div class="profile-item"><span class="doc-sum">Belum ada judul yang disukai.</span></div>`;
      } else {
        likeEl.innerHTML = likedDocs.map(doc => `
          <div class="profile-item">
            <div>
              <div style="font-size:13px;font-weight:800;color:#fff;">${escapeHtml(doc.title)}</div>
              <div style="font-size:11px;color:var(--gold);">${escapeHtml(doc.category)} • ${escapeHtml(doc.file_name)}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn-sm gold" onclick="openDocModal('${doc.id}')">Baca</button>
              <button type="button" class="btn-sm danger" onclick="toggleLikeDoc('${doc.id}')">Hapus</button>
            </div>
          </div>
        `).join('');
      }
    }

    function togglePdfViewer(show, pdfUrl, labelText = '') {
      const box = document.getElementById('mPdfViewer');
      const frame = document.getElementById('mPdfFrame');
      const barTitle = document.getElementById('mPdfBarTitle');
      if (!box || !frame) return;
      if (show && pdfUrl) {
        if (barTitle && labelText) barTitle.textContent = labelText;
        frame.src = pdfUrl;
        box.classList.remove('hidden');
      } else {
        frame.src = '';
        box.classList.add('hidden');
      }
    }

    function openDocPdf(id) {
      const doc = appDB.documents.find(d => d.id === id);
      if (!doc || !doc.pdf_path) return;
      openDocModal(id, true);
    }

    function openDocModal(id, autoShowPdf = false) {
      const doc = appDB.documents.find(d => d.id === id);
      if (!doc) return;

      recordContinueReading(doc);

      document.getElementById('mCat').textContent = `${doc.category}${doc.sub_system ? ' • ' + doc.sub_system : ''} • ${doc.doc_code}`;
      document.getElementById('mTitle').textContent = doc.title;
      document.getElementById('mFile').textContent = `Referensi File: ${doc.file_name}`;

      const pdfLink = document.getElementById('mPdfLink');
      const encodedUrl = doc.pdf_path ? encodeURI(doc.pdf_path) : '';
      if (encodedUrl) {
        pdfLink.href = encodedUrl;
        pdfLink.onclick = () => recordDownloadedFile(doc.id, doc.file_name, doc.title);
        pdfLink.classList.remove('hidden');
      } else {
        pdfLink.classList.add('hidden');
      }

      if (autoShowPdf && encodedUrl) {
        togglePdfViewer(true, encodedUrl, `Pratinjau Dokumen — ${doc.file_name}`);
      } else {
        togglePdfViewer(false);
      }

      const secWrap = document.getElementById('mSections');
      secWrap.innerHTML = '';
      (doc.sections || []).forEach(s => {
        const div = document.createElement('div');
        div.className = 'sec-block';
        div.innerHTML = `<h4>${escapeHtml(s.heading)}</h4><p>${escapeHtml(s.content)}</p>`;
        secWrap.appendChild(div);
      });
      document.getElementById('docModal').classList.remove('hidden');
    }

    function closeModal() {
      togglePdfViewer(false);
      document.getElementById('docModal').classList.add('hidden');
    }

    function renderCoolantTable() {
      const tbody = document.getElementById('coolantTbody');
      tbody.innerHTML = '';
      appDB.coolant_table.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${r.no}</td><td><strong>${escapeHtml(r.prefix)}</strong></td><td>${escapeHtml(r.type)}</td><td>${r.kva}</td>
          <td>${r.engine}</td><td>${r.radiator}</td><td style="color:var(--gold);font-weight:800;">${r.total}</td>
          <td style="color:var(--green);font-weight:800;">${r.sca}</td><td>${r.ac_rad}</td><td>${r.ac_sca}</td>
          <td>${escapeHtml(r.maker)}</td><td>${escapeHtml(r.spec)}</td>
        `;
        tbody.appendChild(tr);
      });
    }

    function renderDevList() {
      const list = document.getElementById('devDocList');
      if (!list) return;
      list.innerHTML = '';
      appDB.documents.forEach(doc => {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;background:#091526;padding:10px;border-radius:10px;border:1px solid #1E3A63;';
        row.innerHTML = `
          <div>
            <div style="font-size:13px;font-weight:800;">${escapeHtml(doc.title)}</div>
            <div style="font-size:11px;color:var(--cyan);">${escapeHtml(doc.category)} | ${escapeHtml(doc.file_name)}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn-sm gold" onclick="editDocDev('${doc.id}')">✏️ Edit</button>
            <button class="btn-sm danger" onclick="deleteDocDev('${doc.id}')">🗑️ Hapus</button>
          </div>
        `;
        list.appendChild(row);
      });
    }

    function editDocDev(id) {
      const doc = appDB.documents.find(d => d.id === id);
      if (!doc) return;
      document.getElementById('devFormTitle').textContent = '✏️ Edit Dokumen: ' + doc.title;
      document.getElementById('editDocId').value = doc.id;
      document.getElementById('devCat').value = doc.category;
      document.getElementById('devFileName').value = doc.file_name;
      document.getElementById('devDocCode').value = doc.doc_code;
      document.getElementById('devTitle').value = doc.title;
      document.getElementById('devSummary').value = doc.summary;
      document.getElementById('devContent').value = (doc.sections || []).map(s => s.heading + ': ' + s.content).join('\n\n');
      document.getElementById('devTags').value = (doc.tags || []).join(', ');
      document.getElementById('tabDev').scrollIntoView({ behavior: 'smooth' });
    }

    function clearDevForm() {
      document.getElementById('devFormTitle').textContent = '➕ Tambah / Edit Dokumen Database';
      document.getElementById('editDocId').value = '';
      document.getElementById('devFileName').value = '';
      document.getElementById('devDocCode').value = '';
      document.getElementById('devTitle').value = '';
      document.getElementById('devSummary').value = '';
      document.getElementById('devContent').value = '';
      document.getElementById('devTags').value = '';
    }

    function saveDocDev() {
      const editId = document.getElementById('editDocId').value;
      const category = document.getElementById('devCat').value;
      const file_name = document.getElementById('devFileName').value.trim();
      const doc_code = document.getElementById('devDocCode').value.trim() || 'CUSTOM-DOC';
      const title = document.getElementById('devTitle').value.trim();
      const summary = document.getElementById('devSummary').value.trim();
      const rawContent = document.getElementById('devContent').value.trim();
      const tags = document.getElementById('devTags').value.split(',').map(t => t.trim()).filter(Boolean);

      if (!file_name || !title || !rawContent) {
        alert('Nama File Referensi, Judul Dokumen, dan Isi Materi wajib diisi.');
        return;
      }

      const sections = rawContent.split('\n\n').map((block, idx) => {
        const parts = block.split(':');
        if (parts.length > 1) {
          return { heading: parts[0].trim(), content: parts.slice(1).join(':').trim() };
        }
        return { heading: 'Bagian ' + (idx + 1), content: block.trim() };
      });

      if (editId) {
        const idx = appDB.documents.findIndex(d => d.id === editId);
        if (idx !== -1) {
          appDB.documents[idx] = { ...appDB.documents[idx], category, file_name, pdf_path: file_name, doc_code, title, summary, sections, tags };
        }
      } else {
        appDB.documents.unshift({
          id: 'DOC-' + Date.now(),
          category, sub_system: '', file_name, pdf_path: file_name, doc_code, title, summary, sections, tags
        });
      }

      saveDB();
      renderHomeSearchResults();
      onCategoryChange();
      renderDevList();
      renderProfileTab();
      clearDevForm();
      alert('Database berhasil diperbarui!');
    }

    function deleteDocDev(id) {
      if (!confirm('Hapus dokumen ini dari database?')) return;
      appDB.documents = appDB.documents.filter(d => d.id !== id);
      saveDB();
      renderHomeSearchResults();
      onCategoryChange();
      renderDevList();
      renderProfileTab();
    }

    function saveOfflineQA() {
      const category = document.getElementById('qaCat').value.trim() || 'Umum Site';
      const reference_file = document.getElementById('qaRef').value.trim();
      const question = document.getElementById('qaQuestion').value.trim();
      const answer = document.getElementById('qaAnswer').value.trim();
      const keywords = document.getElementById('qaKeywords').value.split(',').map(k => k.trim()).filter(Boolean);

      if (!reference_file || !question || !answer) {
        alert('Nama File Referensi, Pertanyaan, dan Jawaban wajib diisi.');
        return;
      }
      appDB.offline_qa.unshift({
        id: 'QA-' + Date.now(),
        category, keywords, question, answer, reference_file
      });
      saveDB();
      document.getElementById('qaCat').value = '';
      document.getElementById('qaRef').value = '';
      document.getElementById('qaQuestion').value = '';
      document.getElementById('qaAnswer').value = '';
      document.getElementById('qaKeywords').value = '';
      alert('Pertanyaan & Jawaban Mode Offline berhasil ditambahkan!');
    }

    function exportDatabaseJSON() {
      const blob = new Blob([JSON.stringify(appDB, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'sipandu_database_backup.json';
      a.click();
    }

    function importDatabaseJSON(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (parsed.documents && parsed.offline_qa) {
            appDB = parsed;
            saveDB();
            renderHomeSearchResults();
            onCategoryChange();
            renderCoolantTable();
            renderDevList();
            renderProfileTab();
            alert('Database JSON berhasil diimpor!');
          } else {
            alert('Format JSON tidak valid.');
          }
        } catch (err) {
          alert('Gagal membaca file JSON.');
        }
      };
      reader.readAsText(file);
    }

    function resetDatabase() {
      if (!confirm('Kembalikan seluruh database ke pengaturan awal?')) return;
      appDB = JSON.parse(JSON.stringify(DEFAULT_DB));
      saveDB();
      renderHomeSearchResults();
      onCategoryChange();
      renderCoolantTable();
      renderDevList();
      renderProfileTab();
      alert('Database berhasil di-reset ke bawaan.');
    }
