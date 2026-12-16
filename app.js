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
    version: "3.0.0",
    ai_provider: "gemini",
    ai_model: "gemini-2.5-flash",
    ai_api_key: "",
    ai_endpoint: "",
    sync_url: "https://script.google.com/macros/s/AKfycbyyY1qw4Wdtex2JjznBlrOKvAXG96JI_tWjJtkgxjbN5yP2iqVDwjSo4YMJiFXCv0aiOA/exec",
    sync_token: ""
  },
  credentials: {
    operator: { user: "PLTD", pass: "Operator", role: "Operator (Ops Grup)", roleKey: "operator", access: "Operasional & Ruang Belajar" },
    trainer: { user: "PLTD", pass: "Trainer", role: "Trainer / Site Leader", roleKey: "trainer", access: "Operasional, Ruang Mengajar & Rekap Skor" },
    developer: { user: "Rayhan", pass: "Anantha05", devCode: "clenzy", role: "Developer", roleKey: "developer", access: "All Access + Log & Masukan" }
  },
  documents: [],
  offline_qa: [],
  coolant_table: []
};

const STORAGE_KEY = 'sipandu_pltd_db_v3';
const SESSION_KEY = 'sipandu_pltd_session_v4';
const USER_PROFILE_KEY = 'sipandu_pltd_user_profile_v2';
const ONLINE_CFG_KEY = 'sipandu_pltd_online_cfg_v1';
const DEVICE_ID_KEY = 'sipandu_device_id_v1';
const LAST_IP_KEY = 'sipandu_last_ip_v1';
const ACCESS_LOGS_KEY = 'sipandu_access_logs_v1';
const PENDING_LOGS_KEY = 'sipandu_pending_logs_v1';
const TRAINING_MATERI_KEY = 'sipandu_training_materi_v1';
const TRAINING_SOAL_KEY = 'sipandu_training_soal_v1';
const OPERATOR_SCORES_KEY = 'sipandu_operator_scores_v1';
const FEEDBACK_LIST_KEY = 'sipandu_feedback_list_v1';

const MOTIVATION_POOL = [
  "Mesin yang andal lahir dari operator yang teliti — satu pengecekan hari ini menyelamatkan ribuan jam operasi esok hari.",
  "Disiplin membaca Work Instruction bukan memperlambat kerja, melainkan memastikan setiap langkah aman dan presisi.",
  "Belajar sedikit demi sedikit di sela shift itu ibarat menabung daya: kecil tiap hari, besar saat dibutuhkan.",
  "Kualitas operasi PLTD bukan hanya soal tegangan dan frekuensi stabil, tetapi juga kekompakan dan ketelitian tim di lapangan.",
  "Setiap parameter yang dicatat dengan jujur dan teliti adalah kunci mencegah gangguan sebelum terjadi.",
  "Operator hebat bukan yang tidak pernah menemui kendala, melainkan yang tenang, patuh prosedur, dan cepat bertindak tepat.",
  "Ilmu mesin terus berkembang; terus belajar di Ruang Belajar membuat kita selalu siap menghadapi tantangan teknis di site."
];

const PANTUN_POOL = [
  "Beli kopi hangat di pinggir dermaga,\nPulangnya mampir beli pisang goreng.\nKalau parameter genset terus terjaga,\nHati operator pun ikut senang dan tenang!",
  "Jalan-jalan ke Tarakan naik perahu,\nJangan lupa bawa bekal ubi rebus.\nKalau baca WI jangan setengah tahu,\nBiar kerja lancar dan jaringan tak putus!",
  "Pagi-pagi minum teh melati,\nSambil mengecek tekanan oli dan suhu.\nOperator sigap bekerja sepenuh hati,\nMesin sehat listrik menyala selalu!",
  "Ke bengkel mencari kunci pas,\nKetemu baut ukurannya pas sekali.\nKalau belajar di SiPandu tak pernah malas,\nSkor tinggi dapat, ilmu pun makin ahli!",
  "Langit cerah di atas PLTD,\nAngin bertiup sejuk terasa.\nCek filter RVMF jangan sampai lupa,\nBiar suplai solar mengalir sentosa!",
  "Makan siang pakai ikan bakar,\nSambalnya pedas bikin semangat.\nKalau di lapangan tetap sabar dan sadar,\nSemua pekerjaan selesai dengan selamat!"
];

let appDB = loadDB();
let currentUser = null;
let aiMode = 'online';
let selectedDocTitleId = null;
let selectedSystemSub = 'ALL';
let selectedPartModel = 'ALL';
let userProfile = loadUserProfile();
let onlineHistory = [];
let FULL_PART_CATALOG = [];
let activeBelajarMateriId = null;
let speechRecognition = null;
let isVoiceListening = false;

fetch('sipandu_database.json')
  .then(r => r.json())
  .then(data => {
    if (data && Array.isArray(data.documents)) {
      DEFAULT_DB = data;
      DEFAULT_DB.credentials = {
        operator: { user: "PLTD", pass: "Operator", role: "Operator (Ops Grup)", roleKey: "operator", access: "Operasional & Ruang Belajar" },
        trainer: { user: "PLTD", pass: "Trainer", role: "Trainer / Site Leader", roleKey: "trainer", access: "Operasional, Ruang Mengajar & Rekap Skor" },
        developer: { user: "Rayhan", pass: "Anantha05", devCode: "clenzy", role: "Developer", roleKey: "developer", access: "All Access + Log & Masukan" }
      };
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        appDB = JSON.parse(JSON.stringify(DEFAULT_DB));
        updateStatusText();
        renderHomeSearchResults();
        renderPartLookupResults();
        onCategoryChange();
        renderCoolantTable();
        renderDevList();
        renderProfileTab();
        populateLocalDocDropdown();
      }
    }
  })
  .catch(() => {});

fetch('parts_catalog_full.json')
  .then(r => r.json())
  .then(rows => {
    if (!Array.isArray(rows)) return;
    FULL_PART_CATALOG = rows.map(r => {
      if (Array.isArray(r)) {
        return { part_no: r[0] || '', name: r[1] || '', book: r[2] || '', pdf_path: r[3] || '', page: r[4] || '', location: r[5] || '' };
      }
      return { part_no: r.part_no || r.part_number || '', name: r.name || '', book: r.book || r.category || '', pdf_path: r.pdf_path || '', page: r.page || '', location: r.location || r.notes || '' };
    });
  })
  .catch(() => {
    FULL_PART_CATALOG = PART_LOOKUP_INDEX;
  });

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
      if (parsed && Array.isArray(parsed.documents)) {
        parsed.credentials = {
          operator: { user: "PLTD", pass: "Operator", role: "Operator (Ops Grup)", roleKey: "operator", access: "Operasional & Ruang Belajar" },
          trainer: { user: "PLTD", pass: "Trainer", role: "Trainer / Site Leader", roleKey: "trainer", access: "Operasional, Ruang Mengajar & Rekap Skor" },
          developer: { user: "Rayhan", pass: "Anantha05", devCode: "clenzy", role: "Developer", roleKey: "developer", access: "All Access + Log & Masukan" }
        };
        return parsed;
      }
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
  if (currentUser && currentUser.fullName && currentUser.fullName.trim()) {
    return currentUser.fullName.trim();
  }
  if (userProfile.displayName && userProfile.displayName.trim()) {
    return userProfile.displayName.trim();
  }
  return currentUser ? currentUser.user : 'User';
}

function isDeveloper() {
  return currentUser && (currentUser.roleKey === 'developer' || currentUser.role === 'Developer');
}

function isTrainerOrDev() {
  return currentUser && (
    currentUser.roleKey === 'trainer' ||
    currentUser.roleKey === 'developer' ||
    currentUser.role === 'Trainer / Site Leader' ||
    currentUser.role === 'Trainer' ||
    currentUser.role === 'Developer'
  );
}

/* =========================================================================
   BAGIAN 1: KEAMANAN WEB/APK, LOG LOGIN REAL-TIME, RESET HARIAN & PDF (DEVELOPER)
   ========================================================================= */
const DAILY_LOG_DATE_KEY = 'sipandu_log_active_date_v2';
const DAILY_LOG_ARCHIVE_KEY = 'sipandu_daily_log_archives_v2';
const SHARED_APP_LOG_STORE_KEY = 'sipandu_shared_app_logs_v2';

function getTodayWitaDate() {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Makassar',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());
  } catch (e) {
    return new Date().toISOString().slice(0, 10);
  }
}

function formatWitaDateTime(dateObj = new Date()) {
  try {
    return dateObj.toLocaleString('id-ID', { timeZone: 'Asia/Makassar' });
  } catch (e) {
    return dateObj.toLocaleString('id-ID');
  }
}

function detectAccessSource() {
  const isStandalone =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true ||
    document.URL.startsWith('file:') ||
    !!window.Capacitor ||
    !!window.cordova;
  return isStandalone ? 'APK' : 'Link Web';
}

function getDeviceId() {
  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
    const ts = Date.now().toString(36).toUpperCase().slice(-4);
    id = `DEV-${ts}-${rand}`;
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}

function getKnownIpAddress() {
  return localStorage.getItem(LAST_IP_KEY) || 'Offline/Unknown';
}

async function refreshPublicIpAddress() {
  if (!navigator.onLine) return getKnownIpAddress();
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    const res = await fetch('https://api.ipify.org?format=json', { signal: ctrl.signal });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data && data.ip) {
        localStorage.setItem(LAST_IP_KEY, data.ip);
        return data.ip;
      }
    }
  } catch (e) {}
  return getKnownIpAddress();
}

function getDailyArchives() {
  try {
    return JSON.parse(localStorage.getItem(DAILY_LOG_ARCHIVE_KEY) || '{}');
  } catch (e) {
    return {};
  }
}

function saveDailyArchives(archives) {
  const keys = Object.keys(archives).sort().slice(-30);
  const trimmed = {};
  keys.forEach(k => { trimmed[k] = archives[k]; });
  localStorage.setItem(DAILY_LOG_ARCHIVE_KEY, JSON.stringify(trimmed));
}

function checkAndRolloverDailyLogs() {
  const today = getTodayWitaDate();
  const savedDate = localStorage.getItem(DAILY_LOG_DATE_KEY);
  let currentLogs = [];
  try {
    currentLogs = JSON.parse(localStorage.getItem(ACCESS_LOGS_KEY) || '[]');
  } catch (e) {
    currentLogs = [];
  }

  if (!savedDate) {
    localStorage.setItem(DAILY_LOG_DATE_KEY, today);
    return currentLogs;
  }

  if (savedDate !== today) {
    if (currentLogs.length > 0) {
      const archives = getDailyArchives();
      const existingPrev = Array.isArray(archives[savedDate]) ? archives[savedDate] : [];
      const mergedMap = new Map();
      [...existingPrev, ...currentLogs].forEach(item => mergedMap.set(item.id, item));
      archives[savedDate] = Array.from(mergedMap.values());
      saveDailyArchives(archives);
    }
    localStorage.setItem(ACCESS_LOGS_KEY, JSON.stringify([]));
    localStorage.setItem(SHARED_APP_LOG_STORE_KEY, JSON.stringify([]));
    localStorage.setItem(DAILY_LOG_DATE_KEY, today);
    return [];
  }

  return currentLogs;
}

function getLocalAccessLogs() {
  return checkAndRolloverDailyLogs();
}

function saveLocalAccessLogs(logs) {
  const today = getTodayWitaDate();
  const todayOnly = (logs || []).filter(item => !item.logDate || item.logDate === today);
  localStorage.setItem(ACCESS_LOGS_KEY, JSON.stringify(todayOnly.slice(0, 600)));
  localStorage.setItem(SHARED_APP_LOG_STORE_KEY, JSON.stringify(todayOnly.slice(0, 600)));
}

function normalizeSheetLogRow(row, idx = 0) {
  const today = getTodayWitaDate();
  const tsRaw = row.timestamp || formatWitaDateTime(new Date());
  const fullName = row.nama_lengkap || row.fullname || row.nama || 'User';
  const role = row.role || row.peran || 'Operator (Ops Grup)';
  const deviceId = row.device_id || row.deviceid || '-';
  const ipAddress = row.ip_address || row.ipaddress || row.ip || 'Offline/Unknown';
  const action = row.aksi || row.action || 'LOGIN_APLIKASI';
  const detailFile = row.detail_file || row.detailfile || '-';
  const rawDate = row.logdate || row.log_date || (typeof tsRaw === 'string' && /^\d{4}-\d{2}-\d{2}/.test(tsRaw) ? tsRaw.slice(0, 10) : today);
  const parsedEpoch = Date.parse(tsRaw);
  const epochMs = Number.isFinite(parsedEpoch) ? parsedEpoch : (Date.now() - idx * 1000);

  return {
    id: row.id || `SHEET-${rawDate}-${idx}-${fullName}-${deviceId}`,
    epochMs,
    logDate: rawDate,
    timestamp: String(tsRaw),
    fullName: String(fullName),
    role: String(role),
    deviceId: String(deviceId),
    ipAddress: String(ipAddress),
    accessSource: String(detailFile).toLowerCase().includes('apk') ? 'APK' : 'Link Web',
    action: String(action),
    detailFile: String(detailFile),
    statusSync: 'Synced'
  };
}

function mergeIncomingLogs(incomingList) {
  if (!Array.isArray(incomingList) || !incomingList.length) return;
  const today = getTodayWitaDate();
  const current = getLocalAccessLogs();
  const byKey = new Map();

  current.forEach(item => {
    const k = `${item.timestamp || ''}__${item.fullName || ''}__${item.deviceId || ''}__${item.action || ''}`;
    byKey.set(k, item);
  });

  incomingList.forEach((rawItem, idx) => {
    const norm = (rawItem && rawItem.fullName && rawItem.logDate)
      ? { ...rawItem, statusSync: 'Synced' }
      : normalizeSheetLogRow(rawItem, idx);
    if (!norm.logDate || norm.logDate === today) {
      const k = `${norm.timestamp || ''}__${norm.fullName || ''}__${norm.deviceId || ''}__${norm.action || ''}`;
      byKey.set(k, norm);
    }
  });

  const merged = Array.from(byKey.values()).sort((a, b) => (b.epochMs || 0) - (a.epochMs || 0));
  saveLocalAccessLogs(merged);
}

function getPendingLogs() {
  try {
    return JSON.parse(localStorage.getItem(PENDING_LOGS_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function savePendingLogs(list) {
  localStorage.setItem(PENDING_LOGS_KEY, JSON.stringify(list.slice(0, 300)));
  updatePendingBadge();
}

function updatePendingBadge() {
  const badge = document.getElementById('pendingLogBadge');
  if (!badge) return;
  const count = getPendingLogs().length;
  badge.textContent = `Antrean Offline: ${count}`;
}

async function recordActivityLog(actionType, detailFile = '-') {
  if (!currentUser) return;
  checkAndRolloverDailyLogs();
  const today = getTodayWitaDate();
  const nowStr = formatWitaDateTime(new Date());
  const ip = navigator.onLine ? await refreshPublicIpAddress() : getKnownIpAddress();
  const sourceChannel = detectAccessSource();

  const entry = {
    id: 'LOG-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    epochMs: Date.now(),
    logDate: today,
    timestamp: nowStr,
    fullName: getActiveUserName(),
    role: currentUser.role,
    deviceId: getDeviceId(),
    ipAddress: ip,
    accessSource: sourceChannel,
    action: actionType,
    detailFile: detailFile || '-',
    statusSync: navigator.onLine ? 'Synced' : 'Pending'
  };

  const allLogs = getLocalAccessLogs();
  allLogs.unshift(entry);
  saveLocalAccessLogs(allLogs);

  const pending = getPendingLogs();
  pending.push(entry);
  savePendingLogs(pending);

  if (navigator.onLine) {
    await pushLogsToAppBackend(false);
  }
  if (isDeveloper()) {
    renderDevAccessLogGroups();
  }
}

async function pushLogsToAppBackend(showAlert = false) {
  const pending = getPendingLogs();
  const cfg = getOnlineConfig();
  if (!pending.length) {
    if (showAlert) alert('Semua riwayat login & akses sudah tersinkron di aplikasi.');
    return;
  }
  if (!cfg.syncUrl || !navigator.onLine) {
    if (showAlert) {
      alert(navigator.onLine
        ? 'URL sinkronisasi belum tersedia.'
        : 'Perangkat sedang offline. Antrean akan otomatis dikirim saat online.');
    }
    return;
  }

  try {
    for (const item of pending) {
      await fetch(cfg.syncUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          type: 'ADD_LOG',
          id: item.id,
          logDate: item.logDate || getTodayWitaDate(),
          timestamp: item.timestamp,
          nama_lengkap: item.fullName,
          role: item.role,
          device_id: item.deviceId,
          ip_address: item.ipAddress,
          aksi: item.action,
          detail_file: item.detailFile,
          jalur: item.accessSource
        })
      });
    }

    const sentIds = new Set(pending.map(p => p.id));
    const updatedAll = getLocalAccessLogs().map(item =>
      sentIds.has(item.id) ? { ...item, statusSync: 'Synced' } : item
    );
    saveLocalAccessLogs(updatedAll);
    savePendingLogs([]);
    if (isDeveloper()) renderDevAccessLogGroups();
    if (showAlert) alert(`${pending.length} log aktivitas berhasil dikirim ke Google Sheets.`);
  } catch (err) {
    if (showAlert) alert(`Gagal mengirim log ke Google Sheets: ${err.message}`);
  }
}

async function refreshAllUsersLogsFromApp(silent = false) {
  if (!isDeveloper()) {
    if (!silent) alert('Akses ditolak: Hanya Developer yang dapat melihat riwayat log.');
    return;
  }
  checkAndRolloverDailyLogs();
  await pushLogsToAppBackend(false);

  const cfg = getOnlineConfig();
  if (cfg.syncUrl && navigator.onLine) {
    try {
      const sep = cfg.syncUrl.includes('?') ? '&' : '?';
      const today = getTodayWitaDate();
      const res = await fetch(`${cfg.syncUrl}${sep}action=getAll&date=${encodeURIComponent(today)}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.logs)) {
          mergeIncomingLogs(data.logs);
        }
        if (Array.isArray(data.materi) && data.materi.length) {
          localStorage.setItem(TRAINING_MATERI_KEY, JSON.stringify(data.materi));
        }
        if (Array.isArray(data.soal) && data.soal.length) {
          localStorage.setItem(TRAINING_SOAL_KEY, JSON.stringify(data.soal));
        }
        if (Array.isArray(data.scores) && data.scores.length) {
          localStorage.setItem(OPERATOR_SCORES_KEY, JSON.stringify(data.scores));
        }
        if (Array.isArray(data.feedback) && data.feedback.length) {
          localStorage.setItem(FEEDBACK_LIST_KEY, JSON.stringify(data.feedback));
        }
      }
    } catch (err) {
      if (!silent) alert(`Gagal memuat log lintas perangkat: ${err.message}`);
    }
  }

  renderDevAccessLogGroups();
  renderMengajarList();
  renderBelajarList();
  renderProfileTab();
  if (!silent) {
    alert(`Riwayat log hari ini (${getTodayWitaDate()}) berhasil diperbarui di aplikasi.`);
  }
}

function populateArchiveDateDropdown() {
  const sel = document.getElementById('archiveDateSelect');
  if (!sel) return;
  const archives = getDailyArchives();
  const dates = Object.keys(archives).sort().reverse();
  if (!dates.length) {
    sel.innerHTML = `<option value="">-- Belum ada arsip hari sebelumnya --</option>`;
    return;
  }
  sel.innerHTML = dates.map(d =>
    `<option value="${escapeHtml(d)}">${escapeHtml(d)} (${archives[d].length} aktivitas)</option>`
  ).join('');
}

function generatePdfFromLogs(logsList, targetDate) {
  if (!isDeveloper()) {
    alert('Akses ditolak: Hanya Developer yang dapat mengunduh PDF riwayat log.');
    return false;
  }
  if (!logsList || !logsList.length) {
    alert(`Belum ada data riwayat log pada tanggal ${targetDate}.`);
    return false;
  }

  const jspdfNs = window.jspdf;
  if (!jspdfNs || !jspdfNs.jsPDF) {
    alert('Library PDF sedang dimuat atau perangkat offline. Pastikan koneksi internet aktif saat pertama kali memuat halaman.');
    return false;
  }

  const { jsPDF } = jspdfNs;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text('SIPANDU PLTD — LAPORAN RIWAYAT LOG AKSES HARIAN', 14, 16);

  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('PT Sumberdaya Sewatama • PLTD Tarakan', 14, 22);
  doc.text(`Tanggal Log: ${targetDate} (WITA) | Total Aktivitas: ${logsList.length} | Developer: ${getActiveUserName()}`, 14, 27);

  const actionLabelMap = {
    LOGIN_APLIKASI: 'Login Aplikasi',
    BUKA_APLIKASI: 'Buka Aplikasi',
    BUKA_FILE: 'Buka File'
  };

  const rows = logsList.map((item, idx) => [
    idx + 1,
    item.fullName || 'User',
    item.role || '-',
    item.accessSource || 'Link Web',
    actionLabelMap[item.action] || item.action || 'Login',
    item.detailFile && item.detailFile !== '-' ? item.detailFile : 'SIPANDU PLTD',
    `${item.deviceId || '-'} / ${item.ipAddress || '-'}`,
    item.timestamp || '-'
  ]);

  if (typeof doc.autoTable === 'function') {
    doc.autoTable({
      startY: 32,
      head: [['No', 'Nama Lengkap', 'Peran', 'Jalur', 'Aktivitas', 'Keterangan / File', 'Device / IP', 'Waktu (WITA)']],
      body: rows,
      styles: { fontSize: 7.5, cellPadding: 2 },
      headStyles: { fillColor: [11, 25, 44], textColor: [245, 158, 11] },
      alternateRowStyles: { fillColor: [241, 245, 249] }
    });
  } else {
    let y = 35;
    rows.forEach(r => {
      doc.text(`${r[0]}. ${r[1]} (${r[2]}) [${r[3]}] - ${r[4]} - ${r[7]}`, 14, y);
      y += 6;
    });
  }

  doc.save(`Log_Akses_SIPANDU_${targetDate}.pdf`);
  return true;
}

function downloadDailyLogPDF(resetAfterDownload = false) {
  if (!isDeveloper()) {
    alert('Akses ditolak: Hanya Developer yang dapat mengunduh PDF riwayat log.');
    return;
  }
  const today = getTodayWitaDate();
  const logs = getLocalAccessLogs();
  const ok = generatePdfFromLogs(logs, today);
  if (!ok) return;

  if (resetAfterDownload) {
    if (!confirm(`File PDF tanggal ${today} sudah diunduh.

Lanjutkan mereset riwayat log hari ini ke 0? (Salinan tetap tersimpan di Arsip Harian)`)) {
      return;
    }
    const archives = getDailyArchives();
    archives[today] = logs;
    saveDailyArchives(archives);
    saveLocalAccessLogs([]);
    renderDevAccessLogGroups();
    alert(`Riwayat log tanggal ${today} berhasil di-reset ke 0.`);
  }
}

function downloadArchivedDatePDF() {
  if (!isDeveloper()) return;
  const targetDate = document.getElementById('archiveDateSelect')?.value;
  if (!targetDate) {
    alert('Pilih tanggal arsip terlebih dahulu.');
    return;
  }
  const archives = getDailyArchives();
  generatePdfFromLogs(archives[targetDate] || [], targetDate);
}

function renderDevAccessLogGroups() {
  const wrap = document.getElementById('devAccessLogGroups');
  if (!wrap) return;
  if (!isDeveloper()) {
    wrap.innerHTML = '';
    return;
  }

  const today = getTodayWitaDate();
  const dateBadge = document.getElementById('activeLogDateBadge');
  if (dateBadge) {
    dateBadge.textContent = `Tanggal Log Aktif: ${today} (WITA) • Reset Otomatis Pukul 00.00 WITA`;
  }
  populateArchiveDateDropdown();
  updatePendingBadge();

  const kwFilter = (document.getElementById('devLogSearchInput')?.value || '').toLowerCase().trim();
  const roleFilter = document.getElementById('devLogRoleFilter')?.value || 'ALL';
  const sourceFilter = document.getElementById('devLogSourceFilter')?.value || 'ALL';

  const logs = getLocalAccessLogs().filter(item => {
    const matchRole = roleFilter === 'ALL' || (item.role || '').toLowerCase().includes(roleFilter.toLowerCase());
    const matchSrc = sourceFilter === 'ALL' || (item.accessSource || 'Link Web') === sourceFilter;
    const hay = `${item.fullName || ''} ${item.role || ''} ${item.deviceId || ''} ${item.ipAddress || ''} ${item.detailFile || ''}`.toLowerCase();
    const matchKw = !kwFilter || hay.includes(kwFilter);
    return matchRole && matchSrc && matchKw;
  });

  if (!logs.length) {
    wrap.innerHTML = `<div class="profile-item"><span class="doc-sum">Belum ada riwayat login atau akses yang cocok pada tanggal ${escapeHtml(today)}.</span></div>`;
    return;
  }

  const groups = new Map();
  logs.forEach(item => {
    const key = `${(item.fullName || 'User').toLowerCase()}__${item.deviceId || 'DEV'}__${item.ipAddress || 'IP'}`;
    if (!groups.has(key)) {
      groups.set(key, {
        fullName: item.fullName || 'User',
        role: item.role || '-',
        deviceId: item.deviceId || '-',
        ipAddress: item.ipAddress || 'Offline/Unknown',
        accessSource: item.accessSource || 'Link Web',
        lastActive: item.timestamp,
        items: []
      });
    }
    groups.get(key).items.push(item);
  });

  wrap.innerHTML = Array.from(groups.values()).map(g => {
    const loginCount = g.items.filter(x => x.action === 'LOGIN_APLIKASI').length;
    const openSessionCount = g.items.filter(x => x.action === 'BUKA_APLIKASI').length;
    const openFileCount = g.items.filter(x => x.action === 'BUKA_FILE').length;
    const hasPending = g.items.some(x => x.statusSync !== 'Synced');
    const syncBadge = hasPending
      ? `<span style="color:var(--orange);font-weight:700;">⏳ Sebagian Pending</span>`
      : `<span style="color:var(--green);font-weight:700;">✅ Synced</span>`;

    const recentDetails = g.items.slice(0, 10).map(x => {
      const badgeColor = x.statusSync === 'Synced' ? 'var(--green)' : 'var(--orange)';
      const srcTag = x.accessSource === 'APK' ? '📲 APK' : '🌐 Link Web';
      let actLabel = `🔑 Login Akun (${srcTag})`;
      if (x.action === 'BUKA_APLIKASI') actLabel = `📱 Buka Sesi (${srcTag})`;
      if (x.action === 'BUKA_FILE') actLabel = `📄 Buka File: ${escapeHtml(x.detailFile)}`;
      return `<div style="font-size:11.5px;color:#CBD5E1;padding:4px 0;border-top:1px dashed #1E3A63;display:flex;justify-content:space-between;gap:8px;">
        <span>${actLabel}</span>
        <span style="color:${badgeColor};white-space:nowrap;">${escapeHtml(x.timestamp)} (${escapeHtml(x.statusSync)})</span>
      </div>`;
    }).join('');

    return `
      <div class="profile-item" style="flex-direction:column;align-items:stretch;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <div style="font-size:13.5px;font-weight:900;color:#fff;">👤 ${escapeHtml(g.fullName)} <span style="font-size:11px;color:var(--gold);">(${escapeHtml(g.role)})</span></div>
            <div style="font-size:11px;color:var(--cyan);">Jalur: ${escapeHtml(g.accessSource)} • Device: ${escapeHtml(g.deviceId)} • IP: ${escapeHtml(g.ipAddress)} • ${syncBadge}</div>
          </div>
          <span class="badge-role">Login: ${loginCount}x • Buka Sesi: ${openSessionCount}x • File: ${openFileCount}x</span>
        </div>
        <div style="margin-top:6px;">${recentDetails}</div>
      </div>
    `;
  }).join('');
}

/* =========================================================================
   BAGIAN 2: LOGIN SCREEN & BATAS ROLE
   ========================================================================= */
function onLoginRoleChange() {
  const roleVal = document.getElementById('loginRoleSelect')?.value || 'operator';
  const devCodeGroup = document.getElementById('devCodeGroup');
  if (devCodeGroup) {
    if (roleVal === 'developer') {
      devCodeGroup.classList.remove('hidden');
    } else {
      devCodeGroup.classList.add('hidden');
      const codeInput = document.getElementById('loginDevCode');
      if (codeInput) codeInput.value = '';
    }
  }
}

function handleLogin(e) {
  e.preventDefault();
  const roleVal = document.getElementById('loginRoleSelect')?.value || 'operator';
  const fullNameInput = document.getElementById('loginUser').value.trim();
  const passInput = document.getElementById('loginPass').value.trim();
  const devCodeInput = (document.getElementById('loginDevCode')?.value || '').trim();
  const errEl = document.getElementById('loginError');

  if (!fullNameInput) {
    errEl.textContent = 'Nama Lengkap wajib diisi untuk sapaan dan catatan aktivitas.';
    errEl.classList.remove('hidden');
    return;
  }

  const creds = appDB.credentials;
  let matched = null;

  if (roleVal === 'operator') {
    if (passInput === creds.operator.pass) {
      matched = { ...creds.operator, fullName: fullNameInput };
    } else {
      errEl.textContent = 'Password Operator (Ops Grup) tidak sesuai.';
    }
  } else if (roleVal === 'trainer') {
    if (passInput === creds.trainer.pass) {
      matched = { ...creds.trainer, fullName: fullNameInput };
    } else {
      errEl.textContent = 'Password Trainer / Site Leader tidak sesuai.';
    }
  } else if (roleVal === 'developer') {
    const expectedCode = creds.developer.devCode || 'clenzy';
    const expectedPass = creds.developer.pass || 'Anantha05';
    if (devCodeInput !== expectedCode) {
      errEl.textContent = 'Kode unik Developer tidak valid. Akses ditolak.';
    } else if (passInput !== expectedPass) {
      errEl.textContent = 'Password Developer tidak sesuai.';
    } else {
      matched = { ...creds.developer, fullName: fullNameInput };
    }
  }

  if (!matched) {
    errEl.classList.remove('hidden');
    return;
  }

  errEl.classList.add('hidden');
  currentUser = matched;
  userProfile.displayName = fullNameInput;
  saveUserProfile();

  if (document.getElementById('rememberMe').checked) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(matched));
  }
  recordActivityLog('LOGIN_APLIKASI', `Login via ${detectAccessSource()}`);
  enterApp(true);
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
  currentUser = null;
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('loginScreen').classList.remove('hidden');
  onLoginRoleChange();
}

function enterApp(fromFreshLogin = false) {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  document.getElementById('roleBadge').textContent = currentUser.role.toUpperCase();

  // Atur visibilitas khusus Developer
  const devBtn = document.getElementById('devTabBtn');
  const tileDev = document.getElementById('tileDevStudio');
  if (isDeveloper()) {
    if (devBtn) devBtn.classList.remove('hidden');
    if (tileDev) tileDev.classList.remove('hidden');
  } else {
    if (devBtn) devBtn.classList.add('hidden');
    if (tileDev) tileDev.classList.add('hidden');
  }

  // Atur kunci Ruang Mengajar untuk Operator (tetap terlihat, tapi terkunci)
  const navLock = document.getElementById('mengajarNavLock');
  const tileLock = document.getElementById('tileMengajarLock');
  const tileMengajar = document.getElementById('tileRuangMengajar');
  if (isTrainerOrDev()) {
    if (navLock) navLock.classList.add('hidden');
    if (tileLock) tileLock.classList.add('hidden');
    if (tileMengajar) tileMengajar.classList.remove('locked-tile');
  } else {
    if (navLock) navLock.classList.remove('hidden');
    if (tileLock) tileLock.classList.remove('hidden');
    if (tileMengajar) tileMengajar.classList.add('locked-tile');
  }

  seedDefaultTrainingIfEmpty();
  updateStatusText();
  refreshUserGreetings();
  renderHomeSearchResults();
  onCategoryChange();
  renderCoolantTable();
  renderDevList();
  renderProfileTab();
  renderPartLookupResults();
  renderBelajarList();
  renderMengajarList();
  populateLocalDocDropdown();
  if (isDeveloper()) {
    renderDevAccessLogGroups();
    refreshAllUsersLogsFromApp(true);
  }

  // Catat aksi buka aplikasi jika sesi tersimpan (bukan double dengan LOGIN_APLIKASI)
  if (!fromFreshLogin) {
    recordActivityLog('BUKA_APLIKASI', `Buka Sesi via ${detectAccessSource()}`);
  }
}

function handleRuangMengajarNav(btn) {
  if (!isTrainerOrDev()) {
    alert('Akses Terkunci: Menu Ruang Mengajar hanya dapat diakses oleh Trainer / Site Leader dan Developer.');
    return;
  }
  switchTab('tabMengajar', btn);
}

window.addEventListener('DOMContentLoaded', () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  window.addEventListener('online', () => {
    refreshOnlineStatusBadge();
    syncAllPendingQueues(false);
  });
  window.addEventListener('offline', refreshOnlineStatusBadge);
  onLoginRoleChange();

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

function refreshUserGreetings() {
  const name = getActiveUserName();
  const role = currentUser ? currentUser.role : 'Operator (Ops Grup)';

  const homeGreet = document.getElementById('homeGreeting');
  const homeSub = document.getElementById('homeSubgreeting');
  const homeBadge = document.getElementById('homeUserBadge');

  if (homeGreet) homeGreet.textContent = `Halo, ${name} — Beranda SIPANDU PLTD`;
  if (homeSub) homeSub.textContent = `Peran: ${role} • Pilih menu utama di bawah atau cari dokumen langsung.`;
  if (homeBadge) homeBadge.textContent = name.toUpperCase();

  const geminiTitle = document.getElementById('geminiTurnTitle');
  if (geminiTitle) geminiTitle.textContent = `Halo ${name}, ada yang bisa SiPandai bantu?`;

  renderProfileTab();
  syncOnlineConfigInputs();
}

function updateStatusText() {
  const el = document.getElementById('dbStatusText');
  if (el) el.textContent = `${appDB.documents.length} Item Database • ${appDB.offline_qa.length} Q&A Offline`;
}

function switchTab(tabId, btn) {
  if (tabId === 'tabMengajar' && !isTrainerOrDev()) {
    alert('Akses Terkunci: Menu Ruang Mengajar hanya untuk Trainer / Site Leader dan Developer.');
    return;
  }
  if (tabId === 'tabDev' && !isDeveloper()) {
    alert('Akses Terkunci: Menu Developer & Log hanya untuk Developer.');
    return;
  }

  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  ['tabHome', 'tabDocs', 'tabPart', 'tabAI', 'tabBelajar', 'tabMengajar', 'tabProfile', 'tabCoolant', 'tabDev'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
  const target = document.getElementById(tabId);
  if (target) target.classList.remove('hidden');

  refreshUserGreetings();
  if (tabId === 'tabProfile') renderProfileTab();
  if (tabId === 'tabPart') renderPartLookupResults();
  if (tabId === 'tabBelajar') renderBelajarList();
  if (tabId === 'tabMengajar') {
    populateLocalDocDropdown();
    renderMengajarList();
  }
  if (tabId === 'tabDev' && isDeveloper()) {
    renderDevAccessLogGroups();
    refreshAllUsersLogsFromApp(true);
    renderDevList();
  }
}

/* =========================================================================
   BAGIAN 3: BERANDA PENCARIAN DOKUMEN
   ========================================================================= */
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

/* =========================================================================
   KATEGORI & SUB-MENU DOKUMEN
   ========================================================================= */
function onCategoryChange() {
  const cat = document.getElementById('docCatFilter')?.value || 'ALL';
  const sysBar = document.getElementById('systemEngineSubBar');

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

/* =========================================================================
   PENCARIAN PART NUMBER & GAMBAR LETAK KOMPONEN
   ========================================================================= */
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
  const pageUrl = `${encodeURI(hit.pdf_path)}#page=${hit.page}&view=FitH`;
  const rawPdfUrl = encodeURI(hit.pdf_path);
  return `
    <div class="part-hit-card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
        <div class="part-hit-title">${escapeHtml(hit.part_no)} — ${escapeHtml(hit.name)}</div>
        <span class="badge-role">Hal. ${escapeHtml(hit.page)} • ${escapeHtml(formatModelLabel(detectPartModel(hit)))}</span>
      </div>
      <div class="part-hit-meta">📘 ${escapeHtml(hit.book)} (<code>${escapeHtml(hit.pdf_path)}</code>)</div>
      <div class="part-hit-desc" style="background:#091526;border-left:3px solid var(--gold);padding:8px 10px;border-radius:8px;margin-top:6px;">
        <strong style="color:var(--gold);">📍 Letak Komponen:</strong> ${escapeHtml(hit.location)}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
        <a href="${pageUrl}" target="_blank" rel="noopener" onclick="recordActivityLog('BUKA_FILE', '${escapeHtml(hit.pdf_path)} (Hal. ${hit.page})')" class="btn-sm cyan">📑 Buka PDF Halaman ${escapeHtml(hit.page)} (Layar Penuh)</a>
        <button type="button" class="btn-sm gold" onclick="toggleInlinePartImg('partFrame_${idx}', '${pageUrl.replace(/'/g, "\\'")}', '${escapeHtml(hit.pdf_path)} (Hal. ${hit.page})')">🖼️ Pratinjau Inline</button>
      </div>
      <div id="partFrameWrap_${idx}" class="inline-part-preview">
        <div class="pdf-viewer-bar">
          <span>Pratinjau Komponen — ${escapeHtml(hit.book)} (Hal. ${hit.page})</span>
          <a href="${rawPdfUrl}" target="_blank" rel="noopener" style="color:var(--gold);font-size:11px;font-weight:800;text-decoration:none;">Buka Penuh ↗</a>
        </div>
        <iframe id="partFrame_${idx}" src="${pageUrl}" title="Letak Komponen ${escapeHtml(hit.part_no)}" loading="lazy"></iframe>
        <div style="font-size:11px;color:var(--text-muted);padding:6px 10px;background:#081220;border-top:1px solid #1E3A63;">
          💡 Jika layar HP menampilkan tombol <em>"Buka"</em> bawaan browser, ketuk <strong>Buka PDF Halaman ${escapeHtml(hit.page)} (Layar Penuh)</strong> di atas untuk memperbesar gambar skema.
        </div>
      </div>
    </div>
  `;
}

function toggleInlinePartImg(frameId, url, fileLabel) {
  const frame = document.getElementById(frameId);
  if (!frame) return;
  const wrap = frame.parentElement;
  if (wrap.classList.contains('hidden')) {
    wrap.classList.remove('hidden');
    frame.src = url;
    if (fileLabel) recordActivityLog('BUKA_FILE', fileLabel);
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
    wrap.innerHTML = `<div class="part-hit-card"><div class="part-hit-desc">Part number atau nama komponen "<strong>${escapeHtml(q)}</strong>" belum ditemukan untuk filter <strong>${escapeHtml(formatModelLabel(selectedPartModel))}</strong>.</div></div>`;
    return;
  }
  wrap.innerHTML = hits.slice(0, 6).map((h, i) => buildPartPreviewHtml(h, i)).join('');
}

/* =========================================================================
   BAGIAN 4: ASISTEN AI "SIPANDAI" (ONLINE, OFFLINE LOKAL & SUARA MIC)
   ========================================================================= */
function setAiMode(mode) {
  aiMode = mode;
  const bOff = document.getElementById('btnModeOffline');
  const bOn = document.getElementById('btnModeOnline');
  const caption = document.getElementById('aiModeCaption');

  if (bOff) bOff.className = 'sipandai-switch-pill' + (mode === 'offline' ? ' active-offline' : '');
  if (bOn) bOn.className = 'sipandai-switch-pill' + (mode === 'online' ? ' active-online' : '');

  if (caption) {
    caption.textContent = mode === 'offline'
      ? 'Mode Offline aktif — SiPandai menjawab berdasarkan file database, dokumen WI, dan katalog lokal.'
      : 'Mode Online aktif — mengutamakan rujukan dokumen & database lokal terlebih dahulu lalu memperluas jawaban.';
  }
  refreshOnlineStatusBadge();
}

function appendUserMessage(text) {
  const welcome = document.getElementById('geminiWelcomeState');
  if (welcome) welcome.classList.add('hidden');
  const chat = document.getElementById('chatLog');
  const div = document.createElement('div');
  div.className = 'msg user';
  div.innerHTML = `<div class="msg-sender-tag" style="color:#BFDBFE;">${escapeHtml(getActiveUserName())}</div><div>${escapeHtml(text)}</div>`;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function appendAiMessage(htmlBody, refFile, modeLabel = 'SiPandai') {
  const welcome = document.getElementById('geminiWelcomeState');
  if (welcome) welcome.classList.add('hidden');
  const chat = document.getElementById('chatLog');
  const div = document.createElement('div');
  div.className = 'msg ai';
  div.innerHTML = `<div class="msg-sender-tag">🤖 ${escapeHtml(modeLabel)}</div><div>${htmlBody}</div><span class="ref-badge">📄 Referensi File: ${escapeHtml(refFile)}</span>`;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

const AI_STOPWORDS = new Set([
  'yang', 'dan', 'atau', 'di', 'ke', 'dari', 'pada', 'untuk', 'dengan', 'dalam',
  'apa', 'bagaimana', 'gimana', 'kenapa', 'mengapa', 'kapan', 'berapa', 'mana',
  'jika', 'kalau', 'saat', 'ketika', 'itu', 'ini', 'ada', 'adalah', 'saja', 'ya', 'dong', 'nih', 'deh', 'part', 'number', 'letak', 'gambar', 'cara', 'cek'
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

function answerFromLocalDatabaseOnly(q, userName) {
  const partAtt = getPartAttachmentForQuery(q);
  if (partAtt) {
    return {
      html: `Berdasarkan katalog Part Book untuk <strong>${escapeHtml(userName)}</strong>:${partAtt.html}`,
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

  if (docHit && docScore >= bestQaScore && docScore >= 2.0) {
    return {
      html: `Berdasarkan dokumen <strong>${escapeHtml(docHit.doc.title)}</strong> (${escapeHtml(docHit.doc.doc_code || docHit.doc.file_name)}):<br/><strong>${escapeHtml(docHit.section.heading)}:</strong> ${escapeHtml(docHit.section.content)}`,
      ref: docHit.doc.file_name
    };
  }
  if (bestQa && bestQaScore >= 2.0) {
    return {
      html: `Berdasarkan referensi <strong>${escapeHtml(bestQa.category)}</strong>:<br/>${escapeHtml(bestQa.answer)}`,
      ref: bestQa.reference_file
    };
  }

  return {
    html: `Maaf ${escapeHtml(userName)}, jawaban yang sesuai belum ditemukan di file database maupun dokumen lokal yang tersedia. Coba gunakan kata kunci spesifik sesuai nama komponen, parameter, atau nomor WI.`,
    ref: 'Database Lokal SIPANDU PLTD'
  };
}

async function askSiPandai(e) {
  e.preventDefault();
  const input = document.getElementById('aiInput');
  const q = input.value.trim();
  if (!q) return;
  const userName = getActiveUserName();
  appendUserMessage(q);
  input.value = '';

  if (aiMode === 'offline') {
    const localAns = answerFromLocalDatabaseOnly(q, userName);
    appendAiMessage(localAns.html, localAns.ref, 'SiPandai (Mode Offline)');
    return;
  }

  onlineHistory.push({ role: 'user', text: q });
  const partAtt = getPartAttachmentForQuery(q);

  const chat = document.getElementById('chatLog');
  const pendingDiv = document.createElement('div');
  pendingDiv.className = 'msg ai';
  pendingDiv.innerHTML = `<div class="msg-sender-tag">🤖 SiPandai (Mode Online)</div><em>Menyusun jawaban dari dokumen lokal &amp; analisis online untuk ${escapeHtml(userName)}...</em>`;
  chat.appendChild(pendingDiv);
  chat.scrollTop = chat.scrollHeight;

  try {
    const liveRes = await callRealOnlineAI(q, userName);
    pendingDiv.remove();
    onlineHistory.push({ role: 'model', text: liveRes.text });
    const extraImg = partAtt ? partAtt.html : '';
    appendAiMessage(
      `${formatAiTextToHtml(liveRes.text)}${extraImg}`,
      partAtt ? `${liveRes.refFile} | ${partAtt.ref}` : liveRes.refFile,
      'SiPandai (Mode Online)'
    );
  } catch (err) {
    pendingDiv.remove();
    const fb = answerFromLocalDatabaseOnly(q, userName);
    const note = err.message === 'NO_API_KEY'
      ? `<div style="font-size:11px;color:var(--gold);margin-bottom:6px;">Menampilkan rujukan utama dari database &amp; dokumen lokal SIPANDU PLTD:</div>`
      : `<div style="font-size:11px;color:#FDBA74;margin-bottom:6px;">Koneksi online belum terjangkau (${escapeHtml(err.message)}) — menampilkan rujukan dari dokumen lokal:</div>`;
    appendAiMessage(`${note}${fb.html}`, fb.ref, 'SiPandai (Rujukan Lokal)');
  }
}

/* SUARA KE TEKS (MIC) DI SIPANDAI */
function toggleVoiceInput() {
  if (isVoiceListening) {
    stopVoiceInput();
    return;
  }
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    alert('Browser atau perangkat ini belum mendukung fitur pengenalan suara (Mic). Silakan gunakan Chrome/Edge terbaru atau ketik pertanyaan.');
    return;
  }
  speechRecognition = new SpeechRec();
  speechRecognition.lang = 'id-ID';
  speechRecognition.interimResults = true;
  speechRecognition.maxAlternatives = 1;

  const micBtn = document.getElementById('btnMicInput');
  const banner = document.getElementById('micStatusBanner');
  const aiInput = document.getElementById('aiInput');

  speechRecognition.onstart = () => {
    isVoiceListening = true;
    if (micBtn) micBtn.classList.add('recording');
    if (banner) banner.classList.remove('hidden');
  };

  speechRecognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    if (aiInput && transcript.trim()) {
      aiInput.value = transcript.trim();
    }
  };

  speechRecognition.onerror = () => {
    stopVoiceInput();
  };

  speechRecognition.onend = () => {
    stopVoiceInput();
  };

  speechRecognition.start();
}

function stopVoiceInput() {
  isVoiceListening = false;
  const micBtn = document.getElementById('btnMicInput');
  const banner = document.getElementById('micStatusBanner');
  if (micBtn) micBtn.classList.remove('recording');
  if (banner) banner.classList.add('hidden');
  if (speechRecognition) {
    try { speechRecognition.stop(); } catch (e) {}
  }
}

const SIPANDU_SYNC_URL = "https://script.google.com/macros/s/AKfycbyyY1qw4Wdtex2JjznBlrOKvAXG96JI_tWjJtkgxjbN5yP2iqVDwjSo4YMJiFXCv0aiOA/exec";

function getOnlineConfig() {
  const meta = appDB.app_meta || {};
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(ONLINE_CFG_KEY) || '{}');
  } catch (e) {}
  return {
    provider: saved.provider || meta.ai_provider || 'gemini',
    model: (saved.model || meta.ai_model || 'gemini-2.5-flash').trim(),
    apiKey: (saved.apiKey || meta.ai_api_key || '').trim(),
    endpoint: (saved.endpoint || meta.ai_endpoint || '').trim(),
    syncUrl: (saved.syncUrl || meta.sync_url || SIPANDU_SYNC_URL || '').trim(),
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
    mEl.value = 'gemini-2.5-flash';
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
    model: (document.getElementById('cfgAiModel')?.value || 'gemini-2.5-flash').trim(),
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
  syncAllPendingQueues(false);
  alert('Pengaturan koneksi online & Google Sheets tersimpan.');
}

function refreshOnlineStatusBadge() {
  const badge = document.getElementById('liveConnStatus');
  if (!badge) return;
  const cfg = getOnlineConfig();
  if (!navigator.onLine) {
    badge.style.color = 'var(--orange)';
    badge.textContent = 'Status Jaringan: Offline (Gunakan Mode Offline atau antrean otomatis)';
    return;
  }
  if (cfg.provider === 'custom' && cfg.endpoint) {
    badge.style.color = 'var(--green)';
    badge.textContent = `Mode Online Aktif: Custom Endpoint (${cfg.endpoint})`;
  } else if (cfg.apiKey) {
    badge.style.color = 'var(--green)';
    badge.textContent = `Mode Online Aktif: Gemini (${cfg.model || 'gemini-2.5-flash'})`;
  } else {
    badge.style.color = 'var(--gold)';
    badge.textContent = 'API Key AI belum diisi (Rujukan Dokumen Lokal tetap berjalan)';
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
    contextText: `REFERENSI DOKUMEN LOKAL:\n${topDocs}\n\nREFERENSI Q&A LOKAL:\n${topQa}`,
    topFile: (scoredDocs[0] && scoredDocs[0].score >= 2.0)
      ? scoredDocs[0].file
      : ((scoredQa[0] && scoredQa[0].score >= 2.0) ? scoredQa[0].item.reference_file : 'Database SIPANDU PLTD')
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
    `Anda adalah SiPandai, asisten AI SIPANDU PLTD untuk ${userName} di PT Sumberdaya Sewatama / PLTD Tarakan.`,
    'ATURAN UTAMA: Utamakan dan rujuk terlebih dahulu isi dari file dokumen/WI dan database lokal di bawah ini sebagai jawaban inti beserta nama file sumbernya. Setelah itu, Anda boleh memperluas penjelasan teknis secara luas, akurat, dan terstruktur.',
    'Gunakan poin bernomor atau poin ringkas yang mudah dibaca operator di lapangan.',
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

  const modelName = cfg.model || 'gemini-2.5-flash';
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

async function testOnlineConnection() {
  const userName = getActiveUserName();
  try {
    const res = await callRealOnlineAI('Jawab singkat: Koneksi SiPandai SIPANDU PLTD siap.', userName);
    alert(`Koneksi Online Berhasil!\n\nBalasan: ${res.text}`);
  } catch (err) {
    alert(`Tes Koneksi Gagal: ${err.message}`);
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
      if (score >= 2.0 && (!best || score > best.score)) {
        best = { doc, section: sec, score };
      }
    });
  });
  return best;
}

/* =========================================================================
   BAGIAN 5 & 6: RUANG MENGAJAR (TRAINER) & RUANG BELAJAR (OPERATOR)
   ========================================================================= */
function getTrainingMateriList() {
  try {
    return JSON.parse(localStorage.getItem(TRAINING_MATERI_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function saveTrainingMateriList(list) {
  localStorage.setItem(TRAINING_MATERI_KEY, JSON.stringify(list));
}

function getTrainingSoalList() {
  try {
    return JSON.parse(localStorage.getItem(TRAINING_SOAL_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function saveTrainingSoalList(list) {
  localStorage.setItem(TRAINING_SOAL_KEY, JSON.stringify(list));
}

function seedDefaultTrainingIfEmpty() {
  if (getTrainingMateriList().length > 0) return;
  const defaultMateri = [
    {
      id: 'MAT-001',
      title: 'Prosedur Pengecekan & Penggantian Filter RVMF (FTS)',
      category: 'Work Instruction (WI)',
      description: '1. Pastikan VSD beroperasi >= 24 Hz saat pengisian vessel.\n2. Periksa manometer Differential Pressure Gauge (DPG).\n3. Batas maksimal DPG untuk mengganti filter adalah 15 Psi.\n4. Lakukan drain harian pada tabung filter 1 & 2 sebelum operasi.',
      refDocId: '',
      customLink: '0924_SS_WI_ABO_FTS.pdf',
      createdBy: 'Trainer / Site Leader',
      createdAt: '2026-12-15'
    }
  ];
  const defaultSoal = [
    {
      id: 'SOAL-001',
      materiId: 'MAT-001',
      question: 'Berapa batas maksimal pembacaan Differential Pressure Gauge (DPG) pada filter RVMF sebelum filter wajib diganti?',
      optA: '5 Psi',
      optB: '10 Psi',
      optC: '15 Psi',
      optD: '25 Psi',
      answer: 'C',
      explanation: 'Sesuai WI FTS (0924_SS_WI_ABO_FTS), batas maksimal DPG untuk penggantian filter adalah 15 Psi.',
      createdBy: 'Trainer / Site Leader'
    },
    {
      id: 'SOAL-002',
      materiId: 'MAT-001',
      question: 'Berapa frekuensi minimal operasi VSD saat pengisian vessel pada sistem FTS?',
      optA: '>= 15 Hz',
      optB: '>= 24 Hz',
      optC: '>= 35 Hz',
      optD: '>= 50 Hz',
      answer: 'B',
      explanation: 'VSD harus beroperasi pada frekuensi >= 24 Hz saat proses pengisian vessel.',
      createdBy: 'Trainer / Site Leader'
    }
  ];
  saveTrainingMateriList(defaultMateri);
  saveTrainingSoalList(defaultSoal);
}

function populateLocalDocDropdown() {
  const sel = document.getElementById('tmLocalDocRef');
  if (!sel) return;
  const currentVal = sel.value;
  sel.innerHTML = `<option value="">-- Tanpa lampiran file lokal / pakai link --</option>` +
    (appDB.documents || []).map(d =>
      `<option value="${escapeHtml(d.id)}">${escapeHtml(d.title)} (${escapeHtml(d.file_name)})</option>`
    ).join('');
  if (currentVal) sel.value = currentVal;
}

function addTrainingMateri() {
  if (!isTrainerOrDev()) return;
  const title = document.getElementById('tmTitle')?.value.trim();
  const category = document.getElementById('tmCategory')?.value || 'Work Instruction (WI)';
  const refDocId = document.getElementById('tmLocalDocRef')?.value || '';
  const customLink = document.getElementById('tmCustomLink')?.value.trim() || '';
  const description = document.getElementById('tmDesc')?.value.trim();

  if (!title || !description) {
    alert('Judul Materi dan Ringkasan / Poin Materi wajib diisi.');
    return;
  }

  const list = getTrainingMateriList();
  const newMateri = {
    id: 'MAT-' + Date.now(),
    title,
    category,
    description,
    refDocId,
    customLink,
    createdBy: getActiveUserName(),
    createdAt: new Date().toLocaleDateString('id-ID')
  };
  list.unshift(newMateri);
  saveTrainingMateriList(list);

  document.getElementById('tmTitle').value = '';
  document.getElementById('tmCustomLink').value = '';
  document.getElementById('tmDesc').value = '';
  if (document.getElementById('tmLocalDocRef')) document.getElementById('tmLocalDocRef').value = '';

  renderMengajarList();
  renderBelajarList();
  syncTrainingToCloud(false);
  alert('Materi baru berhasil ditambahkan ke Ruang Belajar!');
}

function addTrainingSoal() {
  if (!isTrainerOrDev()) return;
  const materiId = document.getElementById('tqMateriSelect')?.value;
  const question = document.getElementById('tqQuestion')?.value.trim();
  const optA = document.getElementById('tqOptA')?.value.trim();
  const optB = document.getElementById('tqOptB')?.value.trim();
  const optC = document.getElementById('tqOptC')?.value.trim();
  const optD = document.getElementById('tqOptD')?.value.trim();
  const answer = document.getElementById('tqAnswer')?.value || 'A';
  const explanation = document.getElementById('tqExplain')?.value.trim() || '';

  if (!materiId || !question || !optA || !optB || !optC || !optD) {
    alert('Pilih Materi Tujuan serta lengkapi Pertanyaan dan Opsi A, B, C, D.');
    return;
  }

  const list = getTrainingSoalList();
  list.push({
    id: 'SOAL-' + Date.now(),
    materiId,
    question,
    optA,
    optB,
    optC,
    optD,
    answer,
    explanation,
    createdBy: getActiveUserName()
  });
  saveTrainingSoalList(list);

  document.getElementById('tqQuestion').value = '';
  document.getElementById('tqOptA').value = '';
  document.getElementById('tqOptB').value = '';
  document.getElementById('tqOptC').value = '';
  document.getElementById('tqOptD').value = '';
  document.getElementById('tqExplain').value = '';

  renderMengajarList();
  renderBelajarList();
  syncTrainingToCloud(false);
  alert('Soal latihan berhasil ditambahkan!');
}

function deleteTrainingMateri(materiId) {
  if (!isTrainerOrDev()) return;
  if (!confirm('Hapus materi ini beserta seluruh soal latihannya?')) return;
  saveTrainingMateriList(getTrainingMateriList().filter(m => m.id !== materiId));
  saveTrainingSoalList(getTrainingSoalList().filter(s => s.materiId !== materiId));
  renderMengajarList();
  renderBelajarList();
  syncTrainingToCloud(false);
}

function deleteTrainingSoal(soalId) {
  if (!isTrainerOrDev()) return;
  if (!confirm('Hapus butir soal ini?')) return;
  saveTrainingSoalList(getTrainingSoalList().filter(s => s.id !== soalId));
  renderMengajarList();
  renderBelajarList();
  syncTrainingToCloud(false);
}

function renderMengajarList() {
  const materiList = getTrainingMateriList();
  const soalList = getTrainingSoalList();
  const sel = document.getElementById('tqMateriSelect');
  const wrap = document.getElementById('mengajarMateriList');

  if (sel) {
    const prevVal = sel.value;
    sel.innerHTML = materiList.length
      ? materiList.map(m => {
          const cnt = soalList.filter(s => s.materiId === m.id).length;
          return `<option value="${escapeHtml(m.id)}">${escapeHtml(m.title)} (${cnt} Soal)</option>`;
        }).join('')
      : `<option value="">-- Buat materi terlebih dahulu di atas --</option>`;
    if (prevVal && materiList.some(m => m.id === prevVal)) sel.value = prevVal;
  }

  if (!wrap) return;
  if (!materiList.length) {
    wrap.innerHTML = `<div class="profile-item"><span class="doc-sum">Belum ada materi yang dibuat di Ruang Mengajar.</span></div>`;
    return;
  }

  wrap.innerHTML = materiList.map(m => {
    const mQuestions = soalList.filter(s => s.materiId === m.id);
    const qListHtml = mQuestions.length
      ? `<div style="margin-top:8px;padding-top:6px;border-top:1px dashed #1E3A63;display:flex;flex-direction:column;gap:5px;">
          ${mQuestions.map((q, idx) => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:#081220;padding:6px 8px;border-radius:8px;font-size:11.5px;">
              <span style="color:#E2E8F0;"><strong>${idx + 1}.</strong> ${escapeHtml(q.question)} <span style="color:var(--green);">(Kunci: ${escapeHtml(q.answer)})</span></span>
              <button type="button" class="btn-sm danger" style="padding:3px 7px;font-size:10.5px;white-space:nowrap;" onclick="deleteTrainingSoal('${q.id}')">Hapus Soal</button>
            </div>
          `).join('')}
        </div>`
      : `<div style="margin-top:6px;font-size:11px;color:var(--text-muted);">Belum ada butir soal untuk materi ini.</div>`;

    return `
      <div class="profile-item" style="flex-direction:column;align-items:stretch;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <div style="font-size:13.5px;font-weight:800;color:#fff;">${escapeHtml(m.title)}</div>
            <div style="font-size:11px;color:var(--cyan);">${escapeHtml(m.category)} • ${mQuestions.length} Soal Latihan • Oleh: ${escapeHtml(m.createdBy)} (${escapeHtml(m.createdAt)})</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn-sm gold" onclick="openBelajarMateri('${m.id}', true)">Pratinjau</button>
            <button type="button" class="btn-sm danger" onclick="deleteTrainingMateri('${m.id}')">Hapus Materi</button>
          </div>
        </div>
        ${qListHtml}
      </div>
    `;
  }).join('');
}

function renderBelajarList() {
  const materiList = getTrainingMateriList();
  const soalList = getTrainingSoalList();
  const badge = document.getElementById('belajarCountBadge');
  const grid = document.getElementById('belajarMateriGrid');

  if (badge) badge.textContent = `${materiList.length} Materi`;
  if (!grid) return;

  if (!materiList.length) {
    grid.innerHTML = `<div class="doc-card"><p class="doc-sum">Belum ada materi dari Trainer / Site Leader.</p></div>`;
    return;
  }

  const myName = getActiveUserName().toLowerCase();
  const myScores = getOperatorScores().filter(s => (s.fullName || '').toLowerCase() === myName);

  grid.innerHTML = materiList.map(m => {
    const qCount = soalList.filter(s => s.materiId === m.id).length;
    const prevAttempt = myScores.find(s => s.materiId === m.id);
    const statusTag = prevAttempt
      ? `<span style="color:var(--green);font-weight:800;">Nilai Terakhir: ${prevAttempt.score}</span>`
      : `<span style="color:var(--gold);">Belum Dikerjakan</span>`;

    return `
      <div class="doc-card">
        <div>
          <span class="doc-cat">${escapeHtml(m.category)}</span>
          <div class="doc-title">${escapeHtml(m.title)}</div>
          <div class="doc-file">📝 ${qCount} Soal Latihan • ${statusTag}</div>
          <p class="doc-sum" style="margin-top:8px;">${escapeHtml(m.description.slice(0, 130))}${m.description.length > 130 ? '...' : ''}</p>
        </div>
        <button type="button" class="btn-sm gold" onclick="openBelajarMateri('${m.id}')">📖 Pelajari &amp; Kerjakan Soal</button>
      </div>
    `;
  }).join('');
}

function openBelajarMateri(materiId, switchToTab = false) {
  if (switchToTab) {
    switchTab('tabBelajar', document.getElementById('navBelajar'));
  }
  const materi = getTrainingMateriList().find(m => m.id === materiId);
  if (!materi) return;
  activeBelajarMateriId = materiId;

  document.getElementById('belajarListView').classList.add('hidden');
  document.getElementById('belajarDetailView').classList.remove('hidden');
  document.getElementById('belajarDetailCat').textContent = materi.category;
  document.getElementById('belajarDetailTitle').textContent = materi.title;
  document.getElementById('belajarDetailMeta').textContent = `Disusun oleh: ${materi.createdBy} • Tanggal: ${materi.createdAt}`;
  document.getElementById('belajarDetailDesc').textContent = materi.description;

  const fileWrap = document.getElementById('belajarDetailFileWrap');
  fileWrap.innerHTML = '';
  if (materi.refDocId) {
    const localDoc = appDB.documents.find(d => d.id === materi.refDocId);
    if (localDoc) {
      fileWrap.innerHTML = `<button type="button" class="btn-sm cyan" onclick="openDocModal('${localDoc.id}', true)">📑 Buka Dokumen Lampiran: ${escapeHtml(localDoc.file_name)}</button>`;
    }
  } else if (materi.customLink) {
    const isHttp = /^https?:\/\//i.test(materi.customLink);
    const url = isHttp ? materi.customLink : encodeURI(materi.customLink);
    fileWrap.innerHTML = `<a href="${url}" target="_blank" onclick="recordActivityLog('BUKA_FILE', '${escapeHtml(materi.customLink)}')" class="btn-sm cyan">🔗 Buka File / Referensi: ${escapeHtml(materi.customLink)}</a>`;
  }

  const questions = getTrainingSoalList().filter(s => s.materiId === materiId);
  const qContainer = document.getElementById('belajarQuestionsContainer');
  const submitRow = document.getElementById('belajarSubmitRow');
  const resBanner = document.getElementById('belajarResultBanner');

  resBanner.classList.add('hidden');
  resBanner.innerHTML = '';

  if (!questions.length) {
    qContainer.innerHTML = `<div class="doc-sum">Belum ada soal latihan untuk materi ini. Silakan pelajari ringkasan di atas.</div>`;
    submitRow.classList.add('hidden');
    return;
  }

  submitRow.classList.remove('hidden');
  qContainer.innerHTML = questions.map((q, idx) => `
    <div class="quiz-q-card">
      <div style="font-size:13px;font-weight:800;color:#fff;margin-bottom:6px;">${idx + 1}. ${escapeHtml(q.question)}</div>
      ${['A', 'B', 'C', 'D'].map(optKey => `
        <label class="quiz-opt-label">
          <input type="radio" name="quiz_ans_${q.id}" value="${optKey}" />
          <span><strong>${optKey}.</strong> ${escapeHtml(q['opt' + optKey])}</span>
        </label>
      `).join('')}
      <div id="quiz_exp_${q.id}" class="hidden" style="margin-top:8px;font-size:11.5px;color:var(--cyan);"></div>
    </div>
  `).join('');
}

function closeBelajarMateri() {
  activeBelajarMateriId = null;
  document.getElementById('belajarDetailView').classList.add('hidden');
  document.getElementById('belajarListView').classList.remove('hidden');
  renderBelajarList();
}

function getOperatorScores() {
  try {
    return JSON.parse(localStorage.getItem(OPERATOR_SCORES_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function saveOperatorScores(list) {
  localStorage.setItem(OPERATOR_SCORES_KEY, JSON.stringify(list.slice(0, 400)));
}

function submitBelajarQuiz() {
  if (!activeBelajarMateriId) return;
  const materi = getTrainingMateriList().find(m => m.id === activeBelajarMateriId);
  const questions = getTrainingSoalList().filter(s => s.materiId === activeBelajarMateriId);
  if (!materi || !questions.length) return;

  let correct = 0;
  for (const q of questions) {
    const selected = document.querySelector(`input[name="quiz_ans_${q.id}"]:checked`);
    if (!selected) {
      alert('Harap jawab semua nomor soal sebelum mengirim jawaban.');
      return;
    }
    const isRight = selected.value === q.answer;
    if (isRight) correct++;

    const expEl = document.getElementById(`quiz_exp_${q.id}`);
    if (expEl) {
      expEl.classList.remove('hidden');
      expEl.style.color = isRight ? 'var(--green)' : '#FCA5A5';
      expEl.innerHTML = `${isRight ? '✅ Benar!' : `❌ Kurang tepat (Kunci: ${q.answer}).`} ${escapeHtml(q.explanation || '')}`;
    }
  }

  const score = Math.round((correct / questions.length) * 100);
  const status = score >= 75 ? 'Lulus' : 'Perlu Latihan Lagi';
  const entry = {
    id: 'SCORE-' + Date.now(),
    timestamp: new Date().toLocaleString('id-ID'),
    fullName: getActiveUserName(),
    role: currentUser ? currentUser.role : 'Operator (Ops Grup)',
    deviceId: getDeviceId(),
    materiId: materi.id,
    materiTitle: materi.title,
    totalQuestions: questions.length,
    correctCount: correct,
    score,
    status
  };

  const scores = getOperatorScores();
  scores.unshift(entry);
  saveOperatorScores(scores);

  const resBanner = document.getElementById('belajarResultBanner');
  resBanner.classList.remove('hidden');
  resBanner.innerHTML = `
    <div style="background:#0B192C;border:1px solid ${score >= 75 ? 'var(--green)' : 'var(--gold)'};border-radius:12px;padding:12px;">
      <div style="font-size:15px;font-weight:900;color:${score >= 75 ? 'var(--green)' : 'var(--gold)'};">Hasil Evaluasi: Skor ${score} (${status})</div>
      <div style="font-size:12px;color:#E2E8F0;margin-top:4px;">Jawaban Benar: <strong>${correct} dari ${questions.length} soal</strong> • Progres otomatis tersimpan ke Profil Anda.</div>
    </div>
  `;

  syncScoreToCloud(entry);
  renderProfileTab();
}

async function syncTrainingToCloud(showAlert = true) {
  const cfg = getOnlineConfig();
  if (!cfg.syncUrl || !navigator.onLine) {
    if (showAlert) alert('Materi & soal tersimpan di aplikasi. Hubungkan URL Google Apps Script untuk sinkronisasi cloud.');
    return;
  }
  try {
    await fetch(cfg.syncUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        type: 'SYNC_TRAINING',
        materi: getTrainingMateriList(),
        soal: getTrainingSoalList()
      })
    });
    if (showAlert) alert('Materi & bank soal berhasil disinkronkan ke Google Sheets!');
  } catch (err) {
    if (showAlert) alert(`Gagal sinkronisasi materi: ${err.message}`);
  }
}

async function syncScoreToCloud(scoreEntry) {
  const cfg = getOnlineConfig();
  if (!cfg.syncUrl || !navigator.onLine) return;
  try {
    await fetch(cfg.syncUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ type: 'ADD_SCORE', score: scoreEntry })
    });
  } catch (e) {}
}

/* =========================================================================
   BAGIAN 7: PROFIL, MOTIVASI & PANTUN UNIK PER USER, PROGRES, REKAP & KRITIK
   ========================================================================= */
function getHashIndexForUser(name, poolLength) {
  const clean = String(name || 'User').toLowerCase().trim();
  const daySeed = new Date().getDate();
  let hash = daySeed;
  for (let i = 0; i < clean.length; i++) {
    hash = ((hash << 5) - hash) + clean.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) % poolLength;
}

function getFeedbackList() {
  try {
    return JSON.parse(localStorage.getItem(FEEDBACK_LIST_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function saveFeedbackList(list) {
  localStorage.setItem(FEEDBACK_LIST_KEY, JSON.stringify(list.slice(0, 300)));
}

async function submitFeedbackToDeveloper() {
  const cat = document.getElementById('feedbackCategory')?.value || 'Fitur Aplikasi';
  const textEl = document.getElementById('feedbackText');
  const message = (textEl?.value || '').trim();
  if (!message) {
    alert('Silakan tulis kritik atau saran Anda terlebih dahulu.');
    return;
  }

  const fbItem = {
    id: 'FB-' + Date.now(),
    timestamp: new Date().toLocaleString('id-ID'),
    fullName: getActiveUserName(),
    role: currentUser ? currentUser.role : 'Operator (Ops Grup)',
    deviceId: getDeviceId(),
    ipAddress: getKnownIpAddress(),
    category: cat,
    message,
    status: 'Baru'
  };

  const list = getFeedbackList();
  list.unshift(fbItem);
  saveFeedbackList(list);
  textEl.value = '';

  const cfg = getOnlineConfig();
  if (cfg.syncUrl && navigator.onLine) {
    try {
      await fetch(cfg.syncUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ type: 'ADD_FEEDBACK', feedback: fbItem })
      });
    } catch (e) {}
  }

  renderProfileTab();
  alert('Terima kasih! Kritik & saran Anda berhasil dikirim untuk Developer.');
}

function syncAllPendingQueues(showAlert = false) {
  pushLogsToAppBackend(showAlert);
}

/* =========================================================================
   DATABASE BERTINGKAT: DAFTAR JUDUL -> DAFTAR ISI FILE
   ========================================================================= */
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
  const devMetaEl = document.getElementById('profileDeviceMeta');
  const motEl = document.getElementById('profileMotivationText');
  const panEl = document.getElementById('profilePantunText');
  const dlEl = document.getElementById('profileDownloadedList');
  const contEl = document.getElementById('profileContinueList');
  const likeEl = document.getElementById('profileLikedList');

  if (!nameEl) return;

  const activeName = getActiveUserName();
  const roleName = currentUser ? currentUser.role : 'Operator (Ops Grup)';
  nameEl.textContent = activeName;
  metaEl.textContent = `Peran: ${roleName} • SIPANDU PLTD`;
  if (devMetaEl) devMetaEl.textContent = `Device ID: ${getDeviceId()} • IP Terakhir: ${getKnownIpAddress()}`;

  // Motivasi & Pantun unik per user
  if (motEl) {
    const mIdx = getHashIndexForUser(activeName, MOTIVATION_POOL.length);
    motEl.textContent = `"${MOTIVATION_POOL[mIdx]}"`;
  }
  if (panEl) {
    const pIdx = getHashIndexForUser(activeName + '_pantun', PANTUN_POOL.length);
    panEl.textContent = PANTUN_POOL[pIdx];
  }

  // Progres Belajar Saya (Operator)
  const allScores = getOperatorScores();
  const myScores = allScores.filter(s => (s.fullName || '').toLowerCase() === activeName.toLowerCase());
  const statsBar = document.getElementById('operatorStatsBar');
  const myHistEl = document.getElementById('operatorScoreHistoryList');
  const totalMateri = getTrainingMateriList().length;

  if (statsBar && myHistEl) {
    const uniqueCompleted = new Set(myScores.map(s => s.materiId)).size;
    const avgScore = myScores.length
      ? Math.round(myScores.reduce((acc, s) => acc + Number(s.score || 0), 0) / myScores.length)
      : 0;
    const bestScore = myScores.length
      ? Math.max(...myScores.map(s => Number(s.score || 0)))
      : 0;

    statsBar.innerHTML = `
      <div class="stat-mini-card"><div class="stat-mini-val">${uniqueCompleted}/${totalMateri}</div><div class="stat-mini-lbl">Materi Selesai</div></div>
      <div class="stat-mini-card"><div class="stat-mini-val">${avgScore}</div><div class="stat-mini-lbl">Rata-Rata Skor</div></div>
      <div class="stat-mini-card"><div class="stat-mini-val">${bestScore}</div><div class="stat-mini-lbl">Skor Tertinggi</div></div>
      <div class="stat-mini-card"><div class="stat-mini-val">${myScores.length}x</div><div class="stat-mini-lbl">Total Latihan</div></div>
    `;

    if (!myScores.length) {
      myHistEl.innerHTML = `<div class="profile-item"><span class="doc-sum">Belum ada riwayat latihan soal. Buka menu Ruang Belajar untuk mulai berlatih.</span></div>`;
    } else {
      myHistEl.innerHTML = myScores.slice(0, 8).map(sc => `
        <div class="profile-item">
          <div>
            <div style="font-size:13px;font-weight:800;color:#fff;">${escapeHtml(sc.materiTitle)}</div>
            <div style="font-size:11px;color:var(--cyan);">Benar ${sc.correctCount}/${sc.totalQuestions} • ${escapeHtml(sc.timestamp)}</div>
          </div>
          <span class="badge-role" style="border-color:${sc.score >= 75 ? 'var(--green)' : 'var(--gold)'};color:${sc.score >= 75 ? 'var(--green)' : 'var(--gold)'};">Skor: ${sc.score} (${escapeHtml(sc.status)})</span>
        </div>
      `).join('');
    }
  }

  // Rekap Skor Semua Operator (Khusus Trainer / Site Leader & Developer)
  const trainerSec = document.getElementById('trainerRecapSection');
  const trainerTbody = document.getElementById('trainerScoreRecapTbody');
  if (trainerSec && trainerTbody) {
    if (isTrainerOrDev()) {
      trainerSec.classList.remove('hidden');
      const byOp = new Map();
      allScores.forEach(sc => {
        const key = (sc.fullName || 'Operator').toLowerCase();
        if (!byOp.has(key)) {
          byOp.set(key, {
            fullName: sc.fullName || 'Operator',
            materiSet: new Set(),
            scores: [],
            lastTime: sc.timestamp
          });
        }
        const rec = byOp.get(key);
        rec.materiSet.add(sc.materiId);
        rec.scores.push(Number(sc.score || 0));
      });

      if (!byOp.size) {
        trainerTbody.innerHTML = `<tr><td colspan="6" style="color:var(--text-muted);">Belum ada operator yang menyelesaikan latihan soal di Ruang Belajar.</td></tr>`;
      } else {
        trainerTbody.innerHTML = Array.from(byOp.values()).map(op => {
          const avg = Math.round(op.scores.reduce((a, b) => a + b, 0) / op.scores.length);
          const maxSc = Math.max(...op.scores);
          const status = avg >= 75 ? 'Kompeten (Lulus)' : 'Dalam Pembinaan';
          return `
            <tr>
              <td><strong>${escapeHtml(op.fullName)}</strong></td>
              <td>${op.materiSet.size} Materi (${op.scores.length}x Tes)</td>
              <td style="color:var(--gold);font-weight:800;">${avg}</td>
              <td style="color:var(--cyan);font-weight:800;">${maxSc}</td>
              <td style="color:${avg >= 75 ? 'var(--green)' : '#FDBA74'};font-weight:700;">${status}</td>
              <td>${escapeHtml(op.lastTime)}</td>
            </tr>
          `;
        }).join('');
      }
    } else {
      trainerSec.classList.add('hidden');
    }
  }

  // Kotak Masuk Kritik & Saran (Khusus Developer)
  const devFbSec = document.getElementById('developerFeedbackSection');
  const devFbList = document.getElementById('developerFeedbackList');
  if (devFbSec && devFbList) {
    if (isDeveloper()) {
      devFbSec.classList.remove('hidden');
      const fbItems = getFeedbackList();
      if (!fbItems.length) {
        devFbList.innerHTML = `<div class="profile-item"><span class="doc-sum">Belum ada kritik & saran yang masuk dari pengguna.</span></div>`;
      } else {
        devFbList.innerHTML = fbItems.map(fb => `
          <div class="profile-item" style="flex-direction:column;align-items:stretch;">
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:13px;color:#fff;">👤 ${escapeHtml(fb.fullName)} (${escapeHtml(fb.role)}) — <span style="color:var(--gold);">${escapeHtml(fb.category)}</span></strong>
              <span style="font-size:11px;color:var(--cyan);">${escapeHtml(fb.timestamp)}</span>
            </div>
            <div style="font-size:12.5px;color:#E2E8F0;margin-top:4px;">"${escapeHtml(fb.message)}"</div>
          </div>
        `).join('');
      }
    } else {
      devFbSec.classList.add('hidden');
    }
  }

  if (dlEl) {
    dlEl.innerHTML = userProfile.downloads.length === 0
      ? `<div class="profile-item"><span class="doc-sum">Belum ada file yang didownload.</span></div>`
      : userProfile.downloads.map(item => `
          <div class="profile-item">
            <div>
              <div style="font-size:13px;font-weight:800;color:#fff;">${escapeHtml(item.file_name)}</div>
              <div style="font-size:11px;color:var(--text-muted);">${escapeHtml(item.title)} • ${escapeHtml(item.downloadedAt)}</div>
            </div>
            <button type="button" class="btn-sm gold" onclick="openDocModal('${item.id}')">Buka</button>
          </div>
        `).join('');
  }

  if (contEl) {
    contEl.innerHTML = userProfile.continueReading.length === 0
      ? `<div class="profile-item"><span class="doc-sum">Belum ada riwayat bacaan.</span></div>`
      : userProfile.continueReading.map(item => `
          <div class="profile-item">
            <div>
              <div style="font-size:13px;font-weight:800;color:#fff;">${escapeHtml(item.title)}</div>
              <div style="font-size:11px;color:var(--cyan);">${escapeHtml(item.file_name)} • ${escapeHtml(item.updatedAt)}</div>
            </div>
            <button type="button" class="btn-sm gold" onclick="openDocModal('${item.id}')">Lanjutkan</button>
          </div>
        `).join('');
  }

  if (likeEl) {
    const likedDocs = userProfile.likedIds.map(id => appDB.documents.find(d => d.id === id)).filter(Boolean);
    likeEl.innerHTML = likedDocs.length === 0
      ? `<div class="profile-item"><span class="doc-sum">Belum ada judul yang disukai.</span></div>`
      : likedDocs.map(doc => `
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
  recordActivityLog('BUKA_FILE', doc.file_name || doc.title);

  document.getElementById('mCat').textContent = `${doc.category}${doc.sub_system ? ' • ' + doc.sub_system : ''} • ${doc.doc_code}`;
  document.getElementById('mTitle').textContent = doc.title;
  document.getElementById('mFile').textContent = `Referensi File: ${doc.file_name}`;

  const pdfLink = document.getElementById('mPdfLink');
  const encodedUrl = doc.pdf_path ? encodeURI(doc.pdf_path) : '';
  if (encodedUrl) {
    pdfLink.href = encodedUrl;
    pdfLink.onclick = () => {
      recordDownloadedFile(doc.id, doc.file_name, doc.title);
      recordActivityLog('BUKA_FILE', `Download: ${doc.file_name}`);
    };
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
  if (!tbody) return;
  const kw = (document.getElementById('coolantSearchInput')?.value || '').toLowerCase().trim();
  const typeFilter = document.getElementById('coolantTypeFilter')?.value || 'ALL';

  const rows = (appDB.coolant_table || []).filter(r => {
    const matchType = typeFilter === 'ALL' || (r.type || '').toLowerCase() === typeFilter.toLowerCase();
    const hay = `${r.prefix || ''} ${r.type || ''} ${r.kva || ''} ${r.maker || ''} ${r.spec || ''}`.toLowerCase();
    const matchKw = !kw || hay.includes(kw);
    return matchType && matchKw;
  });

  tbody.innerHTML = '';
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="12" style="color:var(--text-muted);text-align:center;padding:12px;">Data unit tidak ditemukan untuk filter tersebut.</td></tr>`;
    return;
  }

  rows.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="position:sticky;left:0;z-index:2;background:#0F213A;">${r.no}</td>
      <td style="position:sticky;left:36px;z-index:2;background:#0F213A;box-shadow:2px 0 6px rgba(0,0,0,0.45);white-space:nowrap;"><strong>${escapeHtml(r.prefix)}</strong></td>
      <td>${escapeHtml(r.type)}</td><td>${r.kva}</td>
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
  populateLocalDocDropdown();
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
  populateLocalDocDropdown();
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
        populateLocalDocDropdown();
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
  populateLocalDocDropdown();
  alert('Database berhasil di-reset ke bawaan.');
}
