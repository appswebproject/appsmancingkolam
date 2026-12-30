// DigitalNetCare@copyright

// ===== BLOK: DNC_CONFIG =====
const IS_PREVIEW = false; // Ubah menjadi false SAAT DEPLOY PRODUKSI agar terhubung murni ke Firebase tanpa data dummy

// PASTE FIREBASE CONFIG ANDA DI SINI
const firebaseConfig = {
  apiKey: "AIzaSyBLtKJxVaCUIkAsAwQdNauqWZt3V4krgo4",
  authDomain: "aplikasimancingkolam.firebaseapp.com",
  projectId: "aplikasimancingkolam",
  storageBucket: "aplikasimancingkolam.firebasestorage.app",
  messagingSenderId: "98156727466",
  appId: "1:98156727466:web:e8a71b0e62c7e86ddbd4d3"
};

const FIREBASE_SDK_BASE = 'https://www.gstatic.com/firebasejs/11.0.2';

const COLLECTIONS = {
  PENGGUNA: 'pengguna',
  PEMANCING: 'pemancing',
  JADWAL: 'jadwal_lomba',
  SERIES: 'series_event',
  SESI_KATEGORI: 'konfigurasi_sesi_kategori',
  PENDAFTARAN: 'pendaftaran_lomba',
  TANGKAPAN: 'catatan_tangkapan',
  PRODUK: 'produk_kantin',
  TRANSAKSI: 'transaksi_keuangan',
  PENGATURAN: 'pengaturan_sistem'
};

const ALIAS_NAMA_SESI = {
  'Sesi Mingguan 4 Jam': 'Sesi Mingguan Malam 4 Jam'
};

const SESI_MINGGUAN_TERPISAH = new Set([
  'Sesi Mingguan Malam 4 Jam',
  'Sesi Mingguan Siang 3 Jam'
]);

const STRUKTUR_SESI_STANDAR = [
  { sesiKe: 'Sesi 1', kategoriList: ['SS', 'Induk Bintang', 'Induk Ekstra'], kunciDurasi: 'defaultDurasiSesi1Menit', durasiDefaultMenit: 180 },
  { sesiKe: 'Sesi 2', kategoriList: ['SS'], kunciDurasi: 'defaultDurasiSesi2Menit', durasiDefaultMenit: 120 },
  { sesiKe: 'Sesi 3', kategoriList: ['Induk Bintang', 'SS'], kunciDurasi: 'defaultDurasiSesi3Menit', durasiDefaultMenit: 120 },
  { sesiKe: 'Sesi Mingguan Malam 4 Jam', kategoriList: ['Induk C1', 'Induk C2', 'SS', 'Induk Ekstra'], kunciDurasi: 'defaultDurasiSesi4Menit', durasiDefaultMenit: 240 },
  { sesiKe: 'Sesi Mingguan Siang 3 Jam', kategoriList: ['Induk C1', 'Induk C2', 'SS', 'Induk Ekstra'], kunciDurasi: 'defaultDurasiSesi5Menit', durasiDefaultMenit: 180 }
];

const ATURAN_JENDELA_SESI = {
  'Sesi 1': {
    'SS': { durasiMenit: 120, modeJendela: 'akhir', label: '2 jam terakhir Sesi 1' },
    'Induk Bintang': { durasiMenit: 90, modeJendela: 'akhir', label: '1,5 jam terakhir Sesi 1' },
    'Induk Ekstra': { durasiMenit: 60, modeJendela: 'akhir', label: '1 jam terakhir Sesi 1' }
  },
  'Sesi 2': {
    'SS': { durasiMenit: 60, modeJendela: 'akhir', label: '1 jam terakhir Sesi 2' }
  },
  'Sesi 3': {
    'Induk Bintang': { durasiMenit: 90, modeJendela: 'akhir', label: '1,5 jam terakhir Sesi 3' },
    'SS': { durasiMenit: 60, modeJendela: 'akhir', label: '1 jam terakhir Sesi 3' }
  },
  'Sesi Mingguan Malam 4 Jam': {
    'Induk C1': { durasiMenit: 120, modeJendela: 'awal', label: '2 jam pertama Sesi Mingguan Malam 4 Jam' },
    'Induk C2': { durasiMenit: 120, modeJendela: 'akhir', label: '2 jam terakhir Sesi Mingguan Malam 4 Jam' },
    'SS': { durasiMenit: 120, modeJendela: 'akhir', label: '2 jam terakhir Sesi Mingguan Malam 4 Jam' },
    'Induk Ekstra': { durasiMenit: 60, modeJendela: 'akhir', label: '1 jam terakhir Sesi Mingguan Malam 4 Jam' }
  },
  'Sesi Mingguan Siang 3 Jam': {
    'Induk C1': { durasiMenit: 90, modeJendela: 'awal', label: '1,5 jam pertama Sesi Mingguan Siang 3 Jam' },
    'Induk C2': { durasiMenit: 90, modeJendela: 'akhir', label: '1,5 jam terakhir Sesi Mingguan Siang 3 Jam' },
    'SS': { durasiMenit: 90, modeJendela: 'akhir', label: '1,5 jam terakhir Sesi Mingguan Siang 3 Jam' },
    'Induk Ekstra': { durasiMenit: 60, modeJendela: 'akhir', label: '1 jam terakhir Sesi Mingguan Siang 3 Jam' }
  }
};

const ATURAN_JENDELA_SESI_1 = ATURAN_JENDELA_SESI['Sesi 1'];
const KATEGORI_POLOS = 'Polos';
const BATAS_TOLERANSI_PENIMBANGAN_DETIK = 30 * 60;

const PREVIEW_ADMIN_EMAIL = 'admin@preview.dnc';
const PREVIEW_ADMIN_PASS = 'preview123';

// ===== BLOK: DNC_PWA =====
let deferredInstallPromptDnc = null;

function apakahModeStandalonePwa() {
  try {
    return window.matchMedia('(display-mode: standalone)').matches
      || window.navigator.standalone === true;
  } catch (_) {
    return false;
  }
}

function apakahBrowserIosSafari() {
  try {
    const ua = navigator.userAgent || '';
    const isIos = /iPad|iPhone|iPod/i.test(ua)
      || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isWebkit = /WebKit/i.test(ua) && !/CriOS|FxiOS|EdgiOS/i.test(ua);
    return isIos && isWebkit;
  } catch (_) {
    return false;
  }
}

function perbaruiTombolInstallPwa() {
  const tampil = !apakahModeStandalonePwa() && (Boolean(deferredInstallPromptDnc) || apakahBrowserIosSafari());
  const btnDesktop = document.getElementById('dnc-btn-install-pwa');
  const btnHp = document.getElementById('dnc-btn-install-pwa-hp');
  if (btnDesktop) btnDesktop.classList.toggle('dnc-disembunyikan', !tampil);
  if (btnHp) btnHp.classList.toggle('dnc-disembunyikan', !tampil);

  const btnLainnya = document.getElementById('dnc-btn-sheet-lainnya');
  if (btnLainnya) {
    const adaItemSheet = Array.from(document.querySelectorAll('#dnc-sheet-lainnya .dnc-sheet-item'))
      .some(el => !el.classList.contains('dnc-disembunyikan'));
    btnLainnya.classList.toggle('dnc-disembunyikan', !adaItemSheet);
  }
}

async function jalankanInstallPwaDnc() {
  document.getElementById('dnc-sheet-lainnya')?.classList.add('dnc-disembunyikan');
  if (deferredInstallPromptDnc) {
    const promptEvent = deferredInstallPromptDnc;
    deferredInstallPromptDnc = null;
    try {
      await promptEvent.prompt();
      const pilihan = await promptEvent.userChoice;
      if (pilihan?.outcome === 'accepted') {
        if (typeof tampilkanToast === 'function') {
          tampilkanToast('Instalasi aplikasi sedang diproses oleh perangkat Anda.', 'sukses');
        }
      } else {
        deferredInstallPromptDnc = null;
      }
    } catch (_) {
      if (typeof tampilkanToast === 'function') {
        tampilkanToast('Gunakan menu browser (ikon Install / Tambahkan ke Layar Utama) untuk memasang aplikasi.', 'info');
      }
    } finally {
      perbaruiTombolInstallPwa();
    }
    return;
  }

  if (apakahBrowserIosSafari()) {
    if (typeof tampilkanToast === 'function') {
      tampilkanToast('Untuk install di iPhone/iPad: ketuk ikon Bagikan (Share) di Safari lalu pilih "Tambah ke Layar Utama".', 'info');
    }
    return;
  }

  if (typeof tampilkanToast === 'function') {
    tampilkanToast('Buka menu browser (⋮) lalu pilih "Install aplikasi" atau "Tambahkan ke Layar Utama".', 'info');
  }
}

function pasangHandlerInstallPwa() {
  const btnDesktop = document.getElementById('dnc-btn-install-pwa');
  const btnHp = document.getElementById('dnc-btn-install-pwa-hp');
  if (btnDesktop && !btnDesktop.dataset.pwaBound) {
    btnDesktop.dataset.pwaBound = '1';
    btnDesktop.addEventListener('click', jalankanInstallPwaDnc);
  }
  if (btnHp && !btnHp.dataset.pwaBound) {
    btnHp.dataset.pwaBound = '1';
    btnHp.addEventListener('click', jalankanInstallPwaDnc);
  }
  perbaruiTombolInstallPwa();
}

(function initPwaDnc() {
  try {
    if (!document.querySelector('link[rel="manifest"]')) {
      const link = document.createElement('link');
      link.rel = 'manifest';
      link.href = './manifest.json?v=20261230b';
      document.head.appendChild(link);
    }
  } catch (_) {
    // Abaikan jika browser membatasi akses DOM head
  }

  try {
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredInstallPromptDnc = e;
      perbaruiTombolInstallPwa();
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPromptDnc = null;
      perbaruiTombolInstallPwa();
      if (typeof tampilkanToast === 'function') {
        tampilkanToast('Aplikasi berhasil di-install ke perangkat Anda.', 'sukses');
      }
    });
  } catch (_) {
    // Event install PWA opsional
  }

  try {
    const isSecureContextPwa = location.protocol === 'https:'
      || location.hostname === 'localhost'
      || location.hostname === '127.0.0.1';
    if ('serviceWorker' in navigator && isSecureContextPwa) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js?v=20261230b', { scope: './' })
          .then(reg => {
            reg.addEventListener('updatefound', () => {
              const swBaru = reg.installing;
              if (!swBaru) return;
              swBaru.addEventListener('statechange', () => {
                if (swBaru.state === 'installed' && navigator.serviceWorker.controller) {
                  swBaru.postMessage({ type: 'SKIP_WAITING' });
                }
              });
            });
          })
          .catch(() => {});
      });
    }
  } catch (_) {
    // Registrasi Service Worker opsional
  }
})();

// ===== BLOK: DNC_CORE =====
const esc = v => String(v === null || v === undefined ? '' : v)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const teks = v => String(v === null || v === undefined ? '' : v).toLowerCase();

const $ = id => document.getElementById(id);

async function hashTeks(nilai) {
  const buf = new TextEncoder().encode(String(nilai || ''));
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function denganLoading(btn, teksProses, kerja) {
  if (!btn) return await kerja();
  const htmlAsli = btn.innerHTML;
  const teksAsli = btn.textContent;
  btn.disabled = true;
  btn.textContent = teksProses;
  try {
    return await kerja();
  } catch (e) {
    tampilkanToast(e?.message || 'Terjadi kesalahan.', 'error');
    return null;
  } finally {
    btn.disabled = false;
    btn.innerHTML = htmlAsli || esc(teksAsli);
  }
}

function togglePassword(idInput, btn) {
  const inp = $(idInput);
  if (!inp) return;
  const isPass = inp.type === 'password';
  inp.type = isPass ? 'text' : 'password';
  const iconUse = btn?.querySelector('use');
  if (iconUse) iconUse.setAttribute('href', isPass ? '#icon-eye-off' : '#icon-eye');
}

let _chartJsPromise = null;
function muatChartJs() {
  if (window.Chart) return Promise.resolve(window.Chart);
  if (_chartJsPromise) return _chartJsPromise;
  _chartJsPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js';
    s.onload = () => resolve(window.Chart);
    s.onerror = () => reject(new Error('Gagal memuat pustaka grafik.'));
    document.head.appendChild(s);
  });
  return _chartJsPromise;
}

function hariIniIso() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function tahunSekarang() {
  return new Date().getFullYear();
}

function bulanSekarangPrefix() {
  return hariIniIso().slice(0, 7);
}

function formatRupiah(nominal) {
  const n = Number(nominal || 0);
  const tanda = n < 0 ? '-' : '';
  return `${tanda}Rp ${Math.abs(Math.round(n)).toLocaleString('id-ID')}`;
}

function formatBerat(kg) {
  const n = Number(kg || 0);
  return `${n.toFixed(3)} kg`;
}

function formatPoin(poin) {
  const n = Number(poin || 0);
  return Number.isInteger(n) ? `${n}` : n.toFixed(2).replace(/\.?0+$/, '');
}

function keTimestampMs(val) {
  if (!val) return 0;
  if (typeof val === 'number') return val;
  if (typeof val === 'string') {
    const t = Date.parse(val);
    return Number.isNaN(t) ? 0 : t;
  }
  if (typeof val.toMillis === 'function') return val.toMillis();
  if (typeof val.seconds === 'number') return val.seconds * 1000;
  return 0;
}

function formatTanggal(val) {
  if (!val) return '-';
  if (typeof val === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
    const [y, m, d] = val.split('-');
    return `${d}/${m}/${y}`;
  }
  const ms = keTimestampMs(val);
  if (!ms) return String(val);
  const dt = new Date(ms);
  const d = String(dt.getDate()).padStart(2, '0');
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  return `${d}/${m}/${dt.getFullYear()}`;
}

function formatJam(val) {
  const ms = keTimestampMs(val);
  if (!ms) return '-';
  const dt = new Date(ms);
  return `${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}:${String(dt.getSeconds()).padStart(2, '0')}`;
}

function formatCountdown(detik) {
  const s = Math.max(0, Math.floor(detik));
  const j = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const d = s % 60;
  return `${String(j).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(d).padStart(2, '0')}`;
}

function formatSegmenCountdown(detik) {
  const s = Math.max(0, Math.floor(Number(detik) || 0));
  const j = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const d = s % 60;
  return {
    jam: String(j).padStart(2, '0'),
    menit: String(m).padStart(2, '0'),
    detik: String(d).padStart(2, '0')
  };
}

function pecahCountdown(detik) {
  return formatSegmenCountdown(detik);
}

function formatLabelDurasi(durasiMenit) {
  const totalDetik = Math.max(0, Math.round(Number(durasiMenit || 0) * 60));
  const j = Math.floor(totalDetik / 3600);
  const m = Math.floor((totalDetik % 3600) / 60);
  const d = totalDetik % 60;
  const bagian = [];
  if (j > 0) bagian.push(`${j} jam`);
  if (m > 0) bagian.push(`${m} mnt`);
  if (d > 0 || bagian.length === 0) bagian.push(`${d} dtk`);
  return bagian.join(' ');
}

function debounce(fn, ms = 250) {
  let t = null;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

function unduhCsv(namaFile, header, barisData) {
  const selAman = v => {
    const str = String(v === null || v === undefined ? '' : v).replace(/"/g, '""');
    return `"${str}"`;
  };
  const lines = [header.map(selAman).join(',')];
  for (const row of barisData) {
    lines.push(row.map(selAman).join(','));
  }
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = namaFile;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function tampilkanToast(pesan, jenis = 'sukses') {
  const wadah = $('dnc-toast-container');
  if (!wadah) return;
  const el = document.createElement('div');
  el.className = `dnc-toast ${jenis}`;
  el.innerHTML = `<span>${esc(pesan)}</span>`;
  wadah.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3600);
}

let _aksiKonfirmasi = null;
function bukaKonfirmasi(judul, pesan, teksYa, callback) {
  $('dnc-konfirmasi-judul').textContent = judul || 'Konfirmasi Hapus';
  $('dnc-konfirmasi-pesan').textContent = pesan || 'Apakah Anda yakin ingin menghapus data ini?';
  $('dnc-btn-ya-konfirmasi').textContent = teksYa || 'Hapus';
  _aksiKonfirmasi = callback;
  $('dnc-modal-konfirmasi').classList.remove('dnc-disembunyikan');
}

function tutupKonfirmasi() {
  $('dnc-modal-konfirmasi').classList.add('dnc-disembunyikan');
  _aksiKonfirmasi = null;
}

const sudahDimuat = {
  'DNC-M1': false,
  'DNC-M2': false,
  'DNC-M3': false,
  'DNC-M4': false,
  'DNC-M5': false,
  'DNC-M6': false
};

const stateMemori = {
  pengaturan: null,
  pengguna: [],
  pemancing: [],
  jadwal: [],
  seriesEvent: [],
  sesiKategori: [],
  pendaftaran: [],
  pendaftaranM3: [],
  tangkapan: [],
  produk: [],
  transaksi: [],
  menuAktif: 'DNC-M1',
  lombaAktifM3: '',
  eventAktifM4: '',
  seriesAktifM4: '',
  keranjangKantin: [],
  chartArusKas: null,
  chartTopPoin: null,
  timerIntervalId: null,
  suaraTimerAktif: (function () {
    try { return localStorage.getItem('dnc_suara_timer_aktif') !== '0'; } catch (_) { return true; }
  })(),
  audioCtxTimer: null,
  statusFaseSebelumnya: {},
  notifTimerTerkirim: {},
  draftGambarLogin: '',
  hadiahTahunan: null,
  terpilihJadwal: new Set(),
  terpilihTangkapan: new Set(),
  overrideManualSesiForm: false,
  overrideManualKategoriForm: false,
  filterPeriodeM1: {
    preset: 'bulan_ini',
    mulai: '',
    selesai: ''
  }
};

function tandaiSemuaKotor(...menus) {
  for (const m of menus) {
    if (Object.prototype.hasOwnProperty.call(sudahDimuat, m)) {
      sudahDimuat[m] = false;
    }
  }
}

function dapatkanPengaturanDefault() {
  const base = {
    id: 'default_config',
    namaPemancingan: 'Kolam Pemancingan',
    gambarLogin: '',
    defaultDurasiSesi1Menit: 180,
    defaultDurasiSesi2Menit: 120,
    defaultDurasiSesi3Menit: 120,
    defaultDurasiSesi4Menit: 240,
    defaultDurasiSesi5Menit: 180,
    defaultPoinInduk1: 5,
    defaultPoinInduk2: 4,
    defaultPoinInduk3: 3,
    defaultPoinTotalBerat: 2
  };
  return stateMemori.pengaturan ? { ...base, ...stateMemori.pengaturan } : base;
}

function apakahUrlGambarLoginValid(val) {
  const s = String(val || '').trim();
  if (!s) return false;
  return (/^data:image\/(jpeg|jpg|png|webp);base64,[a-zA-Z0-9+/=]+$/i).test(s) || (/^https:\/\/.+/i).test(s);
}

function terapkanGambarLoginUI(src = '') {
  const wrap = $('dnc-login-gambar-wrap');
  const img = $('dnc-login-gambar-img');
  if (!wrap || !img) return;
  const bersih = String(src || '').trim();
  if (apakahUrlGambarLoginValid(bersih)) {
    img.src = bersih;
    wrap.hidden = false;
  } else {
    img.removeAttribute('src');
    wrap.hidden = true;
  }
}

function renderPratinjauGambarLoginM6(src = '', pesanStatus = '') {
  const wrap = $('dnc-set-login-gambar-preview-wrap');
  const img = $('dnc-set-login-gambar-preview');
  const kosong = $('dnc-set-login-gambar-kosong');
  const btnHapus = $('dnc-btn-hapus-login-gambar');
  const statusEl = $('dnc-set-login-gambar-status');
  const bersih = String(src || '').trim();
  const valid = apakahUrlGambarLoginValid(bersih);

  if (wrap) wrap.hidden = !valid;
  if (kosong) kosong.hidden = valid;
  if (btnHapus) btnHapus.hidden = !valid;
  if (img) {
    if (valid) img.src = bersih;
    else img.removeAttribute('src');
  }
  if (statusEl) {
    statusEl.textContent = pesanStatus || (valid
      ? 'Gambar halaman login aktif. Klik Simpan Pengaturan setelah mengganti atau menghapus gambar.'
      : 'Rekomendasi rasio lanskap 16:9. Gambar akan dikompresi otomatis sebelum disimpan agar ringan dimuat di HP maupun desktop.');
  }
}

async function kompresGambarLogin(file) {
  if (!file) throw new Error('File gambar belum dipilih.');
  const tipeValid = ['image/jpeg', 'image/png', 'image/webp'];
  if (file.type && !tipeValid.includes(file.type.toLowerCase())) {
    throw new Error('Format gambar harus JPG, PNG, atau WebP.');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Ukuran file terlalu besar (maksimal 10 MB).');
  }

  const dataAwal = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('File bukan gambar yang valid atau rusak.'));
    el.src = dataAwal;
  });

  const maxW = 960;
  const maxH = 540;
  const rasio = Math.min(1, maxW / (img.naturalWidth || maxW), maxH / (img.naturalHeight || maxH));
  const w = Math.max(1, Math.round((img.naturalWidth || maxW) * rasio));
  const h = Math.max(1, Math.round((img.naturalHeight || maxH) * rasio));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);

  const batasKarakter = 420000;
  const kandidat = [
    ['image/webp', 0.82],
    ['image/webp', 0.70],
    ['image/webp', 0.58],
    ['image/jpeg', 0.80],
    ['image/jpeg', 0.66],
    ['image/jpeg', 0.52]
  ];

  let hasil = '';
  for (const [mime, q] of kandidat) {
    const out = canvas.toDataURL(mime, q);
    if (out.startsWith(`data:${mime};base64,`)) {
      hasil = out;
      if (out.length <= batasKarakter) break;
    }
  }
  if (!hasil) hasil = canvas.toDataURL('image/jpeg', 0.6);
  if (hasil.length > 650000) {
    throw new Error('Hasil kompresi gambar masih terlalu besar untuk disimpan. Gunakan foto dengan resolusi lebih kecil.');
  }
  return hasil;
}

async function muatPengaturanPublikLogin() {
  try {
    const cfg = await dbGetById(COLLECTIONS.PENGATURAN, 'default_config');
    if (cfg) stateMemori.pengaturan = cfg;
  } catch (_) {
    // Abaikan jika Firestore Rules belum mengizinkan baca publik sebelum login
  }
  terapkanNamaKolamUI();
}

function terapkanNamaKolamUI() {
  const cfg = dapatkanPengaturanDefault();
  const nama = cfg.namaPemancingan || 'Manajemen Lomba Pemancingan';
  if ($('dnc-sidebar-nama-kolam')) $('dnc-sidebar-nama-kolam').textContent = nama;
  if ($('dnc-topbar-nama-kolam')) $('dnc-topbar-nama-kolam').textContent = nama;
  if ($('dnc-login-nama-aplikasi')) $('dnc-login-nama-aplikasi').textContent = nama;
  terapkanGambarLoginUI(cfg.gambarLogin || '');
}

function kelasBadgeStatusLomba(status) {
  if (status === 'Berlangsung') return 'dnc-badge-primer';
  if (status === 'Selesai') return 'dnc-badge-sukses';
  return 'dnc-badge-peringatan';
}

function kelasBadgeJenisLomba(jenis) {
  return jenis === 'Event Khusus' ? 'dnc-badge-info' : 'dnc-badge-netral';
}

function kodeOtomatis(daftar, field, prefix) {
  let maxNum = 0;
  for (const item of daftar) {
    const val = String(item[field] || '');
    const m = val.match(/(\d+)$/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n > maxNum) maxNum = n;
    }
  }
  return `${prefix}${String(maxNum + 1).padStart(3, '0')}`;
}

function normalisasiNamaSesi(namaSesi) {
  const raw = String(namaSesi || '').trim();
  if (!raw) return '';
  return ALIAS_NAMA_SESI[raw] || raw;
}

function normalisasiDaftarSesiTeks(sesiDiikuti) {
  const hasil = [];
  const sudah = new Set();
  for (const bagian of String(sesiDiikuti || '').split(',')) {
    const norm = normalisasiNamaSesi(bagian);
    if (norm && !sudah.has(norm)) {
      sudah.add(norm);
      hasil.push(norm);
    }
  }
  return hasil.join(', ');
}

function apakahSesiMingguanTerpisah(sesiKe) {
  return SESI_MINGGUAN_TERPISAH.has(normalisasiNamaSesi(sesiKe));
}

function normalisasiDokumenSesiLama(namaKoleksi, doc) {
  if (!doc || typeof doc !== 'object') return doc;
  if (namaKoleksi === COLLECTIONS.JADWAL && doc.sesiLomba) {
    const norm = normalisasiNamaSesi(doc.sesiLomba);
    if (norm !== doc.sesiLomba) return { ...doc, sesiLomba: norm };
  } else if ((namaKoleksi === COLLECTIONS.SESI_KATEGORI || namaKoleksi === COLLECTIONS.TANGKAPAN) && doc.sesiKe) {
    const norm = normalisasiNamaSesi(doc.sesiKe);
    if (norm !== doc.sesiKe) return { ...doc, sesiKe: norm };
  } else if (namaKoleksi === COLLECTIONS.PENDAFTARAN && doc.sesiDiikuti) {
    const norm = normalisasiDaftarSesiTeks(doc.sesiDiikuti);
    if (norm !== doc.sesiDiikuti) return { ...doc, sesiDiikuti: norm };
  }
  return doc;
}

function kategoriTersediaUntukSesi(sesiKe) {
  const sesiNorm = normalisasiNamaSesi(sesiKe);
  const found = STRUKTUR_SESI_STANDAR.find(s => s.sesiKe === sesiNorm);
  return found ? found.kategoriList : ['SS'];
}

function dapatkanStrukturSesiLomba(lomba) {
  const sesiTarget = normalisasiNamaSesi(lomba?.sesiLomba);
  if (sesiTarget) {
    const cocok = STRUKTUR_SESI_STANDAR.find(s => s.sesiKe === sesiTarget);
    if (cocok) return [cocok];
  }
  if (lomba?.jenisLomba === 'Event Khusus') {
    return STRUKTUR_SESI_STANDAR.filter(s => s.sesiKe === 'Sesi 1' || s.sesiKe === 'Sesi 2');
  }
  return STRUKTUR_SESI_STANDAR.filter(s => !apakahSesiMingguanTerpisah(s.sesiKe));
}

function dapatkanLabelSesiLomba(lomba) {
  const sesiTarget = normalisasiNamaSesi(lomba?.sesiLomba);
  if (sesiTarget && STRUKTUR_SESI_STANDAR.some(s => s.sesiKe === sesiTarget)) {
    return sesiTarget;
  }
  return lomba?.jenisLomba === 'Event Khusus' ? 'Event Khusus (Sesi 1–2)' : 'Semua Sesi (1–3)';
}

function kelasBadgeSesiLomba(sesiLomba) {
  const sesiNorm = normalisasiNamaSesi(sesiLomba);
  if (sesiNorm === 'Sesi 1') return 'dnc-badge-primer';
  if (sesiNorm === 'Sesi 2') return 'dnc-badge-peringatan';
  if (sesiNorm === 'Sesi 3') return 'dnc-badge-sukses';
  if (sesiNorm === 'Sesi Mingguan Malam 4 Jam') return 'dnc-badge-ungu';
  if (sesiNorm === 'Sesi Mingguan Siang 3 Jam') return 'dnc-badge-info';
  return 'dnc-badge-info';
}

function formatLabelDurasiRingkas(durasiMenit) {
  const m = Math.max(0, Number(durasiMenit || 0));
  if (m >= 60 && m % 60 === 0) return `${m / 60} Jam`;
  if (m >= 60 && m % 30 === 0) return `${String(m / 60).replace('.', ',')} Jam`;
  return `${m} Menit`;
}

function sinkronSelectSesiLomba(selectId, daftarSesi, opsi = {}) {
  const sel = $(selectId);
  if (!sel) return;
  const {
    sertakanSemua = false,
    labelSemua = 'Semua Sesi',
    kunciJikaTunggal = false,
    tampilkanDurasi = false
  } = opsi;
  const list = (daftarSesi && daftarSesi.length > 0) ? daftarSesi : STRUKTUR_SESI_STANDAR;
  const lama = sel.value;
  const cfg = dapatkanPengaturanDefault();
  const htmlOpsi = [];
  if (sertakanSemua && (!kunciJikaTunggal || list.length > 1)) {
    htmlOpsi.push(`<option value="">${esc(labelSemua)}</option>`);
  }
  for (const s of list) {
    let label = s.sesiKe;
    if (tampilkanDurasi) {
      const durMenit = Number(cfg[s.kunciDurasi] || s.durasiDefaultMenit || 120);
      label = `${s.sesiKe} (${formatLabelDurasiRingkas(durMenit)})`;
    }
    htmlOpsi.push(`<option value="${esc(s.sesiKe)}">${esc(label)}</option>`);
  }
  sel.innerHTML = htmlOpsi.join('');
  const validVals = new Set(list.map(s => s.sesiKe));
  if (sertakanSemua && (!kunciJikaTunggal || list.length > 1)) validVals.add('');
  if (validVals.has(lama)) {
    sel.value = lama;
  } else {
    sel.value = (sertakanSemua && (!kunciJikaTunggal || list.length > 1)) ? '' : list[0].sesiKe;
  }
}

function dapatkanSeriesUntukLomba(lomba) {
  if (!lomba) return null;
  const daftar = stateMemori.seriesEvent || [];
  if (lomba.seriesId) {
    const cocokId = daftar.find(s => s.id === lomba.seriesId);
    if (cocokId) return cocokId;
  }
  const tgl = String(lomba.tanggalLomba || '').trim();
  if (!tgl) return null;
  const cocokTanggal = daftar.filter(s =>
    s.tanggalMulai && s.tanggalSelesai && tgl >= s.tanggalMulai && tgl <= s.tanggalSelesai
  );
  if (cocokTanggal.length === 0) return null;
  return cocokTanggal.find(s => s.statusSeries === 'Aktif') || cocokTanggal[0];
}

function dapatkanBobotPoinEvent(lomba, series = null) {
  if (!lomba || lomba.jenisLomba !== 'Event Khusus') {
    return { poinInduk1: 0, poinInduk2: 0, poinInduk3: 0, poinTotalBerat: 0 };
  }
  const cfg = dapatkanPengaturanDefault();
  const sr = series || dapatkanSeriesUntukLomba(lomba);
  const ambil = (nilaiLomba, nilaiSeries, nilaiCfg, fallback) => {
    if (nilaiLomba !== undefined && nilaiLomba !== null && nilaiLomba !== '') {
      return Math.max(0, Number(nilaiLomba));
    }
    if (nilaiSeries !== undefined && nilaiSeries !== null && nilaiSeries !== '') {
      return Math.max(0, Number(nilaiSeries));
    }
    if (nilaiCfg !== undefined && nilaiCfg !== null && nilaiCfg !== '') {
      return Math.max(0, Number(nilaiCfg));
    }
    return fallback;
  };
  return {
    poinInduk1: ambil(lomba.poinInduk1, sr?.poinInduk1, cfg.defaultPoinInduk1, 5),
    poinInduk2: ambil(lomba.poinInduk2, sr?.poinInduk2, cfg.defaultPoinInduk2, 4),
    poinInduk3: ambil(lomba.poinInduk3, sr?.poinInduk3, cfg.defaultPoinInduk3, 3),
    poinTotalBerat: ambil(lomba.poinTotalBerat, sr?.poinTotalBerat, cfg.defaultPoinTotalBerat, 2)
  };
}

function hitungNominasiSemuaSesi(lomba, daftarTangkapanLomba, daftarSk = null) {
  const daftar = Array.isArray(daftarTangkapanLomba) ? daftarTangkapanLomba : [];
  const sesiUrut = [];
  const sudah = new Set();
  const tambahSesi = s => {
    if (!s || sudah.has(s)) return;
    sudah.add(s);
    sesiUrut.push(s);
  };
  dapatkanStrukturSesiLomba(lomba).forEach(s => tambahSesi(s.sesiKe));
  daftar.forEach(t => tambahSesi(t.sesiKe));
  if (sesiUrut.length === 0) tambahSesi('Sesi 1');

  const statusMap = new Map();
  const indukPodium = [];
  const semuaInduk = [];
  const ikanTitipan = [];
  const nominasiPerSesi = {};

  for (const sesiKe of sesiUrut) {
    const nomSesi = hitungNominasiLapak(daftar, sesiKe, daftarSk);
    nominasiPerSesi[sesiKe] = nomSesi;
    for (const [id, st] of nomSesi.statusMap.entries()) {
      statusMap.set(id, st);
    }
    indukPodium.push(...nomSesi.indukPodium);
    semuaInduk.push(...nomSesi.semuaInduk);
    ikanTitipan.push(...nomSesi.ikanTitipan);
  }

  return {
    sesiUrut,
    nominasiPerSesi,
    statusMap,
    indukPodium,
    semuaInduk,
    ikanTitipan
  };
}

function hitungPoinPodiumEvent(lomba, daftarTangkapanLomba, series = null) {
  const bobot = dapatkanBobotPoinEvent(lomba, series);
  const daftarSkLomba = (lomba && stateMemori.lombaAktifM3 === lomba.id) ? stateMemori.sesiKategori : null;
  const daftarTgk = Array.isArray(daftarTangkapanLomba) ? daftarTangkapanLomba : [];
  const nominasi = hitungNominasiSemuaSesi(lomba, daftarTgk, daftarSkLomba);
  const poinByTangkapanId = new Map();
  const poinByPemancingId = new Map();
  const podiumList = [];
  const totalBeratPodiumList = [];

  if (!lomba || lomba.jenisLomba !== 'Event Khusus') {
    return { bobot, nominasi, podiumList, totalBeratPodiumList, poinByTangkapanId, poinByPemancingId };
  }

  const tabelPoin = { 1: bobot.poinInduk1, 2: bobot.poinInduk2, 3: bobot.poinInduk3 };
  for (const item of nominasi.indukPodium) {
    const poin = Number(tabelPoin[item.peringkatInduk] || 0);
    const entry = { ...item, poinEvent: poin };
    podiumList.push(entry);
    poinByTangkapanId.set(item.id, Number(((poinByTangkapanId.get(item.id) || 0) + poin).toFixed(2)));
    const keyPmc = item.pemancingId || item.namaPemancing;
    if (keyPmc) {
      const prev = poinByPemancingId.get(keyPmc);
      if (!prev) {
        poinByPemancingId.set(keyPmc, {
          peringkatInduk: item.peringkatInduk,
          daftarPeringkat: [item.peringkatInduk],
          totalBeratCount: 0,
          daftarTotalBeratSesi: [],
          poinEvent: poin,
          beratTerbaik: item.beratKg,
          beratTotalTerbaik: 0,
          tangkapanId: item.id
        });
      } else {
        prev.daftarPeringkat.push(item.peringkatInduk);
        prev.peringkatInduk = prev.peringkatInduk > 0 ? Math.min(prev.peringkatInduk, item.peringkatInduk) : item.peringkatInduk;
        prev.poinEvent = Number((prev.poinEvent + poin).toFixed(2));
        if (item.beratKg > prev.beratTerbaik) {
          prev.beratTerbaik = item.beratKg;
          prev.tangkapanId = item.id;
        }
      }
    }
  }

  // Poin Total Berat Terbanyak per sesi (Pemenang Total C: Total Korang + Titipan terberat Lapak A vs Lapak B)
  const poinTB = Number(bobot.poinTotalBerat || 0);
  if (poinTB > 0) {
    for (const sesiKe of nominasi.sesiUrut) {
      const nomSesi = nominasi.nominasiPerSesi[sesiKe];
      const pemenangTB = nomSesi?.pemenangC;
      if (!pemenangTB || !(Number(pemenangTB.totalBerat || 0) > 0)) continue;

      const keyPmc = pemenangTB.pemancingId || pemenangTB.namaPemancing;
      if (!keyPmc) continue;

      const kandidatTgk = daftarTgk.filter(t => {
        if (t.sesiKe !== sesiKe) return false;
        const kT = t.pemancingId || t.namaPemancingSnapshot;
        if (kT !== keyPmc) return false;
        const st = nominasi.statusMap.get(t.id);
        return dapatkanJenisTimbang(t) === 'Total Korang' || Boolean(st?.isTitipan);
      }).sort((a, b) => {
        const aKorang = dapatkanJenisTimbang(a) === 'Total Korang' ? 1 : 0;
        const bKorang = dapatkanJenisTimbang(b) === 'Total Korang' ? 1 : 0;
        if (bKorang !== aKorang) return bKorang - aKorang;
        return Number(b.beratKg || 0) - Number(a.beratKg || 0);
      });
      const tgkRef = kandidatTgk[0] || null;
      if (tgkRef) {
        poinByTangkapanId.set(tgkRef.id, Number(((poinByTangkapanId.get(tgkRef.id) || 0) + poinTB).toFixed(2)));
      }

      totalBeratPodiumList.push({
        sesiKe,
        pemancingId: pemenangTB.pemancingId || keyPmc,
        namaPemancing: pemenangTB.namaPemancing || '-',
        blokLapak: pemenangTB.blokLapak || '-',
        nomorLapak: pemenangTB.nomorLapak || '-',
        totalBerat: Number(pemenangTB.totalBerat || 0),
        poinEvent: poinTB,
        tangkapanId: tgkRef?.id || ''
      });

      const prev = poinByPemancingId.get(keyPmc);
      if (!prev) {
        poinByPemancingId.set(keyPmc, {
          peringkatInduk: 0,
          daftarPeringkat: [],
          totalBeratCount: 1,
          daftarTotalBeratSesi: [sesiKe],
          poinEvent: poinTB,
          beratTerbaik: 0,
          beratTotalTerbaik: Number(pemenangTB.totalBerat || 0),
          tangkapanId: tgkRef?.id || ''
        });
      } else {
        prev.totalBeratCount = Number(prev.totalBeratCount || 0) + 1;
        prev.daftarTotalBeratSesi = [...(prev.daftarTotalBeratSesi || []), sesiKe];
        prev.poinEvent = Number((prev.poinEvent + poinTB).toFixed(2));
        prev.beratTotalTerbaik = Math.max(Number(prev.beratTotalTerbaik || 0), Number(pemenangTB.totalBerat || 0));
      }
    }
  }

  return { bobot, nominasi, podiumList, totalBeratPodiumList, poinByTangkapanId, poinByPemancingId };
}

async function sinkronkanPoinEventLomba(lombaId) {
  if (!lombaId) return;
  const lomba = stateMemori.jadwal.find(j => j.id === lombaId) || await dbGetById(COLLECTIONS.JADWAL, lombaId);
  if (!lomba) return;
  const daftar = await dbList(COLLECTIONS.TANGKAPAN, { whereEq: { lombaId }, limit: 300 });
  const { poinByTangkapanId } = hitungPoinPodiumEvent(lomba, daftar);
  for (const t of daftar) {
    const poinBaru = lomba.jenisLomba === 'Event Khusus' ? Number(poinByTangkapanId.get(t.id) || 0) : 0;
    if (Number(t.poinEventDidapat || 0) !== poinBaru) {
      await dbUpdate(COLLECTIONS.TANGKAPAN, t.id, { poinEventDidapat: poinBaru });
    }
  }
}

function dapatkanJenisTimbang(item) {
  return String(item?.jenisTimbang || '').trim() === 'Total Korang'
    ? 'Total Korang'
    : 'Ikan Induk';
}

function deteksiBlokLapak(item) {
  const lapak = String(item?.nomorLapak || '').trim().toUpperCase();
  if (lapak.startsWith('A')) return 'Lapak A';
  if (lapak.startsWith('B')) return 'Lapak B';
  const matchAngka = lapak.match(/\d+/);
  if (matchAngka) {
    const angka = parseInt(matchAngka[0], 10);
    if (angka >= 1 && angka <= 30) return 'Lapak A';
    if (angka >= 31 && angka <= 60) return 'Lapak B';
  }
  const raw = String(item?.blokLapak || '').trim();
  if (raw === 'Lapak A' || raw === 'Lapak B') return raw;
  return '';
}

function dapatkanBlokLapak(item) {
  return deteksiBlokLapak(item);
}

function formatLabelLapak(blokLapak, nomorLapak) {
  const no = String(nomorLapak || '-').trim() || '-';
  return blokLapak ? `${blokLapak} (${no})` : `Lapak ${no}`;
}

function dapatkanSkReferensiJendela(sesiKe, kategori, daftarSk = null) {
  const sumberSk = Array.isArray(daftarSk) ? daftarSk : null;
  if (!sumberSk) return null;
  return sumberSk.find(x => x.sesiKe === sesiKe && x.kategori === kategori) || null;
}

function dapatkanDurasiTotalDetikSesi(sesiKe, daftarSk = null, t = null) {
  if (typeof t?.durasiSesiDetikSaatTimbang === 'number' && Number.isFinite(t.durasiSesiDetikSaatTimbang) && t.durasiSesiDetikSaatTimbang > 0) {
    return Math.round(t.durasiSesiDetikSaatTimbang);
  }
  const sumberSk = Array.isArray(daftarSk) ? daftarSk : null;
  if (sumberSk) {
    const skDur = sumberSk.find(x => x.sesiKe === sesiKe && Number(x.durasiMenit || 0) > 0);
    if (skDur) return Math.round(Number(skDur.durasiMenit) * 60);
  }
  const sesiDef = STRUKTUR_SESI_STANDAR.find(s => s.sesiKe === sesiKe);
  const cfg = dapatkanPengaturanDefault();
  const durDefault = sesiDef ? Number(cfg[sesiDef.kunciDurasi] || sesiDef.durasiDefaultMenit || 120) : 120;
  return Math.max(60, Math.round(durDefault * 60));
}

function dapatkanSisaDetikSaatTimbang(t, sesiKe, daftarSk = null) {
  const durasiTotalDetik = dapatkanDurasiTotalDetikSesi(sesiKe, daftarSk, t);
  if (typeof t?.sisaDetikSesiSaatTimbang === 'number' && Number.isFinite(t.sisaDetikSesiSaatTimbang)) {
    return {
      adaSnapshot: true,
      sisaDetik: t.sisaDetikSesiSaatTimbang,
      durasiTotalDetik,
      statusTimer: String(t.statusTimerSaatTimbang || 'Berjalan')
    };
  }
  const sumberSk = Array.isArray(daftarSk) ? daftarSk : null;
  if (sumberSk) {
    const skSesi = sumberSk.find(x => x.sesiKe === sesiKe && x.waktuMulai && x.waktuSelesaiTarget);
    if (skSesi) {
      const waktuMs = keTimestampMs(t?.waktuTimbang || t?.dibuat);
      const mulaiMs = keTimestampMs(skSesi.waktuMulai);
      const selesaiMs = keTimestampMs(skSesi.waktuSelesaiTarget);
      if (waktuMs >= mulaiMs && selesaiMs > mulaiMs) {
        return {
          adaSnapshot: true,
          sisaDetik: Math.floor((selesaiMs - waktuMs) / 1000),
          durasiTotalDetik: Math.max(60, Math.round((selesaiMs - mulaiMs) / 1000)),
          statusTimer: 'Berjalan'
        };
      }
    }
  }
  return {
    adaSnapshot: false,
    sisaDetik: null,
    durasiTotalDetik,
    statusTimer: String(t?.statusTimerSaatTimbang || 'Belum Mulai')
  };
}

function apakahTangkapanMasukJendelaKategori(t, sesiKe, kategori, daftarSk = null) {
  if (!t || dapatkanJenisTimbang(t) === 'Total Korang') return false;
  if (t.sesiKe !== sesiKe) return false;
  if (t.kategori === KATEGORI_POLOS) return false;
  const sk = dapatkanSkReferensiJendela(sesiKe, kategori, daftarSk);
  const aturan = dapatkanAturanJendelaKategori(sesiKe, kategori, sk);
  if (!aturan) return false;

  const batasDetik = Math.round(aturan.durasiMenit * 60);
  const snap = dapatkanSisaDetikSaatTimbang(t, sesiKe, daftarSk);

  if (snap.adaSnapshot) {
    if (snap.statusTimer === 'Selesai') return false;
    if (aturan.modeJendela === 'awal') {
      const durasiTotal = Math.max(batasDetik, Number(snap.durasiTotalDetik || 0));
      const batasTutupDetik = Math.max(0, durasiTotal - batasDetik);
      if (batasTutupDetik === 0) {
        if (snap.statusTimer === 'Dijeda') return snap.sisaDetik > 0;
        return snap.sisaDetik >= -BATAS_TOLERANSI_PENIMBANGAN_DETIK;
      }
      return snap.sisaDetik > batasTutupDetik;
    }
    if (snap.statusTimer === 'Dijeda') {
      return snap.sisaDetik > 0 && snap.sisaDetik <= batasDetik;
    }
    return snap.sisaDetik >= -BATAS_TOLERANSI_PENIMBANGAN_DETIK && snap.sisaDetik <= batasDetik;
  }
  if (snap.statusTimer === 'Selesai') return false;
  // Fallback untuk data manual/historis yang dicatat sebelum timer sesi dinyalakan
  return t.kategori === kategori;
}

function daftarKategoriSahUntukTangkapan(t, sesiKe, daftarSk = null) {
  const daftarKatSesi = kategoriTersediaUntukSesi(sesiKe);
  return daftarKatSesi.filter(kat => apakahTangkapanMasukJendelaKategori(t, sesiKe, kat, daftarSk));
}

function hitungPeringkatSesiKategori(daftarTangkapan, sesiKe, kategori, daftarSk = null) {
  const terbaikPerPemancing = new Map();
  for (const t of (daftarTangkapan || [])) {
    if (!apakahTangkapanMasukJendelaKategori(t, sesiKe, kategori, daftarSk)) continue;
    const key = t.pemancingId || t.namaPemancingSnapshot;
    const berat = Number(t.beratKg || 0);
    const waktu = keTimestampMs(t.waktuTimbang || t.dibuat);
    const prev = terbaikPerPemancing.get(key);
    if (!prev || berat > prev.beratKg || (berat === prev.beratKg && waktu < prev.waktuMs)) {
      terbaikPerPemancing.set(key, {
        pemancingId: t.pemancingId,
        namaPemancing: t.namaPemancingSnapshot || '-',
        blokLapak: dapatkanBlokLapak(t),
        nomorLapak: t.nomorLapak || '-',
        beratKg: berat,
        waktuTimbang: t.waktuTimbang || t.dibuat,
        waktuMs: waktu,
        sisaDetikSesiSaatTimbang: typeof t.sisaDetikSesiSaatTimbang === 'number' ? t.sisaDetikSesiSaatTimbang : null
      });
    }
  }
  return Array.from(terbaikPerPemancing.values()).sort((a, b) => {
    if (b.beratKg !== a.beratKg) return b.beratKg - a.beratKg;
    return a.waktuMs - b.waktuMs;
  });
}

function bangunLabelMultiGelar(peringkatInduk = 0, daftarKatDimenangkan = []) {
  const daftarGelar = [];
  if (Number(peringkatInduk) >= 1) {
    daftarGelar.push(`Juara Induk ${Number(peringkatInduk)}`);
  }
  const daftarKat = Array.isArray(daftarKatDimenangkan) ? daftarKatDimenangkan : [];
  for (const kat of daftarKat) {
    if (kat) daftarGelar.push(`Juara ${kat}`);
  }
  return {
    daftarGelar,
    statusInduk: daftarGelar.length > 0 ? daftarGelar.join(' + ') : 'Ikan Titipan'
  };
}

function renderBadgeMultiGelarHtml(infoStatus) {
  if (!infoStatus) {
    return '<span class="dnc-badge dnc-badge-netral">Ikan Induk</span>';
  }
  if (infoStatus.isTitipan) {
    return '<span class="dnc-badge dnc-badge-titipan">Ikan Titipan → Korang</span>';
  }

  const petaKelasKat = {
    'Induk C1': 'kat-c1',
    'Induk C2': 'kat-c2',
    'SS': 'kat-ss',
    'Induk Bintang': 'kat-bintang',
    'Induk Ekstra': 'kat-ekstra'
  };

  const badges = [];
  const peringkat = Number(infoStatus.peringkatInduk || infoStatus.peringkat || 0);
  if (peringkat >= 1) {
    const clsInduk = peringkat === 1 ? 'dnc-badge-peringatan' : 'dnc-badge-primer';
    badges.push(`<span class="dnc-badge ${clsInduk}">Juara Induk ${peringkat}</span>`);
  }

  const daftarKat = Array.isArray(infoStatus.juaraKategoriList) ? infoStatus.juaraKategoriList : [];
  for (const kat of daftarKat) {
    if (!kat) continue;
    const clsKat = petaKelasKat[kat] || '';
    const kelasBadge = clsKat ? `dnc-badge-kategori-top ${clsKat}` : 'dnc-badge dnc-badge-info';
    badges.push(`<span class="${kelasBadge}">Juara ${esc(kat)}</span>`);
  }

  if (badges.length === 0) {
    const labelFallback = infoStatus.statusInduk || infoStatus.status || 'Ikan Induk';
    return `<span class="dnc-badge dnc-badge-netral">${esc(labelFallback)}</span>`;
  }
  if (badges.length === 1) {
    return badges[0];
  }
  const badgePenanda = `<span class="dnc-badge dnc-badge-sukses">Multi-Gelar (${badges.length})</span>`;
  return `<div class="dnc-aksi-grup">${badgePenanda}${badges.join('')}</div>`;
}

function hitungNominasiLapak(daftarTangkapan, filterSesi = 'Sesi 1', daftarSk = null) {
  const sesiTarget = filterSesi || 'Sesi 1';
  const sumber = (daftarTangkapan || []).filter(t => t.sesiKe === sesiTarget);

  const daftarInduk = [];
  const daftarKorang = [];
  const statusMap = new Map();

  for (const t of sumber) {
    const jenis = dapatkanJenisTimbang(t);
    const kategoriSah = jenis === 'Ikan Induk'
      ? daftarKategoriSahUntukTangkapan(t, sesiTarget, daftarSk)
      : [];
    const item = {
      id: t.id,
      pemancingId: t.pemancingId || '',
      namaPemancing: t.namaPemancingSnapshot || '-',
      blokLapak: dapatkanBlokLapak(t),
      nomorLapak: t.nomorLapak || '-',
      sesiKe: t.sesiKe || sesiTarget,
      kategori: t.kategori || '-',
      kategoriSah,
      jenisTimbang: jenis,
      beratKg: Number(t.beratKg || 0),
      waktuTimbang: t.waktuTimbang || t.dibuat,
      waktuMs: keTimestampMs(t.waktuTimbang || t.dibuat),
      sisaDetikSesiSaatTimbang: typeof t.sisaDetikSesiSaatTimbang === 'number' ? t.sisaDetikSesiSaatTimbang : null,
      statusTimerSaatTimbang: t.statusTimerSaatTimbang || null
    };
    if (jenis === 'Total Korang') {
      daftarKorang.push(item);
      statusMap.set(item.id, {
        jenis: 'Total Korang',
        status: 'Total Korang',
        peringkat: 0,
        isTitipan: false,
        sesiKe: sesiTarget,
        kategoriSah: []
      });
    } else {
      daftarInduk.push(item);
    }
  }

  // Induk 1-3 murni selama durasi penuh sesi tanpa melihat jendela kategori
  daftarInduk.sort((a, b) => {
    if (b.beratKg !== a.beratKg) return b.beratKg - a.beratKg;
    return a.waktuMs - b.waktuMs;
  });

  // Nominasi Kategori: ikan induk terberat yang ditimbang pada jendela waktu kategori berjalan
  const daftarKategoriNominasi = ['Induk C1', 'Induk C2', 'SS', 'Induk Bintang', 'Induk Ekstra'];
  const juaraKategoriById = new Map();
  for (const kat of daftarKategoriNominasi) {
    const topKat = daftarInduk.find(item => item.kategoriSah.includes(kat)) || null;
    if (topKat) {
      if (!juaraKategoriById.has(topKat.id)) juaraKategoriById.set(topKat.id, []);
      juaraKategoriById.get(topKat.id).push(kat);
    }
  }

  const indukPodium = [];
  const semuaInduk = [];
  const ikanTitipan = [];

  for (const item of daftarInduk) {
    const daftarKatDimenangkan = juaraKategoriById.get(item.id) || [];
    const isJuaraKategori = daftarKatDimenangkan.length > 0;
    if (indukPodium.length < 3) {
      const peringkat = indukPodium.length + 1;
      const infoGelar = bangunLabelMultiGelar(peringkat, daftarKatDimenangkan);
      const entry = {
        ...item,
        peringkatInduk: peringkat,
        statusInduk: infoGelar.statusInduk,
        daftarGelar: infoGelar.daftarGelar,
        isTitipan: false,
        isJuaraKategori,
        juaraKategoriList: daftarKatDimenangkan
      };
      indukPodium.push(entry);
      semuaInduk.push(entry);
      statusMap.set(item.id, {
        jenis: 'Ikan Induk',
        status: infoGelar.statusInduk,
        daftarGelar: infoGelar.daftarGelar,
        peringkat,
        isTitipan: false,
        isJuaraKategori,
        juaraKategoriList: daftarKatDimenangkan,
        sesiKe: sesiTarget,
        kategoriSah: item.kategoriSah
      });
    } else if (isJuaraKategori) {
      const infoGelar = bangunLabelMultiGelar(0, daftarKatDimenangkan);
      const entry = {
        ...item,
        peringkatInduk: 0,
        statusInduk: infoGelar.statusInduk,
        daftarGelar: infoGelar.daftarGelar,
        isTitipan: false,
        isJuaraKategori: true,
        juaraKategoriList: daftarKatDimenangkan
      };
      semuaInduk.push(entry);
      statusMap.set(item.id, {
        jenis: 'Ikan Induk',
        status: infoGelar.statusInduk,
        daftarGelar: infoGelar.daftarGelar,
        peringkat: 0,
        isTitipan: false,
        isJuaraKategori: true,
        juaraKategoriList: daftarKatDimenangkan,
        sesiKe: sesiTarget,
        kategoriSah: item.kategoriSah
      });
    } else {
      const entry = {
        ...item,
        peringkatInduk: 0,
        statusInduk: 'Ikan Titipan',
        daftarGelar: [],
        isTitipan: true,
        isJuaraKategori: false,
        juaraKategoriList: []
      };
      ikanTitipan.push(entry);
      semuaInduk.push(entry);
      statusMap.set(item.id, {
        jenis: 'Ikan Induk',
        status: 'Ikan Titipan',
        daftarGelar: [],
        peringkat: 0,
        isTitipan: true,
        isJuaraKategori: false,
        juaraKategoriList: [],
        sesiKe: sesiTarget,
        kategoriSah: item.kategoriSah
      });
    }
  }

  const nominasiKategori = {};
  for (const kat of daftarKategoriNominasi) {
    nominasiKategori[kat] = semuaInduk.find(item => item.kategoriSah.includes(kat)) || null;
  }

  const ringkasTitipan = {
    jumlahEkor: ikanTitipan.length,
    totalBerat: Number(ikanTitipan.reduce((acc, x) => acc + x.beratKg, 0).toFixed(3))
  };

  const agregasiTotalBlok = targetBlok => {
    const peta = new Map();
    const masukkan = (item, dariTitipan) => {
      if (item.blokLapak !== targetBlok) return;
      const key = item.pemancingId || item.namaPemancing || item.id;
      if (!peta.has(key)) {
        peta.set(key, {
          pemancingId: item.pemancingId,
          namaPemancing: item.namaPemancing,
          blokLapak: targetBlok,
          lapakSet: new Set(),
          jumlahKorang: 0,
          beratKorang: 0,
          jumlahTitipan: 0,
          beratTitipan: 0,
          jumlahIkan: 0,
          totalBerat: 0,
          waktuCapaiMs: item.waktuMs
        });
      }
      const row = peta.get(key);
      if (item.nomorLapak && item.nomorLapak !== '-') row.lapakSet.add(String(item.nomorLapak).trim());
      if (dariTitipan) {
        row.jumlahTitipan += 1;
        row.beratTitipan = Number((row.beratTitipan + item.beratKg).toFixed(3));
      } else {
        row.jumlahKorang += 1;
        row.beratKorang = Number((row.beratKorang + item.beratKg).toFixed(3));
      }
      row.jumlahIkan = row.jumlahKorang + row.jumlahTitipan;
      row.totalBerat = Number((row.beratKorang + row.beratTitipan).toFixed(3));
      if (item.waktuMs > row.waktuCapaiMs) row.waktuCapaiMs = item.waktuMs;
    };

    for (const k of daftarKorang) masukkan(k, false);
    for (const t of ikanTitipan) masukkan(t, true);

    return Array.from(peta.values())
      .map(r => ({
        ...r,
        nomorLapak: r.lapakSet.size > 0 ? Array.from(r.lapakSet).join(', ') : '-'
      }))
      .sort((a, b) => {
        if (b.totalBerat !== a.totalBerat) return b.totalBerat - a.totalBerat;
        return a.waktuCapaiMs - b.waktuCapaiMs;
      });
  };

  const totalA = agregasiTotalBlok('Lapak A');
  const totalB = agregasiTotalBlok('Lapak B');
  const juaraTotalA = totalA[0] || null;
  const juaraTotalB = totalB[0] || null;

  let pemenangC = null;
  if (juaraTotalA && juaraTotalB) {
    if (juaraTotalA.totalBerat > juaraTotalB.totalBerat) pemenangC = juaraTotalA;
    else if (juaraTotalB.totalBerat > juaraTotalA.totalBerat) pemenangC = juaraTotalB;
    else pemenangC = juaraTotalA.waktuCapaiMs <= juaraTotalB.waktuCapaiMs ? juaraTotalA : juaraTotalB;
  } else {
    pemenangC = juaraTotalA || juaraTotalB || null;
  }

  return {
    indukPodium,
    semuaInduk,
    ikanTitipan,
    nominasiKategori,
    ringkasTitipan,
    statusMap,
    totalA,
    totalB,
    juaraTotalA,
    juaraTotalB,
    pemenangC
  };
}

// ===== BLOK: DNC_UI_HELPER =====
let _konfigModalAktif = null;

function tutupModalFormDnc() {
  $('dnc-modal-form').classList.add('dnc-disembunyikan');
  $('dnc-modal-dialog')?.classList.remove('dnc-modal-sesi-lebar');
  $('dnc-btn-simpan-modal')?.classList.remove('dnc-disembunyikan');
  $('dnc-modal-fields').innerHTML = '';
  _konfigModalAktif = null;
}

/**
 * bukaModalFormDnc({ judul, teksSimpan, lebar, sembunyikanSimpan, fields: [...], onSubmit: async (nilai) => {} })
 * Tipe field: text, email, number, date, select, textarea, checkbox, checkboxes
 */
function bukaModalFormDnc(konfig) {
  _konfigModalAktif = konfig;
  $('dnc-modal-judul').textContent = konfig.judul || 'Formulir';
  $('dnc-btn-simpan-modal').textContent = konfig.teksSimpan || 'Simpan';
  $('dnc-btn-simpan-modal')?.classList.toggle('dnc-disembunyikan', Boolean(konfig.sembunyikanSimpan));
  $('dnc-modal-dialog')?.classList.toggle('dnc-modal-sesi-lebar', Boolean(konfig.lebar));
  const wadah = $('dnc-modal-fields');
  wadah.innerHTML = (konfig.fields || []).map(f => {
    const idEl = `dnc-mf-${f.name}`;
    const wajibTanda = f.required ? ' <span class="dnc-wajib">*</span>' : '';
    const attrReq = f.required ? 'required' : '';
    const attrDis = f.disabled ? 'disabled' : '';
    const attrRead = f.readOnly ? 'readonly' : '';
    const help = f.help ? `<span class="dnc-bantuan-field">${esc(f.help)}</span>` : '';
    const val = f.value === undefined || f.value === null ? '' : f.value;

    if (f.type === 'select') {
      const opts = (f.options || []).map(o => {
        const oVal = typeof o === 'object' ? o.value : o;
        const oLbl = typeof o === 'object' ? o.label : o;
        const sel = String(oVal) === String(val) ? 'selected' : '';
        return `<option value="${esc(oVal)}" ${sel}>${esc(oLbl)}</option>`;
      }).join('');
      return `
        <div class="dnc-grup-field">
          <label for="${esc(idEl)}" class="dnc-label">${esc(f.label)}${wajibTanda}</label>
          <select id="${esc(idEl)}" name="${esc(f.name)}" class="dnc-select" ${attrReq} ${attrDis}>${opts}</select>
          ${help}
        </div>`;
    }

    if (f.type === 'textarea') {
      return `
        <div class="dnc-grup-field">
          <label for="${esc(idEl)}" class="dnc-label">${esc(f.label)}${wajibTanda}</label>
          <textarea id="${esc(idEl)}" name="${esc(f.name)}" class="dnc-textarea" placeholder="${esc(f.placeholder || '')}" ${attrReq} ${attrDis}>${esc(val)}</textarea>
          ${help}
        </div>`;
    }

    if (f.type === 'checkbox') {
      const chk = val ? 'checked' : '';
      return `
        <div class="dnc-grup-field">
          <label style="display:flex;align-items:center;gap:9px;cursor:pointer;">
            <input type="checkbox" id="${esc(idEl)}" name="${esc(f.name)}" ${chk} ${attrDis} style="width:18px;height:18px;">
            <span class="dnc-label" style="margin:0;">${esc(f.label)}</span>
          </label>
          ${help}
        </div>`;
    }

    if (f.type === 'checkboxes') {
      const terpilih = Array.isArray(val) ? val : String(val || '').split(',').map(s => s.trim()).filter(Boolean);
      const list = (f.options || []).map(o => {
        const oVal = typeof o === 'object' ? o.value : o;
        const oLbl = typeof o === 'object' ? o.label : o;
        const chk = terpilih.includes(oVal) ? 'checked' : '';
        return `
          <label style="display:inline-flex;align-items:center;gap:6px;margin-right:12px;margin-top:4px;cursor:pointer;">
            <input type="checkbox" name="${esc(f.name)}" value="${esc(oVal)}" ${chk} style="width:17px;height:17px;">
            <span>${esc(oLbl)}</span>
          </label>`;
      }).join('');
      return `
        <div class="dnc-grup-field">
          <span class="dnc-label">${esc(f.label)}${wajibTanda}</span>
          <div>${list}</div>
          ${help}
        </div>`;
    }

    const attrStep = f.step !== undefined ? `step="${esc(f.step)}"` : '';
    const attrMin = f.min !== undefined ? `min="${esc(f.min)}"` : '';
    const clsNum = f.type === 'number' ? ' dnc-tabular' : '';
    return `
      <div class="dnc-grup-field">
        <label for="${esc(idEl)}" class="dnc-label">${esc(f.label)}${wajibTanda}</label>
        <input type="${esc(f.type || 'text')}" id="${esc(idEl)}" name="${esc(f.name)}" class="dnc-input${clsNum}" value="${esc(val)}" placeholder="${esc(f.placeholder || '')}" ${attrStep} ${attrMin} ${attrReq} ${attrDis} ${attrRead}>
        ${help}
      </div>`;
  }).join('');

  if (typeof konfig.onRender === 'function') {
    konfig.onRender(wadah);
  }
  $('dnc-modal-form').classList.remove('dnc-disembunyikan');
}

function bacaNilaiModalForm() {
  const hasil = {};
  if (!_konfigModalAktif) return hasil;
  const form = $('dnc-form-dinamis');
  for (const f of _konfigModalAktif.fields || []) {
    if (f.type === 'checkbox') {
      const el = form.querySelector(`[name="${f.name}"]`);
      hasil[f.name] = Boolean(el?.checked);
    } else if (f.type === 'checkboxes') {
      const els = Array.from(form.querySelectorAll(`[name="${f.name}"]:checked`));
      hasil[f.name] = els.map(e => e.value);
    } else if (f.type === 'number') {
      const el = form.querySelector(`[name="${f.name}"]`);
      const v = el?.value;
      hasil[f.name] = v === '' || v === undefined ? 0 : Number(v);
    } else {
      const el = form.querySelector(`[name="${f.name}"]`);
      hasil[f.name] = String(el?.value || '').trim();
    }
  }
  return hasil;
}

/**
 * renderTabelDnc(tbodyId, kolomLabels, rows, renderCellsFn, teksKosong)
 * Otomatis menyisipkan data-label pada setiap <td> untuk tampilan kartu responsif di HP
 */
function renderTabelDnc(tbodyId, kolomLabels, rows, renderCellsFn, teksKosong = 'Belum ada data', opsi = null) {
  const tbody = $(tbodyId);
  if (!tbody) return;
  const sembunyikanPilih = Boolean(opsi && opsi.sembunyikanPilih);
  const colspanKosong = sembunyikanPilih ? Math.max(1, kolomLabels.length - 1) : kolomLabels.length;
  if (!rows || rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="${colspanKosong}" class="dnc-tabel-kosong">${esc(teksKosong)}</td></tr>`;
    return;
  }
  tbody.innerHTML = rows.map((row, idx) => {
    const cells = renderCellsFn(row, idx);
    const terpilih = Boolean(opsi && typeof opsi.isRowSelected === 'function' && opsi.isRowSelected(row, idx));
    const trCls = terpilih ? ' class="dnc-baris-terpilih"' : '';
    const tds = cells.map((cellHtml, cIdx) => {
      const labelKolom = kolomLabels[cIdx];
      let cls = '';
      if (labelKolom === 'Aksi') {
        cls = ' class="dnc-sel-aksi"';
      } else if (labelKolom === 'Pilih') {
        cls = sembunyikanPilih ? ' class="dnc-kol-pilih dnc-disembunyikan"' : ' class="dnc-kol-pilih"';
      }
      return `<td data-label="${esc(labelKolom)}"${cls}>${cellHtml}</td>`;
    }).join('');
    return `<tr${trCls}>${tds}</tr>`;
  }).join('');
}

// ===== BLOK: DNC_DATA_LAYER =====
let _fb = null; // Hanya terisi saat IS_PREVIEW === false
let _memoriPreview = null; // Hanya dibuat saat IS_PREVIEW === true

if (IS_PREVIEW) {
  const thn = tahunSekarang();
  const bln = bulanSekarangPrefix();
  const tglHariIni = hariIniIso();
  const tglMingguLalu = `${bln}-05`;
  const tglBesok = `${bln}-${String(Math.min(28, new Date().getDate() + 2)).padStart(2, '0')}`;

  _memoriPreview = {
    pengaturan_sistem: [
      {
        id: 'default_config',
        dibuat: new Date().toISOString(),
        namaPemancingan: 'Kolam Pemancingan Nusantara',
        defaultDurasiSesi1Menit: 180,
        defaultDurasiSesi2Menit: 120,
        defaultDurasiSesi3Menit: 120,
        defaultDurasiSesi4Menit: 240,
        defaultDurasiSesi5Menit: 180,
        defaultPoinInduk1: 5,
        defaultPoinInduk2: 4,
        defaultPoinInduk3: 3
      },
      {
        id: 'hadiah_tahunan',
        dibuat: new Date().toISOString(),
        jumlahEvent: 312,
        biayaEvent: 20000,
        totalLapak: 60,
        persenPanitia: 10,
        autoBalance: true,
        pembulatan: 0,
        kategori: [
          { id: 'hd-1', nama: 'Juara 1 poin terbanyak', persen: 29.677113010446345, nominal: 100000000, isPoin: true, isTakTerduga: false },
          { id: 'hd-2', nama: 'Juara 2 poin terbanyak', persen: 22.257834757834758, nominal: 75000000, isPoin: true, isTakTerduga: false },
          { id: 'hd-3', nama: 'Juara 3 poin terbanyak', persen: 14.838556505223172, nominal: 50000000, isPoin: true, isTakTerduga: false },
          { id: 'hd-4', nama: 'Juara 4 poin terbanyak', persen: 8.903133903133902, nominal: 30000000, isPoin: true, isTakTerduga: false },
          { id: 'hd-5', nama: 'Juara 5 poin terbanyak', persen: 4.451566951566951, nominal: 15000000, isPoin: true, isTakTerduga: false },
          { id: 'hd-6', nama: 'Juara 6 poin terbanyak', persen: 3.561253561253561, nominal: 12000000, isPoin: true, isTakTerduga: false },
          { id: 'hd-7', nama: 'Juara 7 poin terbanyak', persen: 2.967711301044634, nominal: 10000000, isPoin: true, isTakTerduga: false },
          { id: 'hd-8', nama: 'Juara 8 poin terbanyak', persen: 2.2257834757834756, nominal: 7500000, isPoin: true, isTakTerduga: false },
          { id: 'hd-9', nama: 'Juara 9 poin terbanyak', persen: 1.483855650522317, nominal: 5000000, isPoin: true, isTakTerduga: false },
          { id: 'hd-10', nama: 'Juara 10 poin terbanyak', persen: 1.483855650522317, nominal: 5000000, isPoin: true, isTakTerduga: false },
          { id: 'hd-11', nama: 'Juara Induk terberat (1 ikan)', persen: 2.5225546058879393, nominal: 8500000, isPoin: false, isTakTerduga: false },
          { id: 'hd-12', nama: 'Juara total ikan terberat Siang', persen: 2.5225546058879393, nominal: 8500000, isPoin: false, isTakTerduga: false },
          { id: 'hd-13', nama: 'Juara total ikan terberat Malam', persen: 2.077397910731244, nominal: 7000000, isPoin: false, isTakTerduga: false },
          { id: 'hd-14', nama: 'Biaya tak terduga', persen: 1.0268281101614605, nominal: 3460000, isPoin: false, isTakTerduga: true }
        ]
      }
    ],
    series_event: [
      {
        id: 'srs-1',
        dibuat: new Date().toISOString(),
        namaSeries: `Series Event ${thn} Putaran 1`,
        tanggalMulai: `${thn}-01-01`,
        tanggalSelesai: `${thn}-12-31`,
        poinInduk1: 5,
        poinInduk2: 4,
        poinInduk3: 3,
        poinTotalBerat: 2,
        statusSeries: 'Aktif',
        catatan: 'Akumulasi poin podium Induk 1 (5 poin), Induk 2 (4 poin), Induk 3 (3 poin), dan Total Berat Terbanyak (2 poin).'
      }
    ],
    pengguna: [
      {
        id: 'preview-uid-admin',
        dibuat: new Date().toISOString(),
        email: PREVIEW_ADMIN_EMAIL,
        namaLengkap: 'Admin Kolam',
        role: 'Admin',
        statusAktif: true
      }
    ],
    pemancing: [
      {
        id: 'pmc-1',
        dibuat: new Date().toISOString(),
        kodePemancing: 'PMC-001',
        namaPemancing: 'Pak Hendra Wijaya',
        nomorHp: '081234567890',
        komunitas: 'Tim Senar Biru',
        catatan: 'Peserta rutin'
      },
      {
        id: 'pmc-2',
        dibuat: new Date().toISOString(),
        kodePemancing: 'PMC-002',
        namaPemancing: 'Budi Santoso',
        nomorHp: '085612349876',
        komunitas: 'Strike Mania Jogja',
        catatan: ''
      }
    ],
    jadwal_lomba: [
      {
        id: 'lmb-1',
        dibuat: new Date().toISOString(),
        kodeLomba: `LMB-${thn}-001`,
        namaLomba: 'Galatama Mas Akhir Pekan',
        tanggalLomba: tglBesok,
        tahunPeriode: thn,
        jenisLomba: 'Event Khusus',
        seriesId: 'srs-1',
        biayaDaftarDefault: 150000,
        poinInduk1: 5,
        poinInduk2: 4,
        poinInduk3: 3,
        poinTotalBerat: 2,
        statusLomba: 'Berlangsung'
      },
      {
        id: 'lmb-2',
        dibuat: new Date(Date.now() - 86400000 * 10).toISOString(),
        kodeLomba: `LMB-${thn}-002`,
        namaLomba: 'Lomba Reguler Malam Kamis',
        tanggalLomba: tglMingguLalu,
        tahunPeriode: thn,
        jenisLomba: 'Reguler',
        seriesId: '',
        biayaDaftarDefault: 100000,
        poinInduk1: 0,
        poinInduk2: 0,
        poinInduk3: 0,
        poinTotalBerat: 0,
        statusLomba: 'Selesai'
      }
    ],
    konfigurasi_sesi_kategori: [
      { id: 'sk-1', dibuat: new Date().toISOString(), lombaId: 'lmb-1', sesiKe: 'Sesi 1', kategori: 'SS', durasiMenit: 180, aturanMulaiAkhirMenit: 120, waktuMulai: null, waktuSelesaiTarget: null, sisaDetikJeda: null, statusKategori: 'Belum Mulai' },
      { id: 'sk-2', dibuat: new Date().toISOString(), lombaId: 'lmb-1', sesiKe: 'Sesi 1', kategori: 'Induk Bintang', durasiMenit: 180, aturanMulaiAkhirMenit: 90, waktuMulai: null, waktuSelesaiTarget: null, sisaDetikJeda: null, statusKategori: 'Belum Mulai' },
      { id: 'sk-3', dibuat: new Date().toISOString(), lombaId: 'lmb-1', sesiKe: 'Sesi 1', kategori: 'Induk Ekstra', durasiMenit: 180, aturanMulaiAkhirMenit: 60, waktuMulai: null, waktuSelesaiTarget: null, sisaDetikJeda: null, statusKategori: 'Belum Mulai' },
      { id: 'sk-4', dibuat: new Date().toISOString(), lombaId: 'lmb-1', sesiKe: 'Sesi 2', kategori: 'SS', durasiMenit: 120, aturanMulaiAkhirMenit: 60, waktuMulai: null, waktuSelesaiTarget: null, sisaDetikJeda: null, statusKategori: 'Belum Mulai' },
      { id: 'sk-5', dibuat: new Date().toISOString(), lombaId: 'lmb-1', sesiKe: 'Sesi 3', kategori: 'SS', durasiMenit: 120, aturanMulaiAkhirMenit: 60, waktuMulai: null, waktuSelesaiTarget: null, sisaDetikJeda: null, statusKategori: 'Belum Mulai' },
      { id: 'sk-6', dibuat: new Date().toISOString(), lombaId: 'lmb-1', sesiKe: 'Sesi 3', kategori: 'Induk Bintang', durasiMenit: 120, aturanMulaiAkhirMenit: 90, waktuMulai: null, waktuSelesaiTarget: null, sisaDetikJeda: null, statusKategori: 'Belum Mulai' },
      { id: 'sk-7', dibuat: new Date().toISOString(), lombaId: 'lmb-2', sesiKe: 'Sesi 1', kategori: 'SS', durasiMenit: 180, waktuMulai: null, waktuSelesaiTarget: null, statusKategori: 'Selesai' },
      { id: 'sk-8', dibuat: new Date().toISOString(), lombaId: 'lmb-2', sesiKe: 'Sesi 1', kategori: 'Induk Bintang', durasiMenit: 180, waktuMulai: null, waktuSelesaiTarget: null, statusKategori: 'Selesai' },
      { id: 'sk-9', dibuat: new Date().toISOString(), lombaId: 'lmb-2', sesiKe: 'Sesi 1', kategori: 'Induk Ekstra', durasiMenit: 180, waktuMulai: null, waktuSelesaiTarget: null, statusKategori: 'Selesai' },
      { id: 'sk-10', dibuat: new Date().toISOString(), lombaId: 'lmb-2', sesiKe: 'Sesi 2', kategori: 'SS', durasiMenit: 120, waktuMulai: null, waktuSelesaiTarget: null, statusKategori: 'Selesai' },
      { id: 'sk-11', dibuat: new Date().toISOString(), lombaId: 'lmb-2', sesiKe: 'Sesi 3', kategori: 'SS', durasiMenit: 120, waktuMulai: null, waktuSelesaiTarget: null, statusKategori: 'Selesai' },
      { id: 'sk-12', dibuat: new Date().toISOString(), lombaId: 'lmb-2', sesiKe: 'Sesi 3', kategori: 'Induk Bintang', durasiMenit: 120, waktuMulai: null, waktuSelesaiTarget: null, statusKategori: 'Selesai' }
    ],
    pendaftaran_lomba: [
      {
        id: 'reg-1',
        dibuat: new Date().toISOString(),
        lombaId: 'lmb-1',
        namaLombaSnapshot: 'Galatama Mas Akhir Pekan',
        pemancingId: 'pmc-1',
        namaPemancingSnapshot: 'Pak Hendra Wijaya',
        nomorLapak: '08',
        sesiDiikuti: 'Sesi 1, Sesi 2, Sesi 3',
        nominalBiaya: 150000,
        statusBayar: 'Lunas',
        metodeBayar: 'Tunai',
        tanggalBayar: tglHariIni
      },
      {
        id: 'reg-2',
        dibuat: new Date().toISOString(),
        lombaId: 'lmb-1',
        namaLombaSnapshot: 'Galatama Mas Akhir Pekan',
        pemancingId: 'pmc-2',
        namaPemancingSnapshot: 'Budi Santoso',
        nomorLapak: '12',
        sesiDiikuti: 'Sesi 1, Sesi 2',
        nominalBiaya: 150000,
        statusBayar: 'Lunas',
        metodeBayar: 'QRIS',
        tanggalBayar: tglHariIni
      }
    ],
    catatan_tangkapan: [
      {
        id: 'tgk-1',
        dibuat: new Date().toISOString(),
        lombaId: 'lmb-1',
        sesiKategoriId: 'sk-1',
        sesiKe: 'Sesi 1',
        kategori: 'SS',
        pemancingId: 'pmc-1',
        namaPemancingSnapshot: 'Pak Hendra Wijaya',
        jenisTimbang: 'Ikan Induk',
        blokLapak: 'Lapak A',
        nomorLapak: '08',
        beratKg: 2.45,
        waktuTimbang: new Date().toISOString(),
        poinEventDidapat: 5,
        tahunPeriode: thn,
        catatan: 'Induk sehat'
      },
      {
        id: 'tgk-2',
        dibuat: new Date(Date.now() - 86400000 * 10).toISOString(),
        lombaId: 'lmb-2',
        sesiKategoriId: 'sk-7',
        sesiKe: 'Sesi 1',
        kategori: 'SS',
        pemancingId: 'pmc-2',
        namaPemancingSnapshot: 'Budi Santoso',
        jenisTimbang: 'Ikan Induk',
        blokLapak: 'Lapak B',
        nomorLapak: '33',
        beratKg: 1.92,
        waktuTimbang: new Date(Date.now() - 86400000 * 10).toISOString(),
        poinEventDidapat: 0,
        tahunPeriode: thn,
        catatan: ''
      }
    ],
    produk_kantin: [
      { id: 'prd-1', dibuat: new Date().toISOString(), kodeProduk: 'KNT-001', namaProduk: 'Kopi Hitam Panas', kategoriProduk: 'Minuman', hargaJual: 6000, keuntunganPerItem: 2500, stok: 45, statusAktif: true },
      { id: 'prd-2', dibuat: new Date().toISOString(), kodeProduk: 'KNT-002', namaProduk: 'Umpan Pelet Wangi Spesial', kategoriProduk: 'Umpan & Aksesoris', hargaJual: 20000, keuntunganPerItem: 6000, stok: 24, statusAktif: true }
    ],
    transaksi_keuangan: [
      {
        id: 'trx-1',
        dibuat: new Date().toISOString(),
        nomorTransaksi: `TRX-${tglHariIni.replace(/-/g, '')}-001`,
        tanggalTransaksi: tglHariIni,
        jenisArus: 'Pemasukan',
        sumberKas: 'Biaya Lomba',
        referensiId: 'reg-1',
        pemancingId: 'pmc-1',
        detailItem: 'Pendaftaran Galatama Mas Akhir Pekan - Pak Hendra Wijaya (Lapak 08)',
        totalNominal: 150000,
        metodeBayar: 'Tunai',
        catatan: 'Sesi 1, Sesi 2, Sesi 3'
      },
      {
        id: 'trx-2',
        dibuat: new Date().toISOString(),
        nomorTransaksi: `TRX-${tglHariIni.replace(/-/g, '')}-002`,
        tanggalTransaksi: tglHariIni,
        jenisArus: 'Pemasukan',
        sumberKas: 'Penjualan Kantin',
        referensiId: '',
        pemancingId: 'pmc-2',
        namaPembeliSnapshot: 'Pak Budi Santoso',
        itemsKantin: [
          { produkId: 'prd-2', namaProduk: 'Umpan Pelet Wangi Spesial', qty: 2, hargaJual: 20000, keuntunganPerItem: 6000, subtotalKeuntungan: 12000 },
          { produkId: 'prd-1', namaProduk: 'Kopi Hitam Panas', qty: 1, hargaJual: 6000, keuntunganPerItem: 2500, subtotalKeuntungan: 2500 }
        ],
        detailItem: 'Umpan Pelet Wangi Spesial x2, Kopi Hitam Panas x1',
        totalNominal: 46000,
        totalKeuntungan: 14500,
        statusBayar: 'Lunas',
        metodeBayar: 'Tunai',
        tanggalPelunasan: tglHariIni,
        dilunasiOleh: 'Admin Keuangan',
        catatan: 'Lapak 12'
      },
      {
        id: 'trx-3',
        dibuat: new Date().toISOString(),
        nomorTransaksi: `TRX-${tglHariIni.replace(/-/g, '')}-003`,
        tanggalTransaksi: tglHariIni,
        jenisArus: 'Pemasukan',
        sumberKas: 'Penjualan Kantin',
        referensiId: '',
        pemancingId: 'pmc-1',
        namaPembeliSnapshot: 'Pak Hendra Wijaya',
        detailItem: 'Kopi Hitam Panas x2, Gorengan Hangat x3',
        totalNominal: 28000,
        statusBayar: 'Belum Bayar',
        metodeBayar: '-',
        tanggalPelunasan: '',
        dilunasiOleh: '',
        dicatatOleh: 'Petugas Kantin',
        catatan: 'Lapak 08'
      }
    ]
  };
}

async function initFirebaseJikaProduksi() {
  if (IS_PREVIEW) return null;
  if (_fb) return _fb;

  const [{ initializeApp, deleteApp }, authMod, fsMod] = await Promise.all([
    import(`${FIREBASE_SDK_BASE}/firebase-app.js`),
    import(`${FIREBASE_SDK_BASE}/firebase-auth.js`),
    import(`${FIREBASE_SDK_BASE}/firebase-firestore.js`)
  ]);

  const app = initializeApp(firebaseConfig);
  const auth = authMod.getAuth(app);
  const db = fsMod.getFirestore(app);
  _fb = { app, auth, db, initializeApp, deleteApp, authMod, fsMod };
  return _fb;
}

async function buatAkunFirebaseAuthBaru(email, password) {
  if (IS_PREVIEW) {
    return buatIdAcak('preview-uid');
  }
  const { initializeApp, deleteApp, authMod } = await initFirebaseJikaProduksi();
  const namaAppSementara = `dnc-admin-creator-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const appSementara = initializeApp(firebaseConfig, namaAppSementara);
  const authSementara = authMod.getAuth(appSementara);
  try {
    const kredensial = await authMod.createUserWithEmailAndPassword(authSementara, email, password);
    return kredensial.user.uid;
  } catch (err) {
    throw new Error(terjemahkanErrorFirebase(err));
  } finally {
    try { await authMod.signOut(authSementara); } catch (_) { /* abaikan */ }
    try { await deleteApp(appSementara); } catch (_) { /* abaikan */ }
  }
}

async function kirimResetPasswordPengguna(email) {
  if (!email) throw new Error('Alamat email pengguna tidak ditemukan.');
  if (IS_PREVIEW) {
    tampilkanToast(`Mode Preview: email reset password disimulasikan terkirim ke ${email}.`, 'info');
    return;
  }
  try {
    const { auth, authMod } = await initFirebaseJikaProduksi();
    await authMod.sendPasswordResetEmail(auth, email);
    tampilkanToast(`Tautan reset password telah dikirim ke ${email}.`);
  } catch (err) {
    throw new Error(terjemahkanErrorFirebase(err));
  }
}

function buatIdAcak(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

async function dbList(namaKoleksi, opsi = {}) {
  const maxLimit = opsi.limit || 300;
  if (IS_PREVIEW) {
    let rows = (_memoriPreview[namaKoleksi] || []).map(x => normalisasiDokumenSesiLama(namaKoleksi, { ...x }));
    if (opsi.whereEq) {
      for (const [k, v] of Object.entries(opsi.whereEq)) {
        rows = rows.filter(r => r[k] === v);
      }
    }
    rows.sort((a, b) => keTimestampMs(b.dibuat) - keTimestampMs(a.dibuat));
    return rows.slice(0, maxLimit);
  }

  const { db, fsMod } = await initFirebaseJikaProduksi();
  const colRef = fsMod.collection(db, namaKoleksi);
  const constraints = [];
  if (opsi.whereEq) {
    for (const [k, v] of Object.entries(opsi.whereEq)) {
      constraints.push(fsMod.where(k, '==', v));
    }
  } else {
    constraints.push(fsMod.orderBy('dibuat', 'desc'));
  }
  constraints.push(fsMod.limit(maxLimit));
  const snap = await fsMod.getDocs(fsMod.query(colRef, ...constraints));
  const rows = snap.docs.map(d => normalisasiDokumenSesiLama(namaKoleksi, { ...d.data(), id: d.id }));
  if (opsi.whereEq) {
    rows.sort((a, b) => keTimestampMs(b.dibuat) - keTimestampMs(a.dibuat));
  }
  return rows;
}

async function dbGetById(namaKoleksi, id) {
  if (!id) return null;
  if (IS_PREVIEW) {
    const found = (_memoriPreview[namaKoleksi] || []).find(x => x.id === id);
    return found ? normalisasiDokumenSesiLama(namaKoleksi, { ...found }) : null;
  }
  const { db, fsMod } = await initFirebaseJikaProduksi();
  const snap = await fsMod.getDoc(fsMod.doc(db, namaKoleksi, id));
  return snap.exists() ? normalisasiDokumenSesiLama(namaKoleksi, { ...snap.data(), id: snap.id }) : null;
}

async function dbCreate(namaKoleksi, data, customId = null) {
  const waktuSekarang = new Date().toISOString();
  const payload = { ...data, dibuat: data.dibuat || waktuSekarang };
  if (IS_PREVIEW) {
    const id = customId || buatIdAcak(namaKoleksi.slice(0, 3));
    const docData = { ...payload, id };
    _memoriPreview[namaKoleksi] = _memoriPreview[namaKoleksi] || [];
    const idx = _memoriPreview[namaKoleksi].findIndex(x => x.id === id);
    if (idx >= 0) _memoriPreview[namaKoleksi][idx] = docData;
    else _memoriPreview[namaKoleksi].unshift(docData);
    return { ...docData };
  }
  const { db, fsMod } = await initFirebaseJikaProduksi();
  if (customId) {
    const ref = fsMod.doc(db, namaKoleksi, customId);
    await fsMod.setDoc(ref, { ...payload, id: customId });
    return { ...payload, id: customId };
  }
  const docRef = await fsMod.addDoc(fsMod.collection(db, namaKoleksi), payload);
  return { ...payload, id: docRef.id };
}

async function dbUpdate(namaKoleksi, id, patch) {
  if (IS_PREVIEW) {
    const arr = _memoriPreview[namaKoleksi] || [];
    const idx = arr.findIndex(x => x.id === id);
    if (idx < 0) throw new Error('Data tidak ditemukan.');
    arr[idx] = { ...arr[idx], ...patch, id };
    return { ...arr[idx] };
  }
  const { db, fsMod } = await initFirebaseJikaProduksi();
  const ref = fsMod.doc(db, namaKoleksi, id);
  await fsMod.updateDoc(ref, patch);
  return { id, ...patch };
}

async function dbDelete(namaKoleksi, id) {
  if (IS_PREVIEW) {
    _memoriPreview[namaKoleksi] = (_memoriPreview[namaKoleksi] || []).filter(x => x.id !== id);
    return true;
  }
  const { db, fsMod } = await initFirebaseJikaProduksi();
  await fsMod.deleteDoc(fsMod.doc(db, namaKoleksi, id));
  return true;
}

function cekUnik(daftar, field, nilai, kecualikanId = null, labelField = field) {
  const target = teks(nilai).trim();
  const duplikat = daftar.find(item => item.id !== kecualikanId && teks(item[field]).trim() === target);
  if (duplikat) {
    throw new Error(`${labelField} "${nilai}" sudah digunakan. Silakan gunakan nilai lain.`);
  }
}

const SUMBER_KAS_BIAYA_LOMBA_SET = new Set([
  'Biaya Lomba',
  'Saldo Empang',
  'Hadiah Sesi',
  'Hadiah Tahunan (Event Khusus)'
]);

function apakahSumberKasBiayaLomba(sumberKas) {
  return SUMBER_KAS_BIAYA_LOMBA_SET.has(String(sumberKas || ''));
}

const MATRIKS_DISTRIBUSI_BIAYA_LOMBA = Object.freeze({
  Reguler: Object.freeze({
    'Sesi 1': { total: 70000, empang: 14000, hadiahSesi: 56000, tahunan: 0, labelHadiah: 'Hadiah Sesi 1' },
    'Sesi 2': { total: 60000, empang: 14000, hadiahSesi: 46000, tahunan: 0, labelHadiah: 'Hadiah Sesi 2' },
    'Sesi 3': { total: 60000, empang: 14000, hadiahSesi: 46000, tahunan: 0, labelHadiah: 'Hadiah Sesi 3' },
    'Sesi Mingguan Malam 4 Jam': { total: 150000, empang: 25000, hadiahSesi: 125000, tahunan: 0, labelHadiah: 'Hadiah Sesi Mingguan Malam 4 Jam' },
    'Sesi Mingguan Siang 3 Jam': { total: 120000, empang: 21000, hadiahSesi: 99000, tahunan: 0, labelHadiah: 'Hadiah Sesi Mingguan Siang 3 Jam' }
  }),
  'Event Khusus': Object.freeze({
    'Sesi 1': { total: 90000, empang: 14000, hadiahSesi: 56000, tahunan: 20000, labelHadiah: 'Hadiah Sesi 1 Event Khusus' },
    'Sesi 2': { total: 80000, empang: 14000, hadiahSesi: 46000, tahunan: 20000, labelHadiah: 'Hadiah Sesi 2 Event Khusus' }
  })
});

function dapatkanTarifDistribusiSesi(sesiKe, jenisLomba = 'Reguler') {
  const sesiNorm = normalisasiNamaSesi(sesiKe) || 'Sesi 1';
  if (jenisLomba === 'Event Khusus' && MATRIKS_DISTRIBUSI_BIAYA_LOMBA['Event Khusus'][sesiNorm]) {
    return MATRIKS_DISTRIBUSI_BIAYA_LOMBA['Event Khusus'][sesiNorm];
  }
  return MATRIKS_DISTRIBUSI_BIAYA_LOMBA.Reguler[sesiNorm]
    || { total: 60000, empang: 14000, hadiahSesi: 46000, tahunan: 0, labelHadiah: `Hadiah ${sesiNorm}` };
}

function hitungTarifDefaultLomba(sesiInput, jenisLomba = 'Reguler') {
  const daftar = Array.isArray(sesiInput)
    ? sesiInput.map(normalisasiNamaSesi).filter(Boolean)
    : daftarSesiDariTeks(sesiInput);
  const sesiPakai = daftar.length > 0
    ? daftar
    : (jenisLomba === 'Event Khusus' ? ['Sesi 1', 'Sesi 2'] : ['Sesi 1', 'Sesi 2', 'Sesi 3']);
  return sesiPakai.reduce((acc, s) => acc + dapatkanTarifDistribusiSesi(s, jenisLomba).total, 0);
}

function hitungDistribusiBiayaLomba(reg, jadwalOverride = null, nominalOverride = null) {
  const lomba = jadwalOverride || (stateMemori.jadwal || []).find(j => j.id === reg?.lombaId) || null;
  const jenisLomba = lomba?.jenisLomba || reg?.jenisLombaSnapshot || 'Reguler';
  const tanggalSesi = lomba?.tanggalLomba || reg?.tanggalSesiSnapshot || reg?.tanggalBayar || hariIniIso();
  const sesiDariReg = daftarSesiDariTeks(reg?.sesiDiikuti || '');
  let daftarSesi = sesiDariReg.length > 0
    ? sesiDariReg
    : (lomba?.sesiLomba ? [normalisasiNamaSesi(lomba.sesiLomba)] : ['Sesi 1']);
  if (jenisLomba === 'Event Khusus') {
    const khususValid = daftarSesi.filter(s => s !== 'Sesi 3');
    if (khususValid.length > 0) daftarSesi = khususValid;
  }

  const tarifList = daftarSesi.map(sesiKe => ({ sesiKe, ...dapatkanTarifDistribusiSesi(sesiKe, jenisLomba) }));
  const totalStandar = tarifList.reduce((acc, item) => acc + item.total, 0);
  const nominalTotal = nominalOverride !== null && nominalOverride !== undefined
    ? Math.max(0, Math.round(Number(nominalOverride) || 0))
    : Math.max(0, Math.round(Number(reg?.nominalBiaya || 0)));

  let rincianSesi = [];
  if (nominalTotal === 0) {
    rincianSesi = tarifList.map(t => ({
      sesiKe: t.sesiKe,
      labelHadiah: t.labelHadiah,
      empang: 0,
      hadiahSesi: 0,
      tahunan: 0,
      total: 0
    }));
  } else if (nominalTotal === totalStandar) {
    rincianSesi = tarifList.map(t => ({
      sesiKe: t.sesiKe,
      labelHadiah: t.labelHadiah,
      empang: t.empang,
      hadiahSesi: t.hadiahSesi,
      tahunan: t.tahunan,
      total: t.total
    }));
  } else {
    let sisa = nominalTotal;
    const sumStdTahunan = tarifList.reduce((a, b) => a + b.tahunan, 0);
    const sumStdEmpang = tarifList.reduce((a, b) => a + b.empang, 0);

    const alokasiTahunan = Math.min(sisa, sumStdTahunan);
    sisa -= alokasiTahunan;
    const alokasiEmpang = Math.min(sisa, sumStdEmpang);
    sisa -= alokasiEmpang;
    const alokasiHadiah = Math.max(0, sisa);

    const bagiProporsional = (totalPos, bobotArr) => {
      const sumBobot = bobotArr.reduce((a, b) => a + b, 0);
      if (totalPos <= 0 || bobotArr.length === 0) return bobotArr.map(() => 0);
      if (sumBobot <= 0) {
        const hasil = bobotArr.map(() => Math.floor(totalPos / bobotArr.length));
        hasil[hasil.length - 1] += totalPos - hasil.reduce((a, b) => a + b, 0);
        return hasil;
      }
      const hasil = [];
      let terpakai = 0;
      const idxAkhirPositif = bobotArr.reduce((last, v, i) => (v > 0 ? i : last), bobotArr.length - 1);
      for (let i = 0; i < bobotArr.length; i++) {
        if (bobotArr[i] <= 0) {
          hasil.push(0);
        } else if (i === idxAkhirPositif) {
          hasil.push(Math.max(0, totalPos - terpakai));
        } else {
          const bagian = Math.round((totalPos * bobotArr[i]) / sumBobot);
          hasil.push(bagian);
          terpakai += bagian;
        }
      }
      return hasil;
    };

    const arrTahunan = bagiProporsional(alokasiTahunan, tarifList.map(t => t.tahunan));
    const arrEmpang = bagiProporsional(alokasiEmpang, tarifList.map(t => t.empang));
    const arrHadiah = bagiProporsional(alokasiHadiah, tarifList.map(t => t.hadiahSesi));

    rincianSesi = tarifList.map((t, idx) => ({
      sesiKe: t.sesiKe,
      labelHadiah: t.labelHadiah,
      empang: arrEmpang[idx],
      hadiahSesi: arrHadiah[idx],
      tahunan: arrTahunan[idx],
      total: arrEmpang[idx] + arrHadiah[idx] + arrTahunan[idx]
    }));
  }

  const totalEmpang = rincianSesi.reduce((a, b) => a + b.empang, 0);
  const totalHadiahSesi = rincianSesi.reduce((a, b) => a + b.hadiahSesi, 0);
  const totalTahunan = rincianSesi.reduce((a, b) => a + b.tahunan, 0);

  return {
    lombaId: lomba?.id || reg?.lombaId || '',
    namaLomba: lomba?.namaLomba || reg?.namaLombaSnapshot || '-',
    jenisLomba,
    tanggalSesi,
    nominalTotal,
    totalStandar,
    isStandar: nominalTotal === totalStandar,
    totalEmpang,
    totalHadiahSesi,
    totalTahunan,
    rincianSesi
  };
}

function renderHtmlPreviewDistribusi(dist) {
  if (!dist) return '';
  const barisHadiah = dist.rincianSesi.map(s => `
    <div class="dnc-distribusi-preview-baris">
      <span><span class="dnc-distribusi-badge-hadiah">Hadiah Sesi</span> ${esc(s.labelHadiah)} (${esc(formatTanggal(dist.tanggalSesi))})</span>
      <span class="dnc-distribusi-preview-nominal">${esc(formatRupiah(s.hadiahSesi))}</span>
    </div>`).join('');
  const barisTahunan = dist.totalTahunan > 0
    ? `<div class="dnc-distribusi-preview-baris">
         <span><span class="dnc-distribusi-badge-tahunan">Hadiah Tahunan (M4)</span> Event Khusus (Rp 20.000/sesi lunas)</span>
         <span class="dnc-distribusi-preview-nominal">${esc(formatRupiah(dist.totalTahunan))}</span>
       </div>`
    : '';
  const catatanPenyesuaian = !dist.isStandar && dist.nominalTotal > 0
    ? `Nominal berbeda dari tarif standar (${formatRupiah(dist.totalStandar)}); porsi Hadiah Tahunan & Saldo Empang diprioritaskan lalu sisa masuk Hadiah Sesi.`
    : 'Saat berstatus Lunas, sistem otomatis memecah transaksi ke pos Saldo Empang, Hadiah Sesi per tanggal sesi, dan Hadiah Tahunan (khusus Event Khusus).';

  return `
    <div class="dnc-distribusi-preview-box">
      <div class="dnc-distribusi-preview-judul">
        <span>Rincian Distribusi Otomatis (${esc(dist.jenisLomba)})</span>
        <span class="dnc-tabular">Total: ${esc(formatRupiah(dist.nominalTotal))}</span>
      </div>
      <div class="dnc-distribusi-preview-baris">
        <span><span class="dnc-distribusi-badge-empang">Saldo Empang</span> Pemasukan kas empang</span>
        <span class="dnc-distribusi-preview-nominal">${esc(formatRupiah(dist.totalEmpang))}</span>
      </div>
      ${barisHadiah}
      ${barisTahunan}
      <div class="dnc-distribusi-preview-catatan">${esc(catatanPenyesuaian)}</div>
    </div>`;
}

async function sinkronkanTransaksiBiayaLomba(reg) {
  const semuaTrx = await dbList(COLLECTIONS.TRANSAKSI, { whereEq: { referensiId: reg.id }, limit: 20 });
  if (semuaTrx.length > 0) {
    for (const trx of semuaTrx) {
      await dbDelete(COLLECTIONS.TRANSAKSI, trx.id);
    }
  }

  if (reg.statusBayar === 'Lunas') {
    const dist = hitungDistribusiBiayaLomba(reg);
    const tglKas = reg.tanggalBayar || hariIniIso();
    const tglSesiLabel = formatTanggal(dist.tanggalSesi);
    const daftarSesiLabel = dist.rincianSesi.map(s => s.sesiKe).join(', ');
    const dokumenSplit = [];

    if (dist.totalEmpang > 0) {
      dokumenSplit.push({
        sumberKas: 'Saldo Empang',
        posAlokasi: 'empang',
        sesiKe: daftarSesiLabel,
        detailItem: `Saldo Empang • ${reg.namaLombaSnapshot} - ${reg.namaPemancingSnapshot} (Lapak ${reg.nomorLapak})`,
        totalNominal: dist.totalEmpang,
        catatan: `${daftarSesiLabel} • Tgl Sesi: ${tglSesiLabel}`
      });
    }

    for (const itemSesi of dist.rincianSesi) {
      if (itemSesi.hadiahSesi > 0) {
        dokumenSplit.push({
          sumberKas: 'Hadiah Sesi',
          posAlokasi: 'hadiah_sesi',
          sesiKe: itemSesi.sesiKe,
          detailItem: `${itemSesi.labelHadiah} (${tglSesiLabel}) - ${reg.namaPemancingSnapshot} (Lapak ${reg.nomorLapak})`,
          totalNominal: itemSesi.hadiahSesi,
          catatan: `${reg.namaLombaSnapshot} • ${itemSesi.sesiKe}`
        });
      }
    }

    if (dist.totalTahunan > 0) {
      const sesiKhususLabel = dist.rincianSesi.filter(s => s.tahunan > 0).map(s => s.sesiKe).join(', ');
      dokumenSplit.push({
        sumberKas: 'Hadiah Tahunan (Event Khusus)',
        posAlokasi: 'hadiah_tahunan',
        sesiKe: sesiKhususLabel,
        detailItem: `Dana Hadiah Tahunan Event Khusus • ${reg.namaLombaSnapshot} - ${reg.namaPemancingSnapshot} (Lapak ${reg.nomorLapak})`,
        totalNominal: dist.totalTahunan,
        catatan: `${sesiKhususLabel} • Tgl Sesi: ${tglSesiLabel}`
      });
    }

    if (dokumenSplit.length > 0) {
      const trxExist = await dbList(COLLECTIONS.TRANSAKSI, { limit: 1000 });
      for (const dok of dokumenSplit) {
        const nomor = buatNomorTransaksi(tglKas, trxExist);
        const payloadTrx = {
          nomorTransaksi: nomor,
          tanggalTransaksi: tglKas,
          jenisArus: 'Pemasukan',
          sumberKas: dok.sumberKas,
          posAlokasi: dok.posAlokasi,
          referensiId: reg.id,
          lombaId: dist.lombaId,
          jenisLomba: dist.jenisLomba,
          tanggalSesi: dist.tanggalSesi,
          sesiKe: dok.sesiKe,
          pemancingId: reg.pemancingId,
          detailItem: dok.detailItem,
          totalNominal: dok.totalNominal,
          metodeBayar: reg.metodeBayar || 'Tunai',
          catatan: dok.catatan
        };
        const dibuat = await dbCreate(COLLECTIONS.TRANSAKSI, payloadTrx);
        trxExist.push(dibuat || payloadTrx);
      }
    }
  }
  tandaiSemuaKotor('DNC-M1', 'DNC-M4', 'DNC-M5');
}

function buatNomorTransaksi(tanggalIso, daftarTrx) {
  const ymd = String(tanggalIso || hariIniIso()).replace(/-/g, '');
  const prefix = `TRX-${ymd}-`;
  let maxSeq = 0;
  for (const t of daftarTrx) {
    const no = String(t.nomorTransaksi || '');
    if (no.startsWith(prefix)) {
      const n = parseInt(no.slice(prefix.length), 10);
      if (!Number.isNaN(n) && n > maxSeq) maxSeq = n;
    }
  }
  return `${prefix}${String(maxSeq + 1).padStart(3, '0')}`;
}

// ===== BLOK: DNC_AUTH =====
const ROLE_VALID_LIST = ['Admin', 'Admin Keuangan', 'Panitia', 'Petugas Kantin'];
const AKSES_MENU_PER_ROLE = {
  'Admin': ['DNC-M1', 'DNC-M2', 'DNC-M3', 'DNC-M4', 'DNC-M5', 'DNC-M6'],
  'Admin Keuangan': ['DNC-M1', 'DNC-M5'],
  'Panitia': ['DNC-M2', 'DNC-M3', 'DNC-M4'],
  'Petugas Kantin': ['DNC-M5']
};
const AKSES_TAB_M5_PER_ROLE = {
  'Admin': ['m5-pendaftaran', 'm5-kasir', 'm5-produk', 'm5-arus'],
  'Admin Keuangan': ['m5-pendaftaran', 'm5-kasir', 'm5-produk', 'm5-arus'],
  'Petugas Kantin': ['m5-kasir', 'm5-produk']
};

let penggunaAktif = null;

function terjemahkanErrorFirebase(err) {
  const code = String(err?.code || '').toLowerCase();
  const raw = String(err?.message || '');

  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Email atau password salah. Pastikan akun sudah terdaftar di Firebase Authentication.';
  }
  if (code === 'auth/invalid-email') {
    return 'Format alamat email tidak valid.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'Email tersebut sudah terdaftar di Firebase Authentication. Gunakan email lain atau cek akun yang sudah ada.';
  }
  if (code === 'auth/weak-password') {
    return 'Password terlalu lemah. Gunakan minimal 6 karakter.';
  }
  if (code === 'auth/user-disabled') {
    return 'Akun ini telah dinonaktifkan pada Firebase Authentication.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Terlalu banyak percobaan login gagal. Tunggu beberapa saat lalu coba kembali.';
  }
  if (code === 'auth/unauthorized-domain') {
    return 'Domain website ini belum ditambahkan pada Firebase Authentication > Settings > Authorized domains.';
  }
  if (code === 'auth/operation-not-allowed') {
    return 'Metode login Email/Password belum diaktifkan pada Firebase Authentication > Sign-in method.';
  }
  if (code === 'auth/network-request-failed' || code === 'unavailable') {
    return 'Koneksi ke server Firebase terputus. Periksa jaringan internet Anda lalu coba lagi.';
  }
  if (code === 'permission-denied') {
    return 'Akses ditolak oleh aturan keamanan Firestore (firestore.rules). Pastikan akun aktif dan Rules sudah dipublikasikan.';
  }
  if (code === 'unauthenticated') {
    return 'Sesi login telah berakhir. Silakan masuk kembali.';
  }
  if (code === 'failed-precondition') {
    return 'Indeks atau prasyarat kueri Firestore belum siap. Periksa Console browser untuk detail tautan indeks.';
  }
  if (code === 'not-found') {
    return 'Data yang diminta tidak ditemukan di database.';
  }
  return raw || 'Terjadi kesalahan saat menghubungi Firebase.';
}

function menuDiizinkanUntukRole(role) {
  return AKSES_MENU_PER_ROLE[role] || [];
}

function tabM5DiizinkanUntukRole(role) {
  return AKSES_TAB_M5_PER_ROLE[role] || ['m5-pendaftaran', 'm5-kasir', 'm5-produk', 'm5-arus'];
}

function apakahRoleDiizinkan(profil) {
  return Boolean(profil && ROLE_VALID_LIST.includes(profil.role) && profil.statusAktif === true);
}

function apakahAdminOwner() {
  return Boolean(penggunaAktif && penggunaAktif.role === 'Admin' && penggunaAktif.statusAktif !== false);
}

function wajibAdminOwner(aksi = 'mengubah atau menghapus data') {
  if (apakahAdminOwner()) return true;
  tampilkanToast(`Akses dibatasi: hanya Admin (Pemilik) yang dapat ${aksi}.`, 'error');
  return false;
}

function htmlTagAksesAdmin() {
  return '<span class="dnc-akses-terkunci-tag">Khusus Admin</span>';
}

function apakahBolehCatatKantin(role = penggunaAktif?.role) {
  return role === 'Admin' || role === 'Petugas Kantin';
}

function apakahBolehLunasiKantin(role = penggunaAktif?.role) {
  return role === 'Admin' || role === 'Admin Keuangan';
}

function apakahBolehLunasiPendaftaran(role = penggunaAktif?.role) {
  return role === 'Admin' || role === 'Admin Keuangan';
}

function apakahBolehDataPesertaSesi(role = penggunaAktif?.role) {
  return role === 'Admin' || role === 'Panitia' || role === 'Admin Keuangan';
}

function normalisasiStatusBayarTransaksi(t) {
  if (!t || t.sumberKas !== 'Penjualan Kantin') return 'Lunas';
  return t.statusBayar === 'Belum Bayar' ? 'Belum Bayar' : 'Lunas';
}

function apakahTransaksiSudahLunas(t) {
  return normalisasiStatusBayarTransaksi(t) === 'Lunas';
}

function tanggalEfektifKas(t) {
  if (t?.sumberKas === 'Penjualan Kantin' && normalisasiStatusBayarTransaksi(t) === 'Lunas' && t.tanggalPelunasan) {
    return String(t.tanggalPelunasan);
  }
  return String(t?.tanggalTransaksi || '');
}

function sinkronFormStatusBayarKasir() {
  const role = penggunaAktif?.role || 'Admin';
  const selStatus = $('dnc-kasir-status-bayar');
  const statusDipilih = role === 'Petugas Kantin'
    ? 'Belum Bayar'
    : (selStatus?.value === 'Lunas' ? 'Lunas' : 'Belum Bayar');
  if (selStatus && role === 'Petugas Kantin') selStatus.value = 'Belum Bayar';

  const tampilkanMetode = role === 'Admin' && statusDipilih === 'Lunas';
  $('dnc-grup-kasir-metode')?.classList.toggle('dnc-disembunyikan', !tampilkanMetode);
  const helpMetode = $('dnc-kasir-metode-help');
  if (helpMetode) {
    helpMetode.textContent = statusDipilih === 'Lunas'
      ? 'Pembayaran langsung dicatat lunas dan masuk ke Rekap Arus Kas.'
      : 'Jika status Belum Bayar, metode bayar ditentukan saat pelunasan oleh Admin Keuangan.';
  }
  const lblSimpan = $('dnc-label-simpan-penjualan');
  if (lblSimpan) lblSimpan.textContent = statusDipilih === 'Lunas' ? 'Simpan Penjualan Lunas' : 'Catat ke Tagihan';
}

function terapkanPeranKasirKantin(role = 'Admin') {
  const banner = $('dnc-kasir-banner-peran');
  const judul = $('dnc-kasir-banner-judul');
  const desc = $('dnc-kasir-banner-desc');
  const badge = $('dnc-kasir-banner-badge');
  const formSub = $('dnc-kasir-form-sub');
  const selStatus = $('dnc-kasir-status-bayar');

  if (banner) {
    banner.classList.remove('dnc-disembunyikan', 'is-catat', 'is-bayar');
    if (role === 'Petugas Kantin') {
      banner.classList.add('is-catat');
      if (judul) judul.textContent = 'Mode Pencatatan Pembelian Kantin';
      if (desc) desc.textContent = 'Setiap pembelian yang dicatat otomatis berstatus Belum Bayar dan diakumulasikan ke Tagihan Kantin untuk dilunasi oleh Admin Keuangan.';
      if (badge) { badge.className = 'dnc-badge dnc-badge-peringatan'; badge.textContent = 'Pencatat Kantin'; }
    } else if (role === 'Admin Keuangan') {
      banner.classList.add('is-bayar');
      if (judul) judul.textContent = 'Mode Pelunasan Tagihan Kantin';
      if (desc) desc.textContent = 'Pencatatan pembelian dilakukan oleh Petugas Kantin. Anda berwenang memverifikasi rincian nota dan memproses pelunasan tagihan akumulasi.';
      if (badge) { badge.className = 'dnc-badge dnc-badge-sukses'; badge.textContent = 'Pelunasan Keuangan'; }
    } else {
      if (judul) judul.textContent = 'Mode Penuh Kasir & Pelunasan (Admin)';
      if (desc) desc.textContent = 'Anda dapat mencatat pembelian kantin (Belum Bayar maupun langsung Lunas) sekaligus memproses pelunasan tagihan akumulasi.';
      if (badge) { badge.className = 'dnc-badge dnc-badge-primer'; badge.textContent = 'Akses Penuh Admin'; }
    }
  }

  $('dnc-kartu-form-kasir')?.classList.toggle('dnc-disembunyikan', !apakahBolehCatatKantin(role));
  if (role === 'Petugas Kantin') {
    $('dnc-grup-kasir-status')?.classList.add('dnc-disembunyikan');
    if (selStatus) selStatus.value = 'Belum Bayar';
    if (formSub) formSub.textContent = 'Stok produk berkurang otomatis saat disimpan. Nota masuk ke Tagihan Akumulasi (Belum Bayar) hingga dilunasi Admin Keuangan.';
  } else if (role === 'Admin') {
    $('dnc-grup-kasir-status')?.classList.remove('dnc-disembunyikan');
    if (formSub) formSub.textContent = 'Stok produk berkurang otomatis saat transaksi disimpan. Pilih Belum Bayar untuk akumulasi tagihan atau Lunas untuk bayar langsung.';
  }
  sinkronFormStatusBayarKasir();
}

function terapkanAksesTabM5(role = 'Admin') {
  const tabDiizinkan = tabM5DiizinkanUntukRole(role);
  const tombolTabs = Array.from(document.querySelectorAll('.dnc-tabs[data-tab-group="m5"] .dnc-tab-btn[data-tab-target]'));
  tombolTabs.forEach(btn => {
    const boleh = tabDiizinkan.includes(btn.dataset.tabTarget);
    btn.classList.toggle('dnc-disembunyikan', !boleh);
    if (!boleh) btn.classList.remove('aktif');
  });

  document.querySelectorAll('.dnc-tab-panel[data-tab-group="m5"]').forEach(panel => {
    const target = panel.id.replace(/^panel-/, '');
    if (!tabDiizinkan.includes(target)) {
      panel.classList.remove('aktif');
    }
  });

  const aktifSekarang = tombolTabs.find(btn => btn.classList.contains('aktif') && !btn.classList.contains('dnc-disembunyikan'));
  if (!aktifSekarang && tabDiizinkan.length > 0) {
    const defaultTarget = tabDiizinkan[0];
    const btnDefault = tombolTabs.find(btn => btn.dataset.tabTarget === defaultTarget);
    if (btnDefault) btnDefault.classList.add('aktif');
    $(`panel-${defaultTarget}`)?.classList.add('aktif');
  }

  terapkanPeranKasirKantin(role);
}

function terapkanAksesRoleUI(role = 'Admin') {
  const diizinkan = menuDiizinkanUntukRole(role);
  document.querySelectorAll('#dnc-nav-desktop .dnc-nav-item[data-menu], #dnc-tabbar-hp .dnc-tabbar-btn[data-menu], #dnc-sheet-lainnya .dnc-sheet-item[data-menu]').forEach(el => {
    const boleh = diizinkan.includes(el.dataset.menu);
    el.classList.toggle('dnc-disembunyikan', !boleh);
  });

  const btnLainnya = $('dnc-btn-sheet-lainnya');
  if (btnLainnya) {
    const adaItemSheet = Array.from(document.querySelectorAll('#dnc-sheet-lainnya .dnc-sheet-item'))
      .some(el => !el.classList.contains('dnc-disembunyikan'));
    btnLainnya.classList.toggle('dnc-disembunyikan', !adaItemSheet);
  }

  terapkanAksesTabM5(role);

  // Kunci kontrol ubah/simpan khusus Admin (Pemilik) pada M4 & multi-select M2
  const isAdmin = role === 'Admin';
  ['dnc-btn-ubah-bobot-event', 'dnc-btn-tambah-series', 'dnc-btn-kelola-series', 'dnc-th-aksi-series'].forEach(idEl => {
    $(idEl)?.classList.toggle('dnc-disembunyikan', !isAdmin);
  });
  ['dnc-btn-simpan-hadiah', 'dnc-btn-reset-hadiah', 'dnc-btn-sinkron-event-hadiah', 'dnc-btn-sinkron-lapak-hadiah', 'dnc-btn-terapkan-dana-realita'].forEach(idBtn => {
    $(idBtn)?.classList.toggle('dnc-disembunyikan', !isAdmin);
  });
  ['dnc-hadiah-jumlah-event', 'dnc-hadiah-biaya-event', 'dnc-hadiah-total-lapak', 'dnc-hadiah-persen-panitia', 'dnc-hadiah-pembulatan'].forEach(idInp => {
    const el = $(idInp);
    if (el) el.disabled = !isAdmin;
  });
  ['dnc-th-pilih-jadwal'].forEach(idTh => {
    $(idTh)?.classList.toggle('dnc-disembunyikan', !isAdmin);
  });
  $('dnc-btn-hapus-semua-m3')?.classList.toggle('dnc-disembunyikan', !isAdmin || !stateMemori.lombaAktifM3);
  $('dnc-btn-hapus-juara-kategori')?.classList.toggle('dnc-disembunyikan', !isAdmin || !stateMemori.lombaAktifM3);
  if (!isAdmin) {
    stateMemori.terpilihJadwal.clear();
    stateMemori.terpilihTangkapan.clear();
    $('dnc-bulk-bar-jadwal')?.classList.add('dnc-disembunyikan');
    $('dnc-bulk-bar-tangkapan')?.classList.add('dnc-disembunyikan');
  }
}

function tampilkanLayarLogin(pesanError = '') {
  if (stateMemori.timerIntervalId) {
    clearInterval(stateMemori.timerIntervalId);
    stateMemori.timerIntervalId = null;
  }
  $('dnc-shell-app').classList.add('dnc-disembunyikan');
  $('dnc-halaman-login').classList.remove('dnc-disembunyikan');
  const errEl = $('dnc-login-error');
  if (pesanError) {
    errEl.textContent = pesanError;
    errEl.classList.remove('dnc-disembunyikan');
  } else {
    errEl.textContent = '';
    errEl.classList.add('dnc-disembunyikan');
  }
}

async function masukKeShellAplikasi(profil) {
  penggunaAktif = profil;
  $('dnc-halaman-login').classList.add('dnc-disembunyikan');
  $('dnc-shell-app').classList.remove('dnc-disembunyikan');

  const roleAktif = profil.role || 'Admin';
  const nama = profil.namaLengkap || profil.email || 'Administrator';
  const inisial = nama.charAt(0).toUpperCase();
  $('dnc-sidebar-user-nama').textContent = nama;
  $('dnc-sidebar-user-role').textContent = roleAktif;
  $('dnc-sidebar-avatar').textContent = inisial;
  $('dnc-topbar-user-nama').textContent = nama;

  terapkanAksesRoleUI(roleAktif);

  if (IS_PREVIEW) {
    $('dnc-preview-badge-slot').innerHTML = `
      <div class="dnc-preview-banner" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <span><span class="dnc-preview-chip">Mode Preview</span> Menampilkan simulasi lokal sementara di memori. Ubah <strong>IS_PREVIEW = false</strong> di <code>app.js</code> saat deploy produksi.</span>
      </div>`;
  } else {
    $('dnc-preview-badge-slot').innerHTML = '';
  }

  try {
    const cfg = await dbGetById(COLLECTIONS.PENGATURAN, 'default_config');
    if (cfg) stateMemori.pengaturan = cfg;
  } catch (_) {
    // Jika belum ada dokumen pengaturan_sistem atau dibatasi role, pakai default memori sementara
  }
  terapkanNamaKolamUI();

  if ($('dnc-kasir-tanggal') && !$('dnc-kasir-tanggal').value) $('dnc-kasir-tanggal').value = hariIniIso();

  const daftarMenu = menuDiizinkanUntukRole(roleAktif);
  await bukaMenuDnc(daftarMenu[0] || 'DNC-M1');
}

async function prosesLoginAdmin(email, password) {
  if (!email || !password) {
    throw new Error('Email dan password wajib diisi.');
  }

  if (IS_PREVIEW) {
    if (teks(email) !== teks(PREVIEW_ADMIN_EMAIL) || password !== PREVIEW_ADMIN_PASS) {
      throw new Error(`Pada Mode Preview, gunakan ${PREVIEW_ADMIN_EMAIL} / ${PREVIEW_ADMIN_PASS}.`);
    }
    return {
      id: 'preview-uid-admin',
      email: PREVIEW_ADMIN_EMAIL,
      namaLengkap: 'Admin Kolam',
      role: 'Admin',
      statusAktif: true
    };
  }

  try {
    const { auth, authMod } = await initFirebaseJikaProduksi();
    const kredensial = await authMod.signInWithEmailAndPassword(auth, email, password);
    const uid = kredensial.user.uid;
    const profil = await dbGetById(COLLECTIONS.PENGGUNA, uid);
    if (!apakahRoleDiizinkan(profil)) {
      await authMod.signOut(auth);
      throw new Error('Akun ini belum terdaftar aktif sebagai Admin, Admin Keuangan, Panitia, atau Petugas Kantin pada koleksi pengguna.');
    }
    return profil;
  } catch (err) {
    throw new Error(terjemahkanErrorFirebase(err));
  }
}

async function keluarAplikasi() {
  if (!IS_PREVIEW) {
    try {
      const { auth, authMod } = await initFirebaseJikaProduksi();
      await authMod.signOut(auth);
    } catch (_) {
      // Lanjutkan kembali ke layar login
    }
  }
  penggunaAktif = null;
  terapkanAksesRoleUI('Admin');
  stateMemori.pengaturan = null;
  stateMemori.pemancing = [];
  stateMemori.jadwal = [];
  stateMemori.seriesEvent = [];
  stateMemori.seriesAktifM4 = '';
  stateMemori.sesiKategori = [];
  stateMemori.pendaftaran = [];
  stateMemori.tangkapan = [];
  stateMemori.produk = [];
  stateMemori.transaksi = [];
  stateMemori.pengguna = [];
  stateMemori.keranjangKantin = [];
  stateMemori.terpilihJadwal.clear();
  stateMemori.terpilihTangkapan.clear();
  tandaiSemuaKotor('DNC-M1', 'DNC-M2', 'DNC-M3', 'DNC-M4', 'DNC-M5', 'DNC-M6');
  $('dnc-login-password').value = '';
  tampilkanLayarLogin();
}

// ===== BLOK: DNC_M1_DASHBOARD =====
function dapatkanKeuntunganPerItemProduk(prod) {
  if (!prod) return 0;
  const raw = prod.keuntunganPerItem ?? prod.keuntungan ?? 0;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function hitungLabaTransaksiKantin(t, petaProduk = null) {
  if (!t || t.sumberKas !== 'Penjualan Kantin') return 0;
  const tersimpan = Number(t.totalKeuntungan);
  if (t.totalKeuntungan !== undefined && t.totalKeuntungan !== null && t.totalKeuntungan !== '' && Number.isFinite(tersimpan)) {
    return Math.max(0, tersimpan);
  }
  if (Array.isArray(t.itemsKantin) && t.itemsKantin.length > 0) {
    let totalLaba = 0;
    for (const item of t.itemsKantin) {
      if (!item) continue;
      const qty = Math.max(0, Number(item.qty || 0));
      const subLaba = Number(item.subtotalKeuntungan);
      if (item.subtotalKeuntungan !== undefined && item.subtotalKeuntungan !== null && Number.isFinite(subLaba)) {
        totalLaba += Math.max(0, subLaba);
        continue;
      }
      const labaUnit = Number(item.keuntunganPerItem);
      if (item.keuntunganPerItem !== undefined && item.keuntunganPerItem !== null && Number.isFinite(labaUnit)) {
        totalLaba += qty * Math.max(0, labaUnit);
        continue;
      }
      if (petaProduk && item.produkId && petaProduk.has(item.produkId)) {
        totalLaba += qty * dapatkanKeuntunganPerItemProduk(petaProduk.get(item.produkId));
      }
    }
    return totalLaba;
  }
  return 0;
}

function hitungRentangPresetM1(preset = 'bulan_ini') {
  const hariIni = hariIniIso();
  const [yStr, mStr] = hariIni.split('-');
  const y = Number(yStr);
  const m = Number(mStr);
  const namaBulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  if (preset === 'hari_ini') {
    return { preset: 'hari_ini', mulai: hariIni, selesai: hariIni, label: `Hari Ini (${formatTanggal(hariIni)})` };
  }
  if (preset === 'tahun_ini') {
    return { preset: 'tahun_ini', mulai: `${y}-01-01`, selesai: `${y}-12-31`, label: `Tahun Ini (${y})` };
  }
  if (preset === 'semua') {
    return { preset: 'semua', mulai: '', selesai: '', label: 'Semua Tanggal' };
  }
  const hariAkhir = String(new Date(y, m, 0).getDate()).padStart(2, '0');
  return {
    preset: 'bulan_ini',
    mulai: `${yStr}-${mStr}-01`,
    selesai: `${yStr}-${mStr}-${hariAkhir}`,
    label: `Bulan Ini (${namaBulan[m - 1] || mStr} ${y})`
  };
}

function dapatkanPeriodeAktifM1() {
  const fp = stateMemori.filterPeriodeM1 || { preset: 'bulan_ini', mulai: '', selesai: '' };
  if (fp.preset === 'semua') {
    return { preset: 'semua', mulai: '', selesai: '', label: 'Semua Tanggal' };
  }
  if (fp.preset === 'kustom') {
    const mulai = String(fp.mulai || '').trim();
    const selesai = String(fp.selesai || '').trim();
    let label = 'Semua Tanggal';
    if (mulai && selesai) label = mulai === selesai ? formatTanggal(mulai) : `${formatTanggal(mulai)} s.d. ${formatTanggal(selesai)}`;
    else if (mulai) label = `Mulai ${formatTanggal(mulai)}`;
    else if (selesai) label = `Sampai ${formatTanggal(selesai)}`;
    return { preset: 'kustom', mulai, selesai, label };
  }
  return hitungRentangPresetM1(fp.preset || 'bulan_ini');
}

function sinkronKontrolPeriodeM1(inisialisasi = false) {
  if (!stateMemori.filterPeriodeM1) {
    stateMemori.filterPeriodeM1 = { preset: 'bulan_ini', mulai: '', selesai: '' };
  }
  if (inisialisasi && stateMemori.filterPeriodeM1.preset !== 'kustom' && stateMemori.filterPeriodeM1.preset !== 'semua') {
    const rentang = hitungRentangPresetM1(stateMemori.filterPeriodeM1.preset || 'bulan_ini');
    stateMemori.filterPeriodeM1.mulai = rentang.mulai;
    stateMemori.filterPeriodeM1.selesai = rentang.selesai;
  }
  const aktif = dapatkanPeriodeAktifM1();
  if ($('dnc-m1-periode-preset')) $('dnc-m1-periode-preset').value = aktif.preset;
  if ($('dnc-m1-tgl-mulai')) $('dnc-m1-tgl-mulai').value = aktif.mulai;
  if ($('dnc-m1-tgl-selesai')) $('dnc-m1-tgl-selesai').value = aktif.selesai;
}

function apakahTanggalDalamPeriodeM1(tgl, periode) {
  if (!periode || (!periode.mulai && !periode.selesai)) return true;
  const s = String(tgl || '').slice(0, 10);
  if (!s) return false;
  if (periode.mulai && s < periode.mulai) return false;
  if (periode.selesai && s > periode.selesai) return false;
  return true;
}

function terapkanPeriodePresetM1(preset) {
  if (preset === 'kustom') {
    stateMemori.filterPeriodeM1.preset = 'kustom';
    if ($('dnc-m1-tgl-mulai')) $('dnc-m1-tgl-mulai').focus();
    return;
  }
  const rentang = hitungRentangPresetM1(preset);
  stateMemori.filterPeriodeM1 = {
    preset: rentang.preset,
    mulai: rentang.mulai,
    selesai: rentang.selesai
  };
  sinkronKontrolPeriodeM1(false);
  renderDashboardM1();
}

function terapkanPeriodeKustomM1() {
  const mulai = $('dnc-m1-tgl-mulai')?.value || '';
  const selesai = $('dnc-m1-tgl-selesai')?.value || '';
  if (mulai && selesai && mulai > selesai) {
    tampilkanToast('Tanggal "Dari Tanggal" tidak boleh melebihi "Sampai Tanggal".', 'error');
    return;
  }
  const presetDipilih = $('dnc-m1-periode-preset')?.value || 'kustom';
  if (!mulai && !selesai) {
    stateMemori.filterPeriodeM1 = { preset: 'semua', mulai: '', selesai: '' };
  } else if (presetDipilih !== 'kustom') {
    const rentang = hitungRentangPresetM1(presetDipilih);
    if (rentang.mulai === mulai && rentang.selesai === selesai) {
      stateMemori.filterPeriodeM1 = { preset: rentang.preset, mulai, selesai };
    } else {
      stateMemori.filterPeriodeM1 = { preset: 'kustom', mulai, selesai };
    }
  } else {
    stateMemori.filterPeriodeM1 = { preset: 'kustom', mulai, selesai };
  }
  sinkronKontrolPeriodeM1(false);
  renderDashboardM1();
}

function resetPeriodeM1() {
  const rentang = hitungRentangPresetM1('bulan_ini');
  stateMemori.filterPeriodeM1 = {
    preset: rentang.preset,
    mulai: rentang.mulai,
    selesai: rentang.selesai
  };
  sinkronKontrolPeriodeM1(false);
  renderDashboardM1();
}

async function muatDataM1(paksa = false) {
  if (sudahDimuat['DNC-M1'] && !paksa) return;

  const [jadwal, transaksi, tangkapan, pemancing, seriesEvent, produk, pendaftaran] = await Promise.all([
    dbList(COLLECTIONS.JADWAL, { limit: 150 }),
    dbList(COLLECTIONS.TRANSAKSI, { limit: 1000 }),
    dbList(COLLECTIONS.TANGKAPAN, { limit: 300 }),
    dbList(COLLECTIONS.PEMANCING, { limit: 200 }),
    dbList(COLLECTIONS.SERIES, { limit: 100 }),
    dbList(COLLECTIONS.PRODUK, { limit: 200 }).catch(() => []),
    dbList(COLLECTIONS.PENDAFTARAN, { limit: 1000 }).catch(() => null)
  ]);

  stateMemori.jadwal = jadwal;
  stateMemori.transaksi = transaksi;
  stateMemori.tangkapan = tangkapan;
  stateMemori.pemancing = pemancing;
  stateMemori.seriesEvent = seriesEvent;
  if (Array.isArray(produk) && (produk.length > 0 || stateMemori.produk.length === 0)) {
    stateMemori.produk = produk;
  }
  if (Array.isArray(pendaftaran)) {
    stateMemori.pendaftaran = pendaftaran;
  }

  sinkronKontrolPeriodeM1(true);
  renderDashboardM1();
  sudahDimuat['DNC-M1'] = true;
}

function hitungTotalEmpangDariPendaftaranM1(periode) {
  let totalEmpangPendaftaran = 0;
  let jmlPemancingLunas = 0;
  let jmlSlotSesi = 0;
  const setRegTerhitung = new Set();

  for (const reg of (stateMemori.pendaftaran || [])) {
    if (reg.statusBayar !== 'Lunas') continue;
    const dist = hitungDistribusiBiayaLomba(reg);
    const tglEfektif = String(reg.tanggalBayar || dist.tanggalSesi || '');
    if (!apakahTanggalDalamPeriodeM1(tglEfektif, periode)) continue;
    if (reg.id) setRegTerhitung.add(reg.id);
    if (dist.totalEmpang > 0) {
      totalEmpangPendaftaran += dist.totalEmpang;
      jmlPemancingLunas += 1;
      jmlSlotSesi += dist.rincianSesi.length;
    }
  }

  return { totalEmpangPendaftaran, jmlPemancingLunas, jmlSlotSesi, setRegTerhitung };
}

function renderDashboardM1() {
  const thn = tahunSekarang();
  const periode = dapatkanPeriodeAktifM1();
  const petaProduk = new Map((stateMemori.produk || []).map(p => [p.id, p]));

  const rekapEmpangReg = hitungTotalEmpangDariPendaftaranM1(periode);

  let biayaLombaPeriode = 0;
  let omzetKantinPeriode = 0;
  let totalSaldoEmpang = rekapEmpangReg.totalEmpangPendaftaran;
  let totalLabaKantin = 0;
  let totalPengeluaran = 0;
  let cntBiayaLomba = 0;
  let cntKantin = 0;
  let cntSaldoEmpangManual = 0;
  let cntPengeluaran = 0;

  for (const t of stateMemori.transaksi) {
    if (!apakahTransaksiSudahLunas(t)) continue;
    const tgl = tanggalEfektifKas(t);
    if (!apakahTanggalDalamPeriodeM1(tgl, periode)) continue;
    const nom = Number(t.totalNominal || 0);
    if (t.jenisArus === 'Pemasukan') {
      if (apakahSumberKasBiayaLomba(t.sumberKas)) {
        biayaLombaPeriode += nom;
        cntBiayaLomba += 1;
      }
      if (t.sumberKas === 'Saldo Empang') {
        const sudahDariPendaftaran = Boolean(t.referensiId && rekapEmpangReg.setRegTerhitung.has(t.referensiId));
        if (!sudahDariPendaftaran) {
          totalSaldoEmpang += nom;
          cntSaldoEmpangManual += 1;
        }
      }
      if (t.sumberKas === 'Penjualan Kantin') {
        omzetKantinPeriode += nom;
        cntKantin += 1;
        totalLabaKantin += hitungLabaTransaksiKantin(t, petaProduk);
      }
    } else if (t.jenisArus === 'Pengeluaran') {
      totalPengeluaran += nom;
      cntPengeluaran += 1;
    }
  }

  const saldoKasBersih = totalSaldoEmpang + totalLabaKantin - totalPengeluaran;

  const lombaAktif = stateMemori.jadwal.filter(j => j.statusLomba === 'Berlangsung' || j.statusLomba === 'Terjadwal');
  const seriesAktif = stateMemori.seriesEvent.find(s => s.statusSeries === 'Aktif') || null;
  const klasemen = seriesAktif
    ? hitungKlasemenSeries({ seriesId: seriesAktif.id, tahun: thn })
    : hitungKlasemenTahunan(thn);
  const labelPeriodePoin = seriesAktif ? seriesAktif.namaSeries : `Tahun ${thn}`;
  const top1 = klasemen[0] || null;

  if ($('dnc-m1-periode-badge')) $('dnc-m1-periode-badge').textContent = `Periode: ${periode.label}`;
  if ($('dnc-m1-periode-ket')) {
    $('dnc-m1-periode-ket').textContent = `Saldo Kas Bersih = Saldo Empang (${formatRupiah(totalSaldoEmpang)}) + Laba Kantin (${formatRupiah(totalLabaKantin)}) - Pengeluaran (${formatRupiah(totalPengeluaran)})`;
  }

  if ($('dnc-kpi-biaya-lomba-label')) $('dnc-kpi-biaya-lomba-label').textContent = 'Biaya Lomba';
  $('dnc-kpi-biaya-lomba').textContent = formatRupiah(biayaLombaPeriode);
  if ($('dnc-kpi-biaya-lomba-ket')) $('dnc-kpi-biaya-lomba-ket').textContent = `${cntBiayaLomba} transaksi lunas · ${periode.label}`;

  $('dnc-kpi-kantin').textContent = formatRupiah(omzetKantinPeriode);
  if ($('dnc-kpi-kantin-ket')) $('dnc-kpi-kantin-ket').textContent = `${cntKantin} nota lunas · ${periode.label}`;

  if ($('dnc-kpi-saldo-empang')) $('dnc-kpi-saldo-empang').textContent = formatRupiah(totalSaldoEmpang);
  if ($('dnc-kpi-saldo-empang-ket')) {
    const ketEmpang = rekapEmpangReg.jmlPemancingLunas > 0
      ? `${rekapEmpangReg.jmlPemancingLunas} pemancing lunas (${rekapEmpangReg.jmlSlotSesi} sesi)${cntSaldoEmpangManual > 0 ? ` + ${cntSaldoEmpangManual} manual` : ''} · ${periode.label}`
      : `${cntSaldoEmpangManual} setoran porsi empang · ${periode.label}`;
    $('dnc-kpi-saldo-empang-ket').textContent = ketEmpang;
  }

  if ($('dnc-kpi-laba-kantin')) $('dnc-kpi-laba-kantin').textContent = formatRupiah(totalLabaKantin);
  if ($('dnc-kpi-laba-kantin-ket')) $('dnc-kpi-laba-kantin-ket').textContent = `Akumulasi keuntungan item terjual · ${periode.label}`;

  const elSaldoKas = $('dnc-kpi-saldo-kas');
  if (elSaldoKas) {
    elSaldoKas.textContent = formatRupiah(saldoKasBersih);
    elSaldoKas.classList.toggle('negatif', saldoKasBersih < 0);
  }
  if ($('dnc-kpi-saldo-kas-ket')) {
    $('dnc-kpi-saldo-kas-ket').textContent = `Empang + Laba Kantin - Pengeluaran (${cntPengeluaran} trx: ${formatRupiah(totalPengeluaran)})`;
  }

  $('dnc-kpi-lomba-aktif').textContent = String(lombaAktif.length);
  $('dnc-kpi-peringkat-1').textContent = top1 ? top1.namaPemancing : '-';
  $('dnc-kpi-peringkat-1-ket').textContent = top1 ? `${formatPoin(top1.totalPoin)} poin (${labelPeriodePoin})` : `Belum ada poin (${labelPeriodePoin})`;

  // Tabel jadwal aktif/terdekat
  const jadwalTampil = [...lombaAktif]
    .sort((a, b) => String(a.tanggalLomba).localeCompare(String(b.tanggalLomba)))
    .slice(0, 6);

  renderTabelDnc(
    'dnc-tabel-m1-jadwal',
    ['Kode', 'Nama Lomba', 'Tanggal', 'Jenis', 'Status'],
    jadwalTampil,
    j => [
      esc(j.kodeLomba),
      `<strong>${esc(j.namaLomba)}</strong>`,
      esc(formatTanggal(j.tanggalLomba)),
      `<span class="dnc-badge ${kelasBadgeJenisLomba(j.jenisLomba)}">${esc(j.jenisLomba)}</span>`,
      `<span class="dnc-badge ${kelasBadgeStatusLomba(j.statusLomba)}">${esc(j.statusLomba)}</span>`
    ],
    'Tidak ada jadwal lomba aktif atau terjadwal.'
  );

  // Tabel juara 1-3 dari lomba terakhir yang selesai
  const lombaSelesai = stateMemori.jadwal
    .filter(j => j.statusLomba === 'Selesai')
    .sort((a, b) => String(b.tanggalLomba).localeCompare(String(a.tanggalLomba)));

  const barisJuara = [];
  if (lombaSelesai.length > 0) {
    const terakhir = lombaSelesai[0];
    $('dnc-m1-juara-sub').textContent = `${terakhir.namaLomba} (${formatTanggal(terakhir.tanggalLomba)})`;
    const tangkapanLomba = stateMemori.tangkapan.filter(t => t.lombaId === terakhir.id);
    for (const s of dapatkanStrukturSesiLomba(terakhir)) {
      for (const kat of s.kategoriList) {
        const rank = hitungPeringkatSesiKategori(tangkapanLomba, s.sesiKe, kat).slice(0, 3);
        rank.forEach((p, idx) => {
          barisJuara.push({
            label: `${s.sesiKe} / ${kat}`,
            juara: `Juara ${idx + 1}`,
            nama: p.namaPemancing,
            berat: p.beratKg
          });
        });
      }
    }
  } else {
    $('dnc-m1-juara-sub').textContent = 'Belum ada lomba berstatus Selesai';
  }

  renderTabelDnc(
    'dnc-tabel-m1-juara',
    ['Sesi / Kategori', 'Juara', 'Pemancing', 'Berat'],
    barisJuara.slice(0, 9),
    r => [
      esc(r.label),
      `<span class="dnc-badge ${r.juara === 'Juara 1' ? 'dnc-badge-peringatan' : 'dnc-badge-netral'}">${esc(r.juara)}</span>`,
      esc(r.nama),
      `<span class="dnc-tabular"><strong>${esc(formatBerat(r.berat))}</strong></span>`
    ],
    'Belum ada hasil juara lomba selesai.'
  );

  renderGrafikDashboardM1(thn, klasemen, periode, petaProduk);
}

async function renderGrafikDashboardM1(thn, klasemen, periode = null, petaProduk = null) {
  try {
    const Chart = await muatChartJs();

    // Grafik Arus Kas 6 bulan terakhir (berakhir pada bulan akhir periode aktif)
    const namaBulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const labelsBulan = [];
    const keyBulan = [];
    let refDate = new Date();
    if (periode && periode.selesai && /^\d{4}-\d{2}-\d{2}$/.test(periode.selesai)) {
      const [ry, rm] = periode.selesai.split('-').map(Number);
      if (ry && rm) refDate = new Date(ry, rm - 1, 1);
    }
    for (let i = 5; i >= 0; i--) {
      const dt = new Date(refDate.getFullYear(), refDate.getMonth() - i, 1);
      keyBulan.push(`${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`);
      labelsBulan.push(`${namaBulan[dt.getMonth()]} ${String(dt.getFullYear()).slice(-2)}`);
    }

    const produkMap = petaProduk || new Map((stateMemori.produk || []).map(p => [p.id, p]));
    const dataLomba = keyBulan.map(() => 0);
    const dataKantin = keyBulan.map(() => 0);
    const dataLabaKantin = keyBulan.map(() => 0);
    const dataKeluar = keyBulan.map(() => 0);

    for (const t of stateMemori.transaksi) {
      if (!apakahTransaksiSudahLunas(t)) continue;
      const tgl = tanggalEfektifKas(t);
      const ym = tgl.slice(0, 7);
      const idx = keyBulan.indexOf(ym);
      if (idx < 0) continue;
      const nom = Number(t.totalNominal || 0);
      if (t.jenisArus === 'Pemasukan' && apakahSumberKasBiayaLomba(t.sumberKas)) dataLomba[idx] += nom;
      else if (t.jenisArus === 'Pemasukan' && t.sumberKas === 'Penjualan Kantin') {
        dataKantin[idx] += nom;
        dataLabaKantin[idx] += hitungLabaTransaksiKantin(t, produkMap);
      } else if (t.jenisArus === 'Pengeluaran') dataKeluar[idx] += nom;
    }

    if (stateMemori.chartArusKas) stateMemori.chartArusKas.destroy();
    const ctxKas = $('dnc-chart-arus-kas')?.getContext('2d');
    if (ctxKas) {
      stateMemori.chartArusKas = new Chart(ctxKas, {
        type: 'bar',
        data: {
          labels: labelsBulan,
          datasets: [
            { label: 'Biaya Lomba', data: dataLomba, backgroundColor: '#2563EB', borderRadius: 5 },
            { label: 'Penjualan Kantin', data: dataKantin, backgroundColor: '#16A34A', borderRadius: 5 },
            { label: 'Laba Kantin', data: dataLabaKantin, backgroundColor: '#0284C7', borderRadius: 5 },
            { label: 'Pengeluaran', data: dataKeluar, backgroundColor: '#DC2626', borderRadius: 5 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } },
            tooltip: {
              callbacks: {
                label: ctx => `${ctx.dataset.label}: ${formatRupiah(ctx.raw)}`
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: v => v >= 1000000 ? `${(v / 1000000).toFixed(1)}jt` : v >= 1000 ? `${Math.round(v / 1000)}rb` : v
              }
            }
          }
        }
      });
    }

    // Grafik Top 5 Poin Event
    const top5 = klasemen.slice(0, 5);
    if (stateMemori.chartTopPoin) stateMemori.chartTopPoin.destroy();
    const ctxPoin = $('dnc-chart-top-poin')?.getContext('2d');
    if (ctxPoin) {
      stateMemori.chartTopPoin = new Chart(ctxPoin, {
        type: 'bar',
        data: {
          labels: top5.length > 0 ? top5.map(x => x.namaPemancing) : ['Belum ada data'],
          datasets: [
            {
              label: `Poin Event ${thn}`,
              data: top5.length > 0 ? top5.map(x => x.totalPoin) : [0],
              backgroundColor: '#F59E0B',
              borderRadius: 6
            }
          ]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { x: { beginAtZero: true } }
        }
      });
    }
  } catch (e) {
    tampilkanToast(e.message || 'Grafik tidak dapat dimuat.', 'info');
  }
}

// ===== BLOK: DNC_M2_PEMANCING_JADWAL =====
function bersihkanPilihanUsangM2() {
  const idJadwalValid = new Set(stateMemori.jadwal.map(j => j.id));
  Array.from(stateMemori.terpilihJadwal).forEach(id => {
    if (!idJadwalValid.has(id)) stateMemori.terpilihJadwal.delete(id);
  });
}

function perbaruiBilahMassalM2(tipe = 'jadwal') {
  if (tipe !== 'jadwal') return;
  const setPilih = stateMemori.terpilihJadwal;
  const isAdmin = apakahAdminOwner();
  if (!isAdmin) setPilih.clear();

  $('dnc-th-pilih-jadwal')?.classList.toggle('dnc-disembunyikan', !isAdmin);
  const countEl = $('dnc-bulk-count-jadwal');
  if (countEl) countEl.textContent = String(setPilih.size);
  $('dnc-bulk-bar-jadwal')?.classList.toggle('dnc-disembunyikan', !isAdmin || setPilih.size === 0);

  const checkAll = $('dnc-check-all-jadwal');
  if (checkAll) {
    const tbody = $('dnc-tabel-jadwal');
    const boxes = tbody ? Array.from(tbody.querySelectorAll('input.dnc-check-pilih[data-bulk-tipe="jadwal"]')) : [];
    const jmlTercentang = boxes.filter(cb => cb.checked).length;
    checkAll.disabled = !isAdmin || boxes.length === 0;
    checkAll.checked = boxes.length > 0 && jmlTercentang === boxes.length;
    checkAll.indeterminate = jmlTercentang > 0 && jmlTercentang < boxes.length;
  }
}

async function muatDataM2(paksa = false) {
  if (sudahDimuat['DNC-M2'] && !paksa) return;
  const [jadwal, pemancing, seriesEvent] = await Promise.all([
    dbList(COLLECTIONS.JADWAL, { limit: 200 }),
    dbList(COLLECTIONS.PEMANCING, { limit: 300 }),
    dbList(COLLECTIONS.SERIES, { limit: 100 })
  ]);
  stateMemori.jadwal = jadwal;
  stateMemori.pemancing = pemancing;
  stateMemori.seriesEvent = seriesEvent;
  bersihkanPilihanUsangM2();
  isiOpsiFilterTahunJadwal();
  renderTabelJadwal();
  sudahDimuat['DNC-M2'] = true;
}

function isiOpsiFilterTahunJadwal() {
  const sel = $('dnc-filter-tahun-lomba');
  if (!sel) return;
  const nilaiLama = sel.value;
  const tahunSet = new Set([tahunSekarang()]);
  stateMemori.jadwal.forEach(j => {
    if (j.tahunPeriode) tahunSet.add(Number(j.tahunPeriode));
  });
  const sorted = Array.from(tahunSet).sort((a, b) => b - a);
  sel.innerHTML = `<option value="">Semua Tahun</option>` + sorted.map(t => `<option value="${t}">${t}</option>`).join('');
  sel.value = nilaiLama;
}

function renderTabelJadwal() {
  const isAdmin = apakahAdminOwner();
  if (!isAdmin) stateMemori.terpilihJadwal.clear();
  const q = teks($('dnc-cari-jadwal')?.value);
  const jenis = $('dnc-filter-jenis-lomba')?.value || '';
  const sesiFilter = $('dnc-filter-sesi-lomba')?.value || '';
  const tahun = $('dnc-filter-tahun-lomba')?.value || '';
  const status = $('dnc-filter-status-lomba')?.value || '';

  const filtered = stateMemori.jadwal.filter(j => {
    if (jenis && j.jenisLomba !== jenis) return false;
    if (sesiFilter && !dapatkanStrukturSesiLomba(j).some(s => s.sesiKe === sesiFilter)) return false;
    if (tahun && String(j.tahunPeriode) !== String(tahun)) return false;
    if (status && j.statusLomba !== status) return false;
    if (q && !teks(`${j.kodeLomba} ${j.namaLomba} ${dapatkanLabelSesiLomba(j)}`).includes(q)) return false;
    return true;
  });

  renderTabelDnc(
    'dnc-tabel-jadwal',
    ['Pilih', 'Kode', 'Nama Lomba', 'Sesi', 'Tanggal', 'Jenis', 'Biaya Daftar', 'Skema Poin', 'Status', 'Aksi'],
    filtered,
    j => [
      isAdmin
        ? `<input type="checkbox" class="dnc-check-pilih" data-bulk-tipe="jadwal" data-id="${esc(j.id)}" aria-label="Pilih jadwal ${esc(j.namaLomba)}"${stateMemori.terpilihJadwal.has(j.id) ? ' checked' : ''}>`
        : '',
      `<span class="dnc-tabular">${esc(j.kodeLomba)}</span>`,
      `<strong>${esc(j.namaLomba)}</strong>`,
      `<span class="dnc-badge ${kelasBadgeSesiLomba(j.sesiLomba)}">${esc(dapatkanLabelSesiLomba(j))}</span>`,
      esc(formatTanggal(j.tanggalLomba)),
      `<span class="dnc-badge ${kelasBadgeJenisLomba(j.jenisLomba)}">${esc(j.jenisLomba)}</span>`,
      `<span class="dnc-tabular">${esc(formatRupiah(j.biayaDaftarDefault))}</span>`,
      (() => {
        if (j.jenisLomba !== 'Event Khusus') {
          return '<span class="dnc-badge dnc-badge-netral">Tanpa poin</span>';
        }
        const sr = dapatkanSeriesUntukLomba(j);
        const bb = dapatkanBobotPoinEvent(j, sr);
        const labelSr = sr ? `<div class="dnc-bantuan-field" style="margin-top:2px;">${esc(sr.namaSeries)}</div>` : '';
        return `<div><span class="dnc-tabular">Induk 1/2/3: <strong>${formatPoin(bb.poinInduk1)} / ${formatPoin(bb.poinInduk2)} / ${formatPoin(bb.poinInduk3)}</strong> · TB: <strong>${formatPoin(bb.poinTotalBerat)}</strong></span>${labelSr}</div>`;
      })(),
      `<span class="dnc-badge ${kelasBadgeStatusLomba(j.statusLomba)}">${esc(j.statusLomba)}</span>`,
      isAdmin
        ? `<div class="dnc-aksi-tumpuk">
             <button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="edit-jadwal" data-id="${esc(j.id)}">Ubah</button>
             <button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="hapus-jadwal" data-id="${esc(j.id)}">Hapus</button>
           </div>`
        : htmlTagAksesAdmin()
    ],
    'Belum ada data',
    {
      sembunyikanPilih: !isAdmin,
      isRowSelected: j => isAdmin && stateMemori.terpilihJadwal.has(j.id)
    }
  );
  perbaruiBilahMassalM2('jadwal');
}

function bukaFormJadwal(existing = null) {
  if (existing && !wajibAdminOwner('mengubah jadwal lomba')) return;
  const cfg = dapatkanPengaturanDefault();
  const isEdit = Boolean(existing);
  const thn = tahunSekarang();
  const defaultKode = kodeOtomatis(
    stateMemori.jadwal.filter(x => String(x.kodeLomba || '').includes(`LMB-${thn}-`)),
    'kodeLomba',
    `LMB-${thn}-`
  );
  const opsiSeries = [
    { value: '', label: '-- Otomatis sesuai tanggal periode / Tanpa Series --' },
    ...stateMemori.seriesEvent.map(s => ({
      value: s.id,
      label: `${s.namaSeries} (${formatTanggal(s.tanggalMulai)} – ${formatTanggal(s.tanggalSelesai)})`
    }))
  ];
  const bobotAwal = existing
    ? dapatkanBobotPoinEvent(existing)
    : {
        poinInduk1: Number(cfg.defaultPoinInduk1 ?? 5),
        poinInduk2: Number(cfg.defaultPoinInduk2 ?? 4),
        poinInduk3: Number(cfg.defaultPoinInduk3 ?? 3),
        poinTotalBerat: Number(cfg.defaultPoinTotalBerat ?? 2)
      };

  bukaModalFormDnc({
    judul: isEdit ? 'Ubah Jadwal Lomba' : 'Tambah Jadwal Lomba',
    teksSimpan: isEdit ? 'Simpan Perubahan' : 'Buat Jadwal Lomba',
    fields: [
      { name: 'kodeLomba', label: 'Kode Lomba', type: 'text', required: true, value: existing ? existing.kodeLomba : defaultKode, help: 'Format disarankan: LMB-YYYY-NNN' },
      { name: 'namaLomba', label: 'Nama Lomba', type: 'text', required: true, value: existing ? existing.namaLomba : '', placeholder: 'Contoh: Galatama Mas Akhir Pekan' },
      {
        name: 'sesiLomba',
        label: 'Sesi Lomba',
        type: 'select',
        value: existing ? normalisasiNamaSesi(existing.sesiLomba || '') : 'Sesi 1',
        options: [
          { value: 'Sesi 1', label: 'Sesi 1 (3 Jam: SS, Induk Bintang, Induk Ekstra)' },
          { value: 'Sesi 2', label: 'Sesi 2 (2 Jam: SS)' },
          { value: 'Sesi 3', label: 'Sesi 3 (2 Jam: Induk Bintang, SS)' },
          { value: 'Sesi Mingguan Malam 4 Jam', label: 'Sesi Mingguan Malam 4 Jam (4 Jam: Induk C1, Induk C2, SS, Induk Ekstra)' },
          { value: 'Sesi Mingguan Siang 3 Jam', label: 'Sesi Mingguan Siang 3 Jam (3 Jam: Induk C1, Induk C2, SS, Induk Ekstra)' },
          { value: '', label: 'Semua Sesi (1–3) — Paket Multi-Sesi' }
        ],
        help: 'Pilih 1 sesi terpisah (termasuk Sesi Mingguan Malam 4 Jam / Sesi Mingguan Siang 3 Jam) agar biaya & timer berdiri sendiri, atau pilih Semua Sesi (1–3) untuk paket 3 sesi.'
      },
      { name: 'tanggalLomba', label: 'Tanggal Pelaksanaan', type: 'date', required: true, value: existing ? existing.tanggalLomba : hariIniIso() },
      { name: 'jenisLomba', label: 'Jenis Lomba', type: 'select', required: true, value: existing ? existing.jenisLomba : 'Reguler', options: ['Reguler', 'Event Khusus'] },
      { name: 'seriesId', label: 'Periode Series Event (Khusus Event)', type: 'select', value: existing?.seriesId || '', options: opsiSeries, help: 'Opsional. Jika dikosongkan, sistem mencocokkan otomatis dengan rentang tanggal Periode Series.' },
      { name: 'biayaDaftarDefault', label: 'Biaya Pendaftaran Default (Rp)', type: 'number', required: true, min: 0, value: existing ? existing.biayaDaftarDefault : 70000 },
      { name: 'poinInduk1', label: 'Poin Juara Induk 1 (Default 5)', type: 'number', min: 0, step: '1', value: existing && existing.jenisLomba === 'Event Khusus' ? bobotAwal.poinInduk1 : (cfg.defaultPoinInduk1 ?? 5) },
      { name: 'poinInduk2', label: 'Poin Juara Induk 2 (Default 4)', type: 'number', min: 0, step: '1', value: existing && existing.jenisLomba === 'Event Khusus' ? bobotAwal.poinInduk2 : (cfg.defaultPoinInduk2 ?? 4) },
      { name: 'poinInduk3', label: 'Poin Juara Induk 3 (Default 3)', type: 'number', min: 0, step: '1', value: existing && existing.jenisLomba === 'Event Khusus' ? bobotAwal.poinInduk3 : (cfg.defaultPoinInduk3 ?? 3) },
      { name: 'poinTotalBerat', label: 'Poin Total Berat Terbanyak (Default 2)', type: 'number', min: 0, step: '1', value: existing && existing.jenisLomba === 'Event Khusus' ? bobotAwal.poinTotalBerat : (cfg.defaultPoinTotalBerat ?? 2) },
      { name: 'statusLomba', label: 'Status Lomba', type: 'select', required: true, value: existing ? existing.statusLomba : 'Terjadwal', options: ['Terjadwal', 'Berlangsung', 'Selesai'] }
    ],
    onRender: wadah => {
      const jenisEl = wadah.querySelector('[name="jenisLomba"]');
      const sesiEl = wadah.querySelector('[name="sesiLomba"]');
      const biayaEl = wadah.querySelector('[name="biayaDaftarDefault"]');
      const seriesEl = wadah.querySelector('[name="seriesId"]');
      let biayaDiubahManual = Boolean(isEdit);
      if (biayaEl && !isEdit) {
        biayaEl.addEventListener('input', () => { biayaDiubahManual = true; });
      }
      const syncBiayaDanSesi = () => {
        const isEv = jenisEl.value === 'Event Khusus';
        if (sesiEl) {
          const optSesi3 = sesiEl.querySelector('option[value="Sesi 3"]');
          if (optSesi3) optSesi3.disabled = isEv;
          if (isEv && sesiEl.value === 'Sesi 3') {
            sesiEl.value = 'Sesi 1';
            tampilkanToast('Event Khusus hanya tersedia untuk Sesi 1 dan Sesi 2 (dialihkan ke Sesi 1).', 'info');
          }
        }
        if (biayaEl && !biayaDiubahManual) {
          biayaEl.value = String(hitungTarifDefaultLomba(sesiEl?.value || '', jenisEl.value));
        }
      };
      const syncPoin = () => {
        const isEv = jenisEl.value === 'Event Khusus';
        if (seriesEl) {
          seriesEl.disabled = !isEv;
          if (!isEv) seriesEl.value = '';
        }
        syncBiayaDanSesi();
        const defaults = {
          poinInduk1: Number(cfg.defaultPoinInduk1 ?? 5),
          poinInduk2: Number(cfg.defaultPoinInduk2 ?? 4),
          poinInduk3: Number(cfg.defaultPoinInduk3 ?? 3),
          poinTotalBerat: Number(cfg.defaultPoinTotalBerat ?? 2)
        };
        ['poinInduk1', 'poinInduk2', 'poinInduk3', 'poinTotalBerat'].forEach(nm => {
          const inp = wadah.querySelector(`[name="${nm}"]`);
          if (!inp) return;
          inp.disabled = !isEv;
          if (!isEv) inp.value = 0;
          else if (Number(inp.value) === 0 && !isEdit) inp.value = defaults[nm];
        });
      };
      if (seriesEl) {
        seriesEl.addEventListener('change', () => {
          const sr = stateMemori.seriesEvent.find(s => s.id === seriesEl.value);
          if (!sr) return;
          const p1 = wadah.querySelector('[name="poinInduk1"]');
          const p2 = wadah.querySelector('[name="poinInduk2"]');
          const p3 = wadah.querySelector('[name="poinInduk3"]');
          const ptb = wadah.querySelector('[name="poinTotalBerat"]');
          if (p1) p1.value = sr.poinInduk1 ?? 5;
          if (p2) p2.value = sr.poinInduk2 ?? 4;
          if (p3) p3.value = sr.poinInduk3 ?? 3;
          if (ptb) ptb.value = sr.poinTotalBerat ?? 2;
        });
      }
      jenisEl.addEventListener('change', syncPoin);
      sesiEl?.addEventListener('change', syncBiayaDanSesi);
      syncPoin();
    },
    onSubmit: async val => {
      if (!val.kodeLomba || !val.namaLomba || !val.tanggalLomba) {
        throw new Error('Kode, nama lomba, dan tanggal wajib diisi.');
      }
      if (val.jenisLomba === 'Event Khusus' && normalisasiNamaSesi(val.sesiLomba || '') === 'Sesi 3') {
        throw new Error('Event Khusus hanya tersedia untuk Sesi 1 dan Sesi 2 (tidak ada Sesi 3 Event Khusus).');
      }
      cekUnik(stateMemori.jadwal, 'kodeLomba', val.kodeLomba, existing?.id || null, 'Kode Lomba');
      const tahunPeriode = Number(val.tanggalLomba.slice(0, 4)) || tahunSekarang();
      const isEvent = val.jenisLomba === 'Event Khusus';
      const payload = {
        kodeLomba: val.kodeLomba,
        namaLomba: val.namaLomba,
        sesiLomba: normalisasiNamaSesi(val.sesiLomba || ''),
        tanggalLomba: val.tanggalLomba,
        tahunPeriode,
        jenisLomba: val.jenisLomba,
        seriesId: isEvent ? (val.seriesId || '') : '',
        biayaDaftarDefault: Math.max(0, Number(val.biayaDaftarDefault || 0)),
        poinInduk1: isEvent ? Math.max(0, Number(val.poinInduk1 || 0)) : 0,
        poinInduk2: isEvent ? Math.max(0, Number(val.poinInduk2 || 0)) : 0,
        poinInduk3: isEvent ? Math.max(0, Number(val.poinInduk3 || 0)) : 0,
        poinTotalBerat: isEvent ? Math.max(0, Number(val.poinTotalBerat || 0)) : 0,
        statusLomba: val.statusLomba
      };

      const strukturSesiDipilih = dapatkanStrukturSesiLomba(payload);
      if (isEdit) {
        await dbUpdate(COLLECTIONS.JADWAL, existing.id, payload);
        const idxLocal = stateMemori.jadwal.findIndex(j => j.id === existing.id);
        if (idxLocal >= 0) stateMemori.jadwal[idxLocal] = { ...stateMemori.jadwal[idxLocal], ...payload };
        const skAda = await dbList(COLLECTIONS.SESI_KATEGORI, { whereEq: { lombaId: existing.id }, limit: 30 });
        for (const s of strukturSesiDipilih) {
          const durDefault = Number(cfg[s.kunciDurasi] || s.durasiDefaultMenit || 120);
          for (const kat of s.kategoriList) {
            if (skAda.some(x => x.sesiKe === s.sesiKe && x.kategori === kat)) continue;
            const aturanJ = ATURAN_JENDELA_SESI[s.sesiKe]?.[kat] || null;
            await dbCreate(COLLECTIONS.SESI_KATEGORI, {
              lombaId: existing.id,
              sesiKe: s.sesiKe,
              kategori: kat,
              durasiMenit: durDefault,
              aturanMulaiAkhirMenit: aturanJ ? aturanJ.durasiMenit : null,
              aturanModeJendela: aturanJ ? (aturanJ.modeJendela || 'akhir') : 'akhir',
              waktuMulai: null,
              waktuSelesaiTarget: null,
              sisaDetikJeda: null,
              statusKategori: 'Belum Mulai'
            });
          }
        }
        await sinkronkanPoinEventLomba(existing.id);
        tampilkanToast('Jadwal lomba & sinkronisasi poin berhasil diperbarui.');
      } else {
        const lombaBaru = await dbCreate(COLLECTIONS.JADWAL, payload);
        for (const s of strukturSesiDipilih) {
          const durDefault = Number(cfg[s.kunciDurasi] || s.durasiDefaultMenit || 120);
          for (const kat of s.kategoriList) {
            const aturanJ = ATURAN_JENDELA_SESI[s.sesiKe]?.[kat] || null;
            await dbCreate(COLLECTIONS.SESI_KATEGORI, {
              lombaId: lombaBaru.id,
              sesiKe: s.sesiKe,
              kategori: kat,
              durasiMenit: durDefault,
              aturanMulaiAkhirMenit: aturanJ ? aturanJ.durasiMenit : null,
              aturanModeJendela: aturanJ ? (aturanJ.modeJendela || 'akhir') : 'akhir',
              waktuMulai: null,
              waktuSelesaiTarget: null,
              sisaDetikJeda: null,
              statusKategori: 'Belum Mulai'
            });
          }
        }
        const msgSesi = payload.sesiLomba
          ? `Jadwal lomba (${payload.sesiLomba}) berhasil dibuat.`
          : 'Jadwal lomba & 3 sesi standar berhasil dibuat.';
        tampilkanToast(msgSesi);
      }
      tandaiSemuaKotor('DNC-M1', 'DNC-M3', 'DNC-M4', 'DNC-M5');
      await muatDataM2(true);
    }
  });
}

async function hapusSemuaRelasiJadwal(lombaId) {
  let jmlReg = 0;
  let jmlTrx = 0;
  let jmlTgk = 0;
  let jmlSesi = 0;

  while (true) {
    const regBatch = await dbList(COLLECTIONS.PENDAFTARAN, { whereEq: { lombaId }, limit: 300 });
    if (regBatch.length === 0) break;
    for (const reg of regBatch) {
      const trxList = await dbList(COLLECTIONS.TRANSAKSI, { whereEq: { referensiId: reg.id }, limit: 20 });
      for (const trx of trxList) {
        await dbDelete(COLLECTIONS.TRANSAKSI, trx.id);
        jmlTrx += 1;
      }
      await dbDelete(COLLECTIONS.PENDAFTARAN, reg.id);
      jmlReg += 1;
    }
    if (regBatch.length < 300) break;
  }

  while (true) {
    const tgkBatch = await dbList(COLLECTIONS.TANGKAPAN, { whereEq: { lombaId }, limit: 300 });
    if (tgkBatch.length === 0) break;
    for (const tgk of tgkBatch) {
      await dbDelete(COLLECTIONS.TANGKAPAN, tgk.id);
      jmlTgk += 1;
    }
    if (tgkBatch.length < 300) break;
  }

  while (true) {
    const sesiBatch = await dbList(COLLECTIONS.SESI_KATEGORI, { whereEq: { lombaId }, limit: 100 });
    if (sesiBatch.length === 0) break;
    for (const sk of sesiBatch) {
      await dbDelete(COLLECTIONS.SESI_KATEGORI, sk.id);
      jmlSesi += 1;
    }
    if (sesiBatch.length < 100) break;
  }

  return { jmlReg, jmlTrx, jmlTgk, jmlSesi };
}

async function hapusJadwalLomba(id) {
  if (!wajibAdminOwner('menghapus jadwal lomba')) return;
  const target = stateMemori.jadwal.find(j => j.id === id);
  if (!target) return;
  bukaKonfirmasi(
    'Hapus Jadwal Lomba Permanen',
    `Hapus jadwal "${target.namaLomba}"? Seluruh data terkait pada jadwal ini (pendaftaran peserta, transaksi kas biaya lomba terkait, catatan penimbangan, dan timer sesi) akan ikut terhapus secara permanen.`,
    'Hapus Jadwal & Relasi',
    async () => {
      const ringkas = await hapusSemuaRelasiJadwal(id);
      await dbDelete(COLLECTIONS.JADWAL, id);
      stateMemori.terpilihJadwal.delete(id);
      if (stateMemori.lombaAktifM3 === id) {
        stateMemori.lombaAktifM3 = '';
        stateMemori.terpilihTangkapan.clear();
      }
      if (stateMemori.eventAktifM4 === id) stateMemori.eventAktifM4 = '';
      tandaiSemuaKotor('DNC-M1', 'DNC-M3', 'DNC-M4', 'DNC-M5');
      await muatDataM2(true);
      const detail = [];
      if (ringkas.jmlReg > 0) detail.push(`${ringkas.jmlReg} pendaftaran`);
      if (ringkas.jmlTgk > 0) detail.push(`${ringkas.jmlTgk} penimbangan`);
      if (ringkas.jmlSesi > 0) detail.push(`${ringkas.jmlSesi} timer sesi`);
      tampilkanToast(
        detail.length > 0
          ? `Jadwal lomba berhasil dihapus beserta ${detail.join(', ')}.`
          : 'Jadwal lomba berhasil dihapus.'
      );
    }
  );
}

async function hapusMassalJadwalLomba() {
  if (!wajibAdminOwner('menghapus jadwal lomba secara massal')) return;
  const ids = Array.from(stateMemori.terpilihJadwal).filter(id => stateMemori.jadwal.some(j => j.id === id));
  if (ids.length === 0) {
    tampilkanToast('Pilih minimal 1 jadwal lomba terlebih dahulu.', 'info');
    return;
  }
  bukaKonfirmasi(
    'Hapus Massal Jadwal Lomba',
    `Hapus permanen ${ids.length} jadwal lomba terpilih? Seluruh data pendaftaran, kas biaya lomba terkait, catatan penimbangan, dan timer sesi pada jadwal terpilih akan ikut terhapus.`,
    `Hapus ${ids.length} Jadwal`,
    async () => {
      let berhasil = 0;
      let totalReg = 0;
      let totalTgk = 0;
      for (const id of ids) {
        const ringkas = await hapusSemuaRelasiJadwal(id);
        totalReg += ringkas.jmlReg;
        totalTgk += ringkas.jmlTgk;
        await dbDelete(COLLECTIONS.JADWAL, id);
        if (stateMemori.lombaAktifM3 === id) {
          stateMemori.lombaAktifM3 = '';
          stateMemori.terpilihTangkapan.clear();
        }
        if (stateMemori.eventAktifM4 === id) stateMemori.eventAktifM4 = '';
        berhasil += 1;
      }
      stateMemori.terpilihJadwal.clear();
      if (berhasil > 0) {
        tandaiSemuaKotor('DNC-M1', 'DNC-M3', 'DNC-M4', 'DNC-M5');
      }
      await muatDataM2(true);
      const infoRelasi = [];
      if (totalReg > 0) infoRelasi.push(`${totalReg} pendaftaran`);
      if (totalTgk > 0) infoRelasi.push(`${totalTgk} penimbangan`);
      tampilkanToast(
        infoRelasi.length > 0
          ? `${berhasil} jadwal lomba berhasil dihapus beserta ${infoRelasi.join(' & ')}.`
          : `${berhasil} jadwal lomba berhasil dihapus.`
      );
    }
  );
}

// ===== BLOK: DNC_M3_TIMBANG_JUARA =====
async function muatDataM3(paksa = false) {
  if (sudahDimuat['DNC-M3'] && !paksa) {
    aktifkanIntervalTimerM3();
    return;
  }

  const [jadwal, pemancing, seriesEvent] = await Promise.all([
    dbList(COLLECTIONS.JADWAL, { limit: 200 }),
    dbList(COLLECTIONS.PEMANCING, { limit: 300 }),
    dbList(COLLECTIONS.SERIES, { limit: 100 })
  ]);
  stateMemori.jadwal = jadwal;
  stateMemori.pemancing = pemancing;
  stateMemori.seriesEvent = seriesEvent;

  isiSelectLombaM3();
  isiSelectPemancingM3();

  if (stateMemori.lombaAktifM3) {
    await muatDetailLombaM3(stateMemori.lombaAktifM3);
  } else {
    renderM3Kosong();
  }
  sudahDimuat['DNC-M3'] = true;
}

function isiSelectLombaM3() {
  const sel = $('dnc-select-lomba-m3');
  if (!sel) return;
  const opsi = stateMemori.jadwal.map(j =>
    `<option value="${esc(j.id)}">${esc(j.kodeLomba)} - ${esc(j.namaLomba)} [${esc(dapatkanLabelSesiLomba(j))}] (${esc(j.statusLomba)})</option>`
  ).join('');
  sel.innerHTML = `<option value="">-- Pilih Jadwal Lomba --</option>${opsi}`;

  const ada = stateMemori.jadwal.some(j => j.id === stateMemori.lombaAktifM3);
  if (!ada && stateMemori.jadwal.length > 0) {
    const prioritas = stateMemori.jadwal.find(j => j.statusLomba === 'Berlangsung') || stateMemori.jadwal[0];
    stateMemori.lombaAktifM3 = prioritas.id;
  }
  sel.value = stateMemori.lombaAktifM3 || '';
}

function daftarSesiDariTeks(sesiDiikuti) {
  const hasil = [];
  const sudah = new Set();
  for (const s of String(sesiDiikuti || '').split(',')) {
    const norm = normalisasiNamaSesi(s);
    if (norm && !sudah.has(norm)) {
      sudah.add(norm);
      hasil.push(norm);
    }
  }
  return hasil;
}

function pendaftaranAktifUntukSesiM3(sesiKe) {
  const target = normalisasiNamaSesi(sesiKe);
  if (!target) return [];
  return (stateMemori.pendaftaranM3 || [])
    .filter(r => daftarSesiDariTeks(r.sesiDiikuti).includes(target))
    .sort((a, b) => {
      const na = parseInt(normalisasiKodeLapakPicker(a.nomorLapak) || '999', 10);
      const nb = parseInt(normalisasiKodeLapakPicker(b.nomorLapak) || '999', 10);
      if (na !== nb) return na - nb;
      return teks(a.namaPemancingSnapshot).localeCompare(teks(b.namaPemancingSnapshot));
    });
}

function lapakTerisiUntukSesiM3(sesiKe) {
  const peta = new Map();
  for (const r of pendaftaranAktifUntukSesiM3(sesiKe)) {
    const kode = normalisasiKodeLapakPicker(r.nomorLapak);
    if (kode && !peta.has(kode)) peta.set(kode, r);
  }
  return peta;
}

function isiSelectPemancingM3(sesiOverride = '') {
  const sel = $('dnc-tangkapan-pemancing');
  if (!sel) return;
  const lama = sel.value;
  const sesiAktif = sesiOverride || $('dnc-tangkapan-sesi')?.value || '';
  const terdaftar = stateMemori.lombaAktifM3 ? pendaftaranAktifUntukSesiM3(sesiAktif) : [];
  const petaPmc = new Map(stateMemori.pemancing.map(p => [p.id, p]));
  const sudahMasuk = new Set();
  const opsiTerdaftar = [];

  for (const reg of terdaftar) {
    if (!reg.pemancingId || sudahMasuk.has(reg.pemancingId)) continue;
    const pmc = petaPmc.get(reg.pemancingId);
    const kodePmc = pmc ? `${pmc.kodePemancing} - ` : '';
    const namaPmc = pmc ? pmc.namaPemancing : (reg.namaPemancingSnapshot || 'Pemancing');
    const lapakKode = normalisasiKodeLapakPicker(reg.nomorLapak) || String(reg.nomorLapak || '-');
    opsiTerdaftar.push(`<option value="${esc(reg.pemancingId)}">Lapak ${esc(lapakKode)} • ${esc(kodePmc)}${esc(namaPmc)}</option>`);
    sudahMasuk.add(reg.pemancingId);
  }

  const opsiLain = stateMemori.pemancing
    .filter(p => !sudahMasuk.has(p.id))
    .map(p => `<option value="${esc(p.id)}">${esc(p.kodePemancing)} - ${esc(p.namaPemancing)}</option>`);

  let html = '<option value="">-- Pilih Pemancing --</option>';
  if (opsiTerdaftar.length > 0) {
    html += `<optgroup label="Terdaftar di ${esc(sesiAktif)} (${opsiTerdaftar.length})">${opsiTerdaftar.join('')}</optgroup>`;
    if (opsiLain.length > 0) {
      html += `<optgroup label="Pemancing Lainnya (${opsiLain.length})">${opsiLain.join('')}</optgroup>`;
    }
  } else {
    html += opsiLain.join('');
  }
  sel.innerHTML = html;
  if (lama && Array.from(sel.options).some(o => o.value === lama)) {
    sel.value = lama;
  }

  const hintEl = $('dnc-tangkapan-pemancing-auto-info');
  if (hintEl) {
    if (!stateMemori.lombaAktifM3) {
      hintEl.className = 'dnc-auto-field-hint';
      hintEl.innerHTML = '<span>Otomatis memprioritaskan pemancing terdaftar pada sesi aktif beserta nomor lapaknya.</span>';
    } else if (opsiTerdaftar.length > 0) {
      hintEl.className = 'dnc-auto-field-hint aktif';
      hintEl.innerHTML = `<span><strong>${opsiTerdaftar.length} pemancing</strong> terdaftar di ${esc(sesiAktif)}. Memilih pemancing terdaftar otomatis mengisi nomor &amp; blok lapaknya.</span>`;
    } else {
      hintEl.className = 'dnc-auto-field-hint';
      hintEl.innerHTML = `<span>Belum ada pemancing terdata di ${esc(sesiAktif)}. Gunakan tombol <strong>Data Pemancing</strong> pada kartu sesi di atas.</span>`;
    }
  }
}

function terapkanLapakDariPemancingM3() {
  if ($('dnc-tangkapan-id')?.value) return;
  const pmcId = $('dnc-tangkapan-pemancing')?.value || '';
  const sesiAktif = $('dnc-tangkapan-sesi')?.value || '';
  const hintEl = $('dnc-tangkapan-pemancing-auto-info');
  if (!pmcId || !sesiAktif || !stateMemori.lombaAktifM3) return;
  const reg = pendaftaranAktifUntukSesiM3(sesiAktif).find(r => r.pemancingId === pmcId);
  if (!reg) return;
  const kodeLapak = normalisasiKodeLapakPicker(reg.nomorLapak) || String(reg.nomorLapak || '').trim();
  const blok = deteksiBlokLapak({ blokLapak: reg.blokLapak, nomorLapak: kodeLapak }) || 'Lapak A';
  if (kodeLapak && $('dnc-tangkapan-lapak')) $('dnc-tangkapan-lapak').value = kodeLapak;
  if ($('dnc-tangkapan-blok-lapak')) $('dnc-tangkapan-blok-lapak').value = blok;
  sinkronHighlightLapakPicker(kodeLapak);
  if (hintEl) {
    hintEl.className = 'dnc-auto-field-hint aktif';
    hintEl.innerHTML = `<span>Lapak otomatis terisi: <strong>${esc(formatLabelLapak(blok, kodeLapak))}</strong> • Status biaya sesi: <strong>${esc(reg.statusBayar || 'Belum Lunas')}</strong>.</span>`;
  }
}

function sinkronSelectKategori(idSesi, idKat, opsi = {}) {
  const sesi = $(idSesi)?.value || 'Sesi 1';
  const selKat = $(idKat);
  if (!selKat) return;
  const { sertakanPolos = false } = opsi;
  const daftarKat = kategoriTersediaUntukSesi(sesi);
  const daftar = sertakanPolos ? [KATEGORI_POLOS, ...daftarKat] : daftarKat;
  const lama = selKat.value;
  selKat.innerHTML = daftar.map(k => {
    const label = k === KATEGORI_POLOS ? 'Polos (Induk Saja)' : k;
    return `<option value="${esc(k)}">${esc(label)}</option>`;
  }).join('');
  if (daftar.includes(lama)) selKat.value = lama;
}

function renderM3Kosong() {
  stateMemori.pendaftaranM3 = [];
  stateMemori.terpilihTangkapan.clear();
  isiSelectPemancingM3();
  $('dnc-btn-hapus-semua-m3')?.classList.add('dnc-disembunyikan');
  $('dnc-btn-hapus-juara-kategori')?.classList.add('dnc-disembunyikan');
  $('dnc-bulk-bar-tangkapan')?.classList.add('dnc-disembunyikan');
  $('dnc-info-lomba-m3').textContent = 'Pilih atau buat jadwal lomba terlebih dahulu.';
  const wadahTimer = $('dnc-wadah-timer-sesi');
  if (wadahTimer) {
    wadahTimer.classList.remove('dnc-sesi-tunggal');
    wadahTimer.innerHTML = '<div class="dnc-kartu"><p class="dnc-tabel-kosong">Belum ada jadwal lomba yang dipilih.</p></div>';
  }
  if ($('dnc-info-jendela-s1')) $('dnc-info-jendela-s1').classList.add('dnc-disembunyikan');
  if ($('dnc-tangkapan-sesi-auto-info')) {
    $('dnc-tangkapan-sesi-auto-info').className = 'dnc-auto-field-hint';
    $('dnc-tangkapan-sesi-auto-info').innerHTML = '<span>Mengikuti sesi timer yang sedang berjalan.</span>';
  }
  if ($('dnc-tangkapan-kategori-auto-info')) {
    $('dnc-tangkapan-kategori-auto-info').className = 'dnc-auto-field-hint';
    $('dnc-tangkapan-kategori-auto-info').innerHTML = '<span>Otomatis menyesuaikan fase waktu berjalan (Polos / Induk C1 / Induk C2 / SS / Induk Bintang / Induk Ekstra).</span>';
  }
  const wadahRiwayat = $('dnc-wadah-riwayat-sesi');
  if (wadahRiwayat) {
    wadahRiwayat.innerHTML = '<div class="dnc-pembungkus-tabel"><table class="dnc-tabel"><tbody id="dnc-tabel-tangkapan"><tr><td colspan="10" class="dnc-tabel-kosong">Belum ada jadwal lomba yang dipilih.</td></tr></tbody></table></div>';
  } else {
    renderTabelDnc('dnc-tabel-tangkapan', ['Waktu', 'Sesi', 'Jenis / Status', 'Kategori', 'Pemancing', 'Blok', 'Lapak', 'Berat (kg)', 'Poin Event', 'Aksi'], []);
  }
  renderNominasiTotalM3();
  $('dnc-wadah-rekap-semua-sesi').innerHTML = '<p class="dnc-tabel-kosong">Belum ada jadwal lomba yang dipilih.</p>';
}

async function muatDetailLombaM3(lombaId) {
  const lombaBerubah = stateMemori.lombaAktifM3 !== lombaId;
  stateMemori.lombaAktifM3 = lombaId;
  if (lombaBerubah) {
    stateMemori.overrideManualSesiForm = false;
    stateMemori.overrideManualKategoriForm = false;
    stateMemori.terpilihTangkapan.clear();
  }
  if (!lombaId) {
    renderM3Kosong();
    return;
  }

  const lomba = stateMemori.jadwal.find(j => j.id === lombaId);
  const [sesiKat, tangkapan, daftarLomba] = await Promise.all([
    dbList(COLLECTIONS.SESI_KATEGORI, { whereEq: { lombaId }, limit: 30 }),
    dbList(COLLECTIONS.TANGKAPAN, { whereEq: { lombaId }, limit: 300 }),
    dbList(COLLECTIONS.PENDAFTARAN, { whereEq: { lombaId }, limit: 250 })
  ]);

  stateMemori.sesiKategori = sesiKat;
  stateMemori.tangkapan = tangkapan;
  stateMemori.pendaftaranM3 = daftarLomba;
  bersihkanPilihanUsangTangkapan();
  perbaruiKontrolHapusM3();

  const strukturSesiLomba = dapatkanStrukturSesiLomba(lomba);
  const labelSesiLomba = dapatkanLabelSesiLomba(lomba);

  if (lomba) {
    const sr = dapatkanSeriesUntukLomba(lomba);
    const bb = dapatkanBobotPoinEvent(lomba, sr);
    const infoEvent = lomba.jenisLomba === 'Event Khusus'
      ? `Event Khusus${sr ? ` (${sr.namaSeries})` : ''} • Poin Induk 1: ${formatPoin(bb.poinInduk1)} / Induk 2: ${formatPoin(bb.poinInduk2)} / Induk 3: ${formatPoin(bb.poinInduk3)} / Total Berat: ${formatPoin(bb.poinTotalBerat)}`
      : 'Lomba Reguler (tanpa akumulasi poin Series Event)';
    $('dnc-info-lomba-m3').innerHTML = `<strong>${esc(lomba.namaLomba)}</strong> <span class="dnc-badge ${kelasBadgeSesiLomba(lomba.sesiLomba)}" style="vertical-align:middle;margin:0 4px;">${esc(labelSesiLomba)}</span> (${esc(formatTanggal(lomba.tanggalLomba))}) • ${esc(infoEvent)}`;
    $('dnc-cetak-judul-juara').innerHTML = `<h2 style="margin:0;">Hasil Juara: ${esc(lomba.namaLomba)} (${esc(labelSesiLomba)})</h2><p style="margin:4px 0 0;">Tanggal: ${esc(formatTanggal(lomba.tanggalLomba))} | Status: ${esc(lomba.statusLomba)}</p>`;
  }

  sinkronSelectSesiLomba('dnc-tangkapan-sesi', strukturSesiLomba, { sertakanSemua: false });
  sinkronSelectSesiLomba('dnc-filter-tangkapan-sesi', strukturSesiLomba, { sertakanSemua: true, labelSemua: 'Semua Sesi', kunciJikaTunggal: true });
  sinkronSelectSesiLomba('dnc-juara-sesi', strukturSesiLomba, { sertakanSemua: false });
  sinkronSelectSesiLomba('dnc-nominasi-filter-sesi', strukturSesiLomba, { sertakanSemua: false, tampilkanDurasi: true });

  sinkronSelectKategori('dnc-tangkapan-sesi', 'dnc-tangkapan-kategori', { sertakanPolos: true });
  sinkronSelectKategori('dnc-juara-sesi', 'dnc-juara-kategori');
  perbaruiTombolSuaraTimer();
  renderTimerSesiM3();
  sinkronkanBaselineFaseTimer();
  sinkronFormTangkapanOtomatis();
  isiSelectPemancingM3();
  renderPreviewPoinTangkapan();
  renderBannerJendelaSesi1();
  renderTabelTangkapanM3();
  renderPapanJuaraM3();
  aktifkanIntervalTimerM3();
}

function hitungSisaDetikTimer(sk) {
  if (!sk) return 0;
  if (sk.statusKategori === 'Berjalan' && sk.waktuSelesaiTarget) {
    const targetMs = keTimestampMs(sk.waktuSelesaiTarget);
    return Math.floor((targetMs - Date.now()) / 1000);
  }
  if (sk.statusKategori === 'Dijeda') {
    if (sk.sisaDetikJeda !== null && sk.sisaDetikJeda !== undefined) {
      return Math.max(0, Math.floor(Number(sk.sisaDetikJeda) || 0));
    }
    return Math.max(0, Math.round(Number(sk.durasiMenit || 0) * 60));
  }
  if (sk.statusKategori === 'Selesai') return 0;
  return Math.max(0, Math.round(Number(sk.durasiMenit || 0) * 60));
}

function dapatkanAudioCtxTimer() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!stateMemori.audioCtxTimer) {
      stateMemori.audioCtxTimer = new Ctx();
    }
    if (stateMemori.audioCtxTimer.state === 'suspended') {
      stateMemori.audioCtxTimer.resume().catch(() => {});
    }
    return stateMemori.audioCtxTimer;
  } catch (_) {
    return null;
  }
}

function bukaKunciAudioTimer() {
  dapatkanAudioCtxTimer();
}

function perbaruiTombolSuaraTimer() {
  const btn = $('dnc-btn-toggle-suara-timer');
  if (!btn) return;
  const aktif = Boolean(stateMemori.suaraTimerAktif);
  btn.classList.toggle('dnc-audio-aktif', aktif);
  btn.classList.toggle('dnc-audio-bisu', !aktif);
  btn.setAttribute('aria-pressed', aktif ? 'true' : 'false');
  btn.innerHTML = aktif
    ? '<svg class="dnc-ikon dnc-ikon-kecil"><use href="#icon-volume"></use></svg><span>Suara Aktif</span>'
    : '<svg class="dnc-ikon dnc-ikon-kecil"><use href="#icon-volume-x"></use></svg><span>Suara Bisu</span>';
}

function toggleSuaraTimer() {
  stateMemori.suaraTimerAktif = !stateMemori.suaraTimerAktif;
  try {
    localStorage.setItem('dnc_suara_timer_aktif', stateMemori.suaraTimerAktif ? '1' : '0');
  } catch (_) {}
  perbaruiTombolSuaraTimer();
  if (stateMemori.suaraTimerAktif) {
    bukaKunciAudioTimer();
    putarBelNotifikasi('mulai');
    tampilkanToast('Notifikasi suara perpindahan kategori diaktifkan.');
  } else {
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (_) {}
    tampilkanToast('Notifikasi suara dibisukan (notifikasi visual tetap aktif).', 'info');
  }
}

function putarBelNotifikasi(jenis = 'pindah') {
  if (!stateMemori.suaraTimerAktif) return;
  const ctx = dapatkanAudioCtxTimer();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + 0.02;
    let pola = [
      { freq: 587.33, offset: 0.0, dur: 0.16, vol: 0.22 },
      { freq: 783.99, offset: 0.16, dur: 0.18, vol: 0.24 },
      { freq: 1046.5, offset: 0.34, dur: 0.34, vol: 0.26 }
    ];
    if (jenis === 'mulai') {
      pola = [
        { freq: 523.25, offset: 0.0, dur: 0.15, vol: 0.2 },
        { freq: 783.99, offset: 0.16, dur: 0.28, vol: 0.24 }
      ];
    } else if (jenis === 'selesai') {
      pola = [
        { freq: 880.0, offset: 0.0, dur: 0.18, vol: 0.24 },
        { freq: 659.25, offset: 0.2, dur: 0.18, vol: 0.24 },
        { freq: 523.25, offset: 0.4, dur: 0.35, vol: 0.26 },
        { freq: 880.0, offset: 0.82, dur: 0.18, vol: 0.22 },
        { freq: 523.25, offset: 1.02, dur: 0.4, vol: 0.24 }
      ];
    }
    pola.forEach(n => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.freq, now + n.offset);
      gain.gain.setValueAtTime(0.0001, now + n.offset);
      gain.gain.linearRampToValueAtTime(n.vol, now + n.offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.offset + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.offset);
      osc.stop(now + n.offset + n.dur + 0.03);
    });
  } catch (_) {}
}

function ucapkanPengumumanTimer(teks) {
  if (!stateMemori.suaraTimerAktif || !teks) return;
  try {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(String(teks));
    utt.lang = 'id-ID';
    utt.rate = 0.96;
    utt.pitch = 1.0;
    utt.volume = 1.0;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const idVoice = voices.find(v => /^id(-|_|$)/i.test(v.lang || ''));
    if (idVoice) utt.voice = idVoice;
    window.speechSynthesis.speak(utt);
  } catch (_) {}
}

function tampilkanBannerNotifKategori(judul, pesan, opsi = {}) {
  const banner = $('dnc-banner-notif-kategori');
  const judulEl = $('dnc-banner-notif-judul');
  const pesanEl = $('dnc-banner-notif-pesan');
  if (!banner || !judulEl || !pesanEl) return;
  judulEl.textContent = judul || 'Perpindahan Kategori';
  pesanEl.textContent = pesan || '';
  banner.classList.toggle('selesai-sesi', Boolean(opsi.selesaiSesi));
  banner.classList.add('muncul');
}

function tutupBannerNotifKategori() {
  const banner = $('dnc-banner-notif-kategori');
  if (!banner) return;
  banner.classList.remove('muncul', 'selesai-sesi');
}

function picuNotifikasiPerpindahanTimer({ judul, pesan, teksSuara, jenisBel = 'pindah', selesaiSesi = false }) {
  tampilkanBannerNotifKategori(judul, pesan, { selesaiSesi });
  tampilkanToast(`${judul} — ${pesan}`, selesaiSesi ? 'sukses' : 'info');
  if (stateMemori.suaraTimerAktif) {
    putarBelNotifikasi(jenisBel);
    const delayMs = jenisBel === 'selesai' ? 1450 : 580;
    setTimeout(() => ucapkanPengumumanTimer(teksSuara || `${judul}. ${pesan}`), delayMs);
  }
}

function ujiSuaraNotifikasiTimer() {
  bukaKunciAudioTimer();
  const sebelumnyaBisu = !stateMemori.suaraTimerAktif;
  if (sebelumnyaBisu) {
    stateMemori.suaraTimerAktif = true;
    try { localStorage.setItem('dnc_suara_timer_aktif', '1'); } catch (_) {}
    perbaruiTombolSuaraTimer();
  }
  picuNotifikasiPerpindahanTimer({
    judul: 'Tes Notifikasi & Suara Timer',
    pesan: 'Bel peringatan dan pengumuman suara perpindahan kategori berfungsi normal.',
    teksSuara: 'Tes suara aktif. Pengumuman perpindahan kategori lomba pemancingan siap digunakan.',
    jenisBel: 'pindah',
    selesaiSesi: false
  });
}

function dapatkanAturanJendelaKategori(sesiKe, kategori, sk) {
  const sesiNorm = normalisasiNamaSesi(sesiKe);
  const aturanBase = ATURAN_JENDELA_SESI[sesiNorm]?.[kategori] || null;
  const modeJendela = sk?.aturanModeJendela === 'awal'
    ? 'awal'
    : (aturanBase?.modeJendela === 'awal' ? 'awal' : 'akhir');
  const pakaiDefaultBaruMingguan = apakahSesiMingguanTerpisah(sesiNorm) && aturanBase && !sk?.aturanModeJendela;
  const menitAturan = (!pakaiDefaultBaruMingguan && Number(sk?.aturanMulaiAkhirMenit || 0) > 0)
    ? Number(sk.aturanMulaiAkhirMenit)
    : (aturanBase ? aturanBase.durasiMenit : 0);
  if (!(menitAturan > 0)) return null;
  const kataArah = modeJendela === 'awal' ? 'pertama' : 'terakhir';
  const label = aturanBase && aturanBase.durasiMenit === menitAturan && (aturanBase.modeJendela || 'akhir') === modeJendela
    ? aturanBase.label
    : `${formatLabelDurasi(menitAturan)} ${kataArah} ${sesiNorm}`;
  return { durasiMenit: menitAturan, modeJendela, label };
}

function dapatkanDaftarSkSesi(sesiKe) {
  const sesiDef = STRUKTUR_SESI_STANDAR.find(s => s.sesiKe === sesiKe);
  const daftar = stateMemori.sesiKategori.filter(x => x.sesiKe === sesiKe);
  if (!sesiDef) return daftar;
  return sesiDef.kategoriList
    .map(kat => daftar.find(x => x.kategori === kat))
    .filter(Boolean);
}

function dapatkanMasterTimerSesi(sesiKe) {
  const sesiDef = STRUKTUR_SESI_STANDAR.find(s => s.sesiKe === sesiKe);
  const docs = dapatkanDaftarSkSesi(sesiKe);
  const cfg = dapatkanPengaturanDefault();
  const defaultDur = sesiDef ? Number(cfg[sesiDef.kunciDurasi] || sesiDef.durasiDefaultMenit || 120) : 120;

  if (docs.length === 0) {
    return {
      sesiKe,
      sesiDef,
      docs: [],
      masterSk: null,
      statusKategori: 'Belum Mulai',
      durasiMenit: defaultDur,
      sisaDetik: Math.round(defaultDur * 60),
      waktuMulai: null,
      waktuSelesaiTarget: null,
      persenProgres: 0
    };
  }

  const running = docs.find(d => d.statusKategori === 'Berjalan' && d.waktuSelesaiTarget);
  const paused = docs.find(d => d.statusKategori === 'Dijeda');
  const done = docs.every(d => d.statusKategori === 'Selesai') ? docs[0] : null;
  const masterSk = running || paused || done || docs[0];

  const semuaDurasi = docs.map(d => Number(d.durasiMenit || 0)).filter(n => n > 0);
  const durasiUniform = semuaDurasi.length > 0 && semuaDurasi.every(n => Math.abs(n - semuaDurasi[0]) < 0.01);
  const durasiMenit = running || paused
    ? Number(masterSk.durasiMenit || defaultDur)
    : (durasiUniform ? semuaDurasi[0] : Math.max(defaultDur, ...semuaDurasi));

  let sisaDetik = hitungSisaDetikTimer(masterSk);
  if (masterSk.statusKategori === 'Belum Mulai' && !durasiUniform) {
    sisaDetik = Math.round(durasiMenit * 60);
  }

  const totalDetik = Math.max(1, Math.round(durasiMenit * 60));
  let persenProgres = 0;
  if (masterSk.statusKategori === 'Selesai') {
    persenProgres = 100;
  } else if (masterSk.statusKategori === 'Berjalan' || masterSk.statusKategori === 'Dijeda') {
    persenProgres = Math.min(100, Math.max(0, Math.round(((totalDetik - Math.max(0, sisaDetik)) / totalDetik) * 100)));
  }

  return {
    sesiKe,
    sesiDef,
    docs,
    masterSk,
    statusKategori: masterSk.statusKategori || 'Belum Mulai',
    durasiMenit,
    sisaDetik,
    waktuMulai: masterSk.waktuMulai || null,
    waktuSelesaiTarget: masterSk.waktuSelesaiTarget || null,
    persenProgres
  };
}

function evaluasiJendelaKategoriSesi(sesiKe, kategori, masterInfo, sk) {
  const aturan = dapatkanAturanJendelaKategori(sesiKe, kategori, sk);
  if (!aturan) return null;
  const batasDetik = Math.round(aturan.durasiMenit * 60);
  const statusSesi = masterInfo ? masterInfo.statusKategori : 'Belum Mulai';
  const durasiTotalDetik = Math.max(
    batasDetik,
    Math.round(Number(masterInfo?.durasiMenit || 0) * 60) || dapatkanDurasiTotalDetikSesi(sesiKe, masterInfo?.docs || null)
  );
  const sisaDetik = masterInfo ? masterInfo.sisaDetik : durasiTotalDetik;
  const isModeAwal = aturan.modeJendela === 'awal';
  const batasTutupAwalDetik = isModeAwal ? Math.max(0, durasiTotalDetik - batasDetik) : 0;

  if (statusSesi === 'Berjalan') {
    if (sisaDetik <= 0) {
      return {
        kelas: 'lewat',
        teks: `Jendela ${aturan.label} selesai`,
        teksStatus: 'Selesai',
        bannerKelas: 'peringatan',
        status: 'lewat',
        sisaFaseDetik: 0,
        aturan
      };
    }
    if (isModeAwal) {
      if (sisaDetik > batasTutupAwalDetik) {
        const sisaFase = sisaDetik - batasTutupAwalDetik;
        return {
          kelas: 'aktif',
          teks: `Jendela Aktif · ${aturan.label}`,
          teksStatus: `AKTIF · ${formatCountdown(sisaFase)}`,
          bannerKelas: 'sukses',
          status: 'aktif',
          sisaFaseDetik: sisaFase,
          aturan
        };
      }
      return {
        kelas: 'lewat',
        teks: `Jendela ${aturan.label} selesai`,
        teksStatus: 'Selesai',
        bannerKelas: '',
        status: 'lewat',
        sisaFaseDetik: 0,
        aturan
      };
    }
    if (sisaDetik > batasDetik) {
      const tunggu = formatCountdown(sisaDetik - batasDetik);
      return {
        kelas: 'tunggu',
        teks: `Buka ${aturan.label} (${tunggu} lagi)`,
        teksStatus: `Tunggu ${tunggu}`,
        bannerKelas: 'peringatan',
        status: 'tunggu',
        sisaFaseDetik: sisaDetik - batasDetik,
        aturan
      };
    }
    return {
      kelas: 'aktif',
      teks: `Jendela Aktif · ${aturan.label}`,
      teksStatus: `AKTIF · ${formatCountdown(sisaDetik)}`,
      bannerKelas: 'sukses',
      status: 'aktif',
      sisaFaseDetik: sisaDetik,
      aturan
    };
  }
  if (statusSesi === 'Dijeda') {
    if (sisaDetik <= 0) {
      return {
        kelas: 'lewat',
        teks: 'Dijeda · Waktu habis',
        teksStatus: 'Waktu Habis',
        bannerKelas: 'peringatan',
        status: 'lewat',
        sisaFaseDetik: 0,
        aturan
      };
    }
    if (isModeAwal) {
      const masihAktif = sisaDetik > batasTutupAwalDetik;
      return {
        kelas: masihAktif ? 'tunggu' : 'lewat',
        teks: `Dijeda · Aturan ${aturan.label}`,
        teksStatus: masihAktif ? 'Dijeda · Aktif' : 'Selesai',
        bannerKelas: 'peringatan',
        status: masihAktif ? 'jeda' : 'lewat',
        sisaFaseDetik: masihAktif ? (sisaDetik - batasTutupAwalDetik) : 0,
        aturan
      };
    }
    const sudahMasuk = sisaDetik <= batasDetik;
    return {
      kelas: 'tunggu',
      teks: `Dijeda · Aturan ${aturan.label}`,
      teksStatus: sudahMasuk ? `Dijeda · Aktif` : `Dijeda · Tunggu`,
      bannerKelas: 'peringatan',
      status: 'jeda',
      sisaFaseDetik: sudahMasuk ? sisaDetik : (sisaDetik - batasDetik),
      aturan
    };
  }
  if (statusSesi === 'Selesai') {
    return {
      kelas: 'lewat',
      teks: `Ditutup · ${aturan.label}`,
      teksStatus: 'Ditutup',
      bannerKelas: 'peringatan',
      status: 'lewat',
      sisaFaseDetik: 0,
      aturan
    };
  }
  return {
    kelas: '',
    teks: `Aturan: ${aturan.label} (${aturan.durasiMenit} mnt)`,
    teksStatus: 'Belum Mulai',
    bannerKelas: '',
    status: 'belum',
    sisaFaseDetik: batasDetik,
    aturan
  };
}

function evaluasiJendelaSesi1(sk, sisaDetik) {
  if (!sk) return null;
  const master = dapatkanMasterTimerSesi(sk.sesiKe);
  const info = {
    statusKategori: master.statusKategori,
    sisaDetik: typeof sisaDetik === 'number' ? sisaDetik : master.sisaDetik
  };
  return evaluasiJendelaKategoriSesi(sk.sesiKe, sk.kategori, info, sk);
}

function evaluasiStatusJendelaSesi1(sk, sisaDetik) {
  return evaluasiJendelaSesi1(sk, sisaDetik);
}

function hitungBatasJendelaTerbesarDetik(sesiKe, masterInfo) {
  const daftarKat = kategoriTersediaUntukSesi(sesiKe);
  const docs = masterInfo?.docs || [];
  let maxMenit = 0;
  for (const kat of daftarKat) {
    const sk = docs.find(x => x.kategori === kat) || null;
    const aturan = dapatkanAturanJendelaKategori(sesiKe, kat, sk);
    if (aturan && aturan.durasiMenit > maxMenit) maxMenit = aturan.durasiMenit;
  }
  return Math.round(maxMenit * 60);
}

function evaluasiFasePolosSesi(sesiKe, masterInfo) {
  const daftarKat = kategoriTersediaUntukSesi(sesiKe);
  const docs = masterInfo?.docs || [];
  const adaFaseAwal = daftarKat.some(kat => {
    const sk = docs.find(x => x.kategori === kat) || null;
    const aturan = dapatkanAturanJendelaKategori(sesiKe, kat, sk);
    return aturan && aturan.modeJendela === 'awal';
  });
  if (adaFaseAwal) return null;

  const durasiTotalDetik = Math.max(0, Math.round(Number(masterInfo?.durasiMenit || 0) * 60));
  const batasMulaiKatDetik = hitungBatasJendelaTerbesarDetik(sesiKe, masterInfo);
  const polosDetik = Math.max(0, durasiTotalDetik - batasMulaiKatDetik);
  if (polosDetik <= 0) return null;

  const polosMenit = Number((polosDetik / 60).toFixed(2));
  const labelDurPolos = Math.abs(polosMenit - Math.round(polosMenit)) < 0.01
    ? formatLabelDurasiRingkas(Math.round(polosMenit)).toLowerCase()
    : formatLabelDurasi(polosMenit);
  const aturan = {
    durasiMenit: polosMenit,
    label: `${labelDurPolos} awal ${sesiKe}`,
    labelPendek: `${labelDurPolos} awal`,
    batasMulaiKatDetik
  };
  const statusSesi = masterInfo ? masterInfo.statusKategori : 'Belum Mulai';
  const sisaDetik = masterInfo ? masterInfo.sisaDetik : durasiTotalDetik;

  if (statusSesi === 'Berjalan') {
    if (sisaDetik <= 0) {
      return {
        kelas: 'polos lewat',
        teks: `Polos selesai (${aturan.label})`,
        teksStatus: 'Selesai',
        bannerKelas: 'peringatan',
        status: 'lewat',
        aturan
      };
    }
    if (sisaDetik > batasMulaiKatDetik) {
      const sisaFase = sisaDetik - batasMulaiKatDetik;
      return {
        kelas: 'polos aktif',
        teks: `Fase Polos Aktif · ${aturan.label}`,
        teksStatus: `AKTIF · ${formatCountdown(sisaFase)}`,
        bannerKelas: '',
        status: 'aktif',
        aturan
      };
    }
    return {
      kelas: 'polos lewat',
      teks: `Polos selesai (${aturan.label})`,
      teksStatus: 'Selesai',
      bannerKelas: '',
      status: 'lewat',
      aturan
    };
  }
  if (statusSesi === 'Dijeda') {
    if (sisaDetik <= 0) {
      return {
        kelas: 'polos lewat',
        teks: 'Dijeda · Waktu habis',
        teksStatus: 'Waktu Habis',
        bannerKelas: 'peringatan',
        status: 'lewat',
        aturan
      };
    }
    const masihPolos = sisaDetik > batasMulaiKatDetik;
    return {
      kelas: masihPolos ? 'polos aktif' : 'polos lewat',
      teks: `Dijeda · ${aturan.label}`,
      teksStatus: masihPolos ? 'Dijeda · Aktif' : 'Selesai',
      bannerKelas: 'peringatan',
      status: 'jeda',
      aturan
    };
  }
  if (statusSesi === 'Selesai') {
    return {
      kelas: 'polos lewat',
      teks: `Ditutup · ${aturan.label}`,
      teksStatus: 'Ditutup',
      bannerKelas: 'peringatan',
      status: 'lewat',
      aturan
    };
  }
  return {
    kelas: 'polos',
    teks: `Aturan: ${aturan.label} (Induk 1–3 saja)`,
    teksStatus: 'Belum Mulai',
    bannerKelas: '',
    status: 'belum',
    aturan
  };
}

function daftarFaseTerurutSesi(sesiDef, master) {
  const katFases = sesiDef.kategoriList
    .map(kat => {
      const sk = master.docs.find(x => x.kategori === kat) || null;
      const ev = evaluasiJendelaKategoriSesi(sesiDef.sesiKe, kat, master, sk);
      return { kat, sk, ev, isPolos: false };
    })
    .sort((a, b) => {
      const aAwal = a.ev?.aturan?.modeJendela === 'awal' ? 0 : 1;
      const bAwal = b.ev?.aturan?.modeJendela === 'awal' ? 0 : 1;
      if (aAwal !== bAwal) return aAwal - bAwal;
      if (aAwal === 0) return (a.ev?.aturan?.durasiMenit || 0) - (b.ev?.aturan?.durasiMenit || 0);
      return (b.ev?.aturan?.durasiMenit || 0) - (a.ev?.aturan?.durasiMenit || 0);
    });

  const evPolos = evaluasiFasePolosSesi(sesiDef.sesiKe, master);
  if (evPolos) {
    return [{ kat: KATEGORI_POLOS, sk: null, ev: evPolos, isPolos: true }, ...katFases];
  }
  return katFases;
}

function teksRingkasFaseAktifSesi(sesiDef, master, faseList) {
  if (master.statusKategori === 'Belum Mulai') {
    const punyaPolos = faseList.some(f => f.isPolos || f.kat === KATEGORI_POLOS);
    return punyaPolos
      ? 'Siap dijalankan — klik Mulai untuk menjalankan fase Polos & kategori otomatis.'
      : 'Siap dijalankan — klik Mulai untuk menjalankan timer & kategori otomatis.';
  }
  if (master.statusKategori === 'Selesai') {
    return `${sesiDef.sesiKe} telah ditandai selesai.`;
  }
  if (master.statusKategori === 'Berjalan' && master.sisaDetik <= 0) {
    return `Waktu ${sesiDef.sesiKe} telah habis. Silakan klik Selesai atau Reset.`;
  }
  const faseKategori = faseList.filter(f => !f.isPolos && f.kat !== KATEGORI_POLOS);
  const aktifList = faseKategori.filter(f => f.ev && f.ev.status === 'aktif');
  const tungguList = faseKategori.filter(f => f.ev && f.ev.status === 'tunggu');
  if (master.statusKategori === 'Dijeda') {
    const durTotalDetik = Math.max(0, Math.round(Number(master.durasiMenit || 0) * 60));
    const masukJeda = faseKategori.filter(f => {
      if (!f.ev) return false;
      const batas = Math.round(f.ev.aturan.durasiMenit * 60);
      if (f.ev.aturan.modeJendela === 'awal') {
        return master.sisaDetik > Math.max(0, durTotalDetik - batas);
      }
      return master.sisaDetik <= batas;
    });
    if (masukJeda.length > 0) {
      return `Dijeda saat kategori aktif: ${masukJeda.map(x => x.kat).join(', ')}.`;
    }
    return `Dijeda pada fase Polos (Induk 1–3 saja) ${sesiDef.sesiKe}.`;
  }
  if (aktifList.length > 0) {
    const berikutnya = tungguList[0];
    const infoNext = berikutnya
      ? ` • Berikutnya: ${berikutnya.kat} (${formatCountdown(Math.max(0, master.sisaDetik - berikutnya.ev.aturan.durasiMenit * 60))})`
      : '';
    return `Kategori Aktif: ${aktifList.map(x => x.kat).join(', ')}${infoNext}`;
  }
  if (tungguList.length > 0) {
    const pertama = tungguList[0];
    const sisaTunggu = formatCountdown(Math.max(0, master.sisaDetik - pertama.ev.aturan.durasiMenit * 60));
    return `Fase Polos Aktif (Induk 1–3 saja) • ${pertama.kat} dibuka dalam ${sisaTunggu}`;
  }
  return `${sesiDef.sesiKe} sedang berjalan.`;
}

function deteksiSesiOtomatisAktif() {
  const lombaAktif = stateMemori.jadwal.find(j => j.id === stateMemori.lombaAktifM3) || null;
  const daftarSesi = dapatkanStrukturSesiLomba(lombaAktif);
  const semuaMaster = daftarSesi.map(s => ({
    sesiKe: s.sesiKe,
    master: dapatkanMasterTimerSesi(s.sesiKe)
  }));

  const berjalan = semuaMaster.find(x => x.master.statusKategori === 'Berjalan' && x.master.sisaDetik > 0);
  if (berjalan) return { ...berjalan, mode: 'berjalan' };

  const dijeda = semuaMaster.find(x => x.master.statusKategori === 'Dijeda' && x.master.sisaDetik > 0);
  if (dijeda) return { ...dijeda, mode: 'jeda' };

  const habis = semuaMaster.find(x => x.master.statusKategori === 'Berjalan' && x.master.sisaDetik <= 0);
  if (habis) return { ...habis, mode: 'habis' };

  const belum = semuaMaster.find(x => x.master.statusKategori === 'Belum Mulai');
  if (belum) return { ...belum, mode: 'belum' };

  const pertama = semuaMaster[0] || { sesiKe: 'Sesi 1', master: dapatkanMasterTimerSesi('Sesi 1') };
  return { ...pertama, mode: pertama.master.statusKategori === 'Selesai' ? 'selesai' : 'belum' };
}

function deteksiKategoriOtomatisSesi(sesiKe, masterInfo) {
  const master = masterInfo || dapatkanMasterTimerSesi(sesiKe);
  const evPolos = evaluasiFasePolosSesi(sesiKe, master);
  const daftarKat = kategoriTersediaUntukSesi(sesiKe);
  const katInfo = daftarKat.map(kat => {
    const sk = master.docs.find(x => x.kategori === kat) || null;
    return { kat, ev: evaluasiJendelaKategoriSesi(sesiKe, kat, master, sk) };
  }).filter(x => x.ev);

  if (master.statusKategori === 'Berjalan' && master.sisaDetik > 0) {
    if (evPolos && evPolos.status === 'aktif') {
      return { kategori: KATEGORI_POLOS, mode: 'polos', ev: evPolos, daftarAktif: [] };
    }
    const aktif = katInfo
      .filter(x => x.ev.status === 'aktif')
      .sort((a, b) => a.ev.aturan.durasiMenit - b.ev.aturan.durasiMenit);
    if (aktif.length > 0) {
      return {
        kategori: aktif[0].kat,
        mode: 'aktif',
        ev: aktif[0].ev,
        daftarAktif: aktif.map(x => x.kat)
      };
    }
  }

  if (master.statusKategori === 'Dijeda' && master.sisaDetik > 0) {
    if (evPolos && master.sisaDetik > evPolos.aturan.batasMulaiKatDetik) {
      return { kategori: KATEGORI_POLOS, mode: 'jeda-polos', ev: evPolos, daftarAktif: [] };
    }
    const durTotalDetik = Math.max(0, Math.round(Number(master.durasiMenit || 0) * 60));
    const masukJeda = katInfo
      .filter(x => {
        const batas = Math.round(x.ev.aturan.durasiMenit * 60);
        if (x.ev.aturan.modeJendela === 'awal') {
          return master.sisaDetik > Math.max(0, durTotalDetik - batas);
        }
        return master.sisaDetik <= batas;
      })
      .sort((a, b) => a.ev.aturan.durasiMenit - b.ev.aturan.durasiMenit);
    if (masukJeda.length > 0) {
      return {
        kategori: masukJeda[0].kat,
        mode: 'jeda-kat',
        ev: masukJeda[0].ev,
        daftarAktif: masukJeda.map(x => x.kat)
      };
    }
  }

  if ((master.statusKategori === 'Berjalan' && master.sisaDetik <= 0) || master.statusKategori === 'Selesai') {
    const kandidatAkhir = katInfo.filter(x => x.ev.aturan.modeJendela !== 'awal');
    const sumberAkhir = kandidatAkhir.length > 0 ? kandidatAkhir : katInfo;
    const terakhir = [...sumberAkhir].sort((a, b) => a.ev.aturan.durasiMenit - b.ev.aturan.durasiMenit)[0];
    return {
      kategori: terakhir ? terakhir.kat : (daftarKat[0] || KATEGORI_POLOS),
      mode: master.statusKategori === 'Selesai' ? 'selesai' : 'habis',
      ev: terakhir?.ev || null,
      daftarAktif: []
    };
  }

  if (evPolos) {
    return { kategori: KATEGORI_POLOS, mode: 'belum-polos', ev: evPolos, daftarAktif: [] };
  }
  const katAwalPertama = katInfo.find(x => x.ev.aturan.modeJendela === 'awal') || katInfo[0] || null;
  return { kategori: katAwalPertama ? katAwalPertama.kat : (daftarKat[0] || 'SS'), mode: 'belum', ev: katAwalPertama?.ev || null, daftarAktif: [] };
}

function perbaruiIndikatorAutoFormTangkapan(infoSesiAuto, infoKatAuto, sesiTerpilih, masterTerpilih) {
  const sedangEdit = Boolean($('dnc-tangkapan-id')?.value);
  const chipSesi = document.querySelector('label[for="dnc-tangkapan-sesi"] .dnc-auto-chip');
  const chipKat = document.querySelector('label[for="dnc-tangkapan-kategori"] .dnc-auto-chip');
  const hintSesi = $('dnc-tangkapan-sesi-auto-info');
  const hintKat = $('dnc-tangkapan-kategori-auto-info');
  const katTerpilih = $('dnc-tangkapan-kategori')?.value || infoKatAuto.kategori || KATEGORI_POLOS;

  if (chipSesi) {
    let cls = 'dnc-auto-chip';
    let txt = 'Otomatis';
    if (sedangEdit) {
      cls = 'dnc-auto-chip manual';
      txt = 'Mode Ubah';
    } else if (stateMemori.overrideManualSesiForm) {
      cls = 'dnc-auto-chip manual';
      txt = 'Manual';
    } else if (infoSesiAuto.mode === 'berjalan') {
      cls = 'dnc-auto-chip aktif';
      txt = 'Otomatis';
    }
    if (chipSesi.className !== cls) chipSesi.className = cls;
    if (chipSesi.textContent !== txt) chipSesi.textContent = txt;
  }

  if (chipKat) {
    let cls = 'dnc-auto-chip';
    let txt = 'Otomatis';
    if (sedangEdit) {
      cls = 'dnc-auto-chip manual';
      txt = 'Mode Ubah';
    } else if (stateMemori.overrideManualKategoriForm) {
      cls = 'dnc-auto-chip manual';
      txt = 'Manual';
    } else if (katTerpilih === KATEGORI_POLOS) {
      cls = 'dnc-auto-chip polos';
      txt = 'Otomatis · Polos';
    } else if (infoKatAuto.mode === 'aktif') {
      cls = 'dnc-auto-chip aktif';
      txt = 'Otomatis';
    }
    if (chipKat.className !== cls) chipKat.className = cls;
    if (chipKat.textContent !== txt) chipKat.textContent = txt;
  }

  if (hintSesi) {
    let cls = 'dnc-auto-field-hint';
    let html = '';
    if (sedangEdit) {
      cls = 'dnc-auto-field-hint peringatan';
      html = '<span>Sedang mengubah catatan tangkapan (sinkron otomatis dijeda sementara).</span>';
    } else if (stateMemori.overrideManualSesiForm) {
      cls = 'dnc-auto-field-hint peringatan';
      const infoTimer = infoSesiAuto.mode === 'berjalan'
        ? `Timer aktif saat ini: <strong>${esc(infoSesiAuto.sesiKe)}</strong>.`
        : `Sesi dipilih manual: <strong>${esc(sesiTerpilih)}</strong>.`;
      html = `<span>Pilihan manual · ${infoTimer}</span><button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="reset-auto-sesi-form">Ikuti Otomatis</button>`;
    } else if (infoSesiAuto.mode === 'berjalan') {
      cls = 'dnc-auto-field-hint aktif';
      html = `<span>Sinkron otomatis ke <strong>${esc(infoSesiAuto.sesiKe)}</strong> (sisa <strong class="dnc-tabular">${esc(formatCountdown(infoSesiAuto.master.sisaDetik))}</strong>).</span>`;
    } else if (infoSesiAuto.mode === 'jeda') {
      cls = 'dnc-auto-field-hint peringatan';
      html = `<span>Mengikuti <strong>${esc(infoSesiAuto.sesiKe)}</strong> (timer dijeda · sisa <strong class="dnc-tabular">${esc(formatCountdown(infoSesiAuto.master.sisaDetik))}</strong>).</span>`;
    } else if (infoSesiAuto.mode === 'habis') {
      cls = 'dnc-auto-field-hint peringatan';
      html = `<span>Timer <strong>${esc(infoSesiAuto.sesiKe)}</strong> telah habis. Tandai selesai atau mulai sesi berikutnya.</span>`;
    } else {
      html = `<span>Siap mengikuti timer <strong>${esc(sesiTerpilih)}</strong> saat tombol Mulai diklik.</span>`;
    }
    if (hintSesi.className !== cls) hintSesi.className = cls;
    if (hintSesi.innerHTML !== html) hintSesi.innerHTML = html;
  }

  if (hintKat) {
    let cls = 'dnc-auto-field-hint';
    let html = '';
    if (sedangEdit) {
      cls = 'dnc-auto-field-hint peringatan';
      html = '<span>Kategori dapat diubah manual saat menyunting catatan tangkapan.</span>';
    } else if (stateMemori.overrideManualKategoriForm) {
      cls = 'dnc-auto-field-hint peringatan';
      const labelAuto = infoKatAuto.kategori === KATEGORI_POLOS ? 'Polos (Induk Saja)' : infoKatAuto.kategori;
      html = `<span>Pilihan manual · Fase timer saat ini: <strong>${esc(labelAuto)}</strong>.</span><button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="reset-auto-kat-form">Ikuti Otomatis</button>`;
    } else if (infoKatAuto.mode === 'polos') {
      cls = 'dnc-auto-field-hint polos';
      const sisaPolos = Math.max(0, masterTerpilih.sisaDetik - infoKatAuto.ev.aturan.batasMulaiKatDetik);
      html = `<span>Fase <strong>Polos</strong> aktif (Induk 1–3 saja) · sisa <strong class="dnc-tabular">${esc(formatCountdown(sisaPolos))}</strong> sebelum jendela kategori dibuka.</span>`;
    } else if (infoKatAuto.mode === 'aktif') {
      cls = 'dnc-auto-field-hint aktif';
      const jmlAktif = infoKatAuto.daftarAktif.length > 1
        ? ` (terbuka: ${esc(infoKatAuto.daftarAktif.join(', '))})`
        : '';
      const sisaTampil = infoKatAuto.ev?.aturan?.modeJendela === 'awal'
        ? Number(infoKatAuto.ev.sisaFaseDetik || 0)
        : masterTerpilih.sisaDetik;
      html = `<span>Otomatis ke <strong>${esc(infoKatAuto.kategori)}</strong>${jmlAktif} · sisa <strong class="dnc-tabular">${esc(formatCountdown(sisaTampil))}</strong>.</span>`;
    } else if (infoKatAuto.mode === 'jeda-polos') {
      cls = 'dnc-auto-field-hint peringatan';
      html = `<span>Timer dijeda pada fase <strong>Polos</strong> (Induk 1–3 saja).</span>`;
    } else if (infoKatAuto.mode === 'jeda-kat') {
      cls = 'dnc-auto-field-hint peringatan';
      html = `<span>Timer dijeda pada fase kategori <strong>${esc(infoKatAuto.kategori)}</strong>.</span>`;
    } else if (infoKatAuto.mode === 'belum-polos') {
      cls = 'dnc-auto-field-hint polos';
      html = `<span>Awal ${esc(sesiTerpilih)} dimulai dengan fase <strong>Polos</strong> (${esc(infoKatAuto.ev.aturan.labelPendek)}, Induk 1–3 saja).</span>`;
    } else if (infoKatAuto.mode === 'habis' || infoKatAuto.mode === 'selesai') {
      cls = 'dnc-auto-field-hint peringatan';
      html = `<span>Waktu ${esc(sesiTerpilih)} telah selesai (${esc(infoKatAuto.kategori)}).</span>`;
    } else {
      html = '<span>Otomatis menyesuaikan fase waktu berjalan (Polos / Induk C1 / Induk C2 / SS / Induk Bintang / Induk Ekstra).</span>';
    }
    if (hintKat.className !== cls) hintKat.className = cls;
    if (hintKat.innerHTML !== html) hintKat.innerHTML = html;
  }
}

function sinkronFormTangkapanOtomatis(opsi = {}) {
  if (!stateMemori.lombaAktifM3) return;
  const selSesi = $('dnc-tangkapan-sesi');
  const selKat = $('dnc-tangkapan-kategori');
  if (!selSesi || !selKat) return;

  const sedangEdit = Boolean($('dnc-tangkapan-id')?.value);
  if (opsi.paksa && !sedangEdit) {
    stateMemori.overrideManualSesiForm = false;
    stateMemori.overrideManualKategoriForm = false;
  }

  const infoSesiAuto = deteksiSesiOtomatisAktif();
  if (!sedangEdit && !stateMemori.overrideManualSesiForm && infoSesiAuto.sesiKe) {
    const opsiSesiAda = Array.from(selSesi.options).some(o => o.value === infoSesiAuto.sesiKe);
    if (opsiSesiAda && selSesi.value !== infoSesiAuto.sesiKe) {
      selSesi.value = infoSesiAuto.sesiKe;
      sinkronSelectKategori('dnc-tangkapan-sesi', 'dnc-tangkapan-kategori', { sertakanPolos: true });
      isiSelectPemancingM3(infoSesiAuto.sesiKe);
    }
  }

  const sesiTerpilih = selSesi.value || infoSesiAuto.sesiKe || 'Sesi 1';
  if (!Array.from(selKat.options).some(o => o.value === KATEGORI_POLOS)) {
    sinkronSelectKategori('dnc-tangkapan-sesi', 'dnc-tangkapan-kategori', { sertakanPolos: true });
  }

  const masterTerpilih = dapatkanMasterTimerSesi(sesiTerpilih);
  const infoKatAuto = deteksiKategoriOtomatisSesi(sesiTerpilih, masterTerpilih);

  if (!sedangEdit && !stateMemori.overrideManualKategoriForm && infoKatAuto.kategori) {
    const opsiKatAda = Array.from(selKat.options).some(o => o.value === infoKatAuto.kategori);
    if (opsiKatAda && selKat.value !== infoKatAuto.kategori) {
      selKat.value = infoKatAuto.kategori;
    }
  }

  perbaruiIndikatorAutoFormTangkapan(infoSesiAuto, infoKatAuto, sesiTerpilih, masterTerpilih);
}

function renderBannerJendelaSesi1() {
  const banner = $('dnc-info-jendela-s1');
  if (!banner) return;
  if (!stateMemori.lombaAktifM3) {
    banner.className = 'dnc-info-jendela-banner dnc-disembunyikan';
    banner.innerHTML = '';
    return;
  }
  const sesi = $('dnc-tangkapan-sesi')?.value || 'Sesi 1';
  const kat = $('dnc-tangkapan-kategori')?.value || KATEGORI_POLOS;
  const master = dapatkanMasterTimerSesi(sesi);
  const sisa = master.sisaDetik;

  const katAktifSaatIni = kategoriTersediaUntukSesi(sesi).filter(k => {
    const skK = master.docs.find(x => x.kategori === k) || null;
    const evK = evaluasiJendelaKategoriSesi(sesi, k, master, skK);
    return evK && evK.status === 'aktif';
  });
  const infoKatAktif = katAktifSaatIni.length > 0
    ? ` • Kategori terbuka saat ini: <strong>${esc(katAktifSaatIni.join(', '))}</strong>`
    : '';

  if (kat === KATEGORI_POLOS) {
    const evPolos = evaluasiFasePolosSesi(sesi, master);
    let pesanPolos = '';
    let kelasPolos = '';
    if (!evPolos) {
      pesanPolos = `<strong>Mode Polos (${esc(sesi)}):</strong> Ikan Induk hanya dihitung ke <strong>Juara Induk 1–3</strong> (sisanya otomatis jadi Ikan Titipan ke Korang) dan tidak masuk nominasi kategori${infoKatAktif}.`;
    } else if (evPolos.status === 'aktif') {
      const sisaFase = Math.max(0, sisa - evPolos.aturan.batasMulaiKatDetik);
      pesanPolos = `<strong>Fase ${esc(sesi)} — Polos AKTIF</strong> (${esc(evPolos.aturan.label)}). Ikan Induk masuk hitungan <strong>Juara Induk 1–3</strong> saja (tanpa nominasi kategori). Kategori pertama dibuka dalam <strong class="dnc-tabular">${esc(formatCountdown(sisaFase))}</strong>.`;
    } else if (evPolos.status === 'jeda') {
      kelasPolos = 'peringatan';
      pesanPolos = `<strong>Timer ${esc(sesi)} Sedang Dijeda</strong> (sisa <strong class="dnc-tabular">${esc(formatCountdown(sisa))}</strong>). Fase Polos: ${esc(evPolos.aturan.label)} (Induk 1–3 saja).`;
    } else if (evPolos.status === 'lewat') {
      kelasPolos = evPolos.bannerKelas || '';
      pesanPolos = `<strong>Fase Polos ${esc(sesi)} Selesai</strong> (${esc(evPolos.aturan.label)}). Catatan berkategori <strong>Polos</strong> tetap hanya dihitung ke <strong>Juara Induk 1–3</strong> tanpa masuk nominasi kategori${infoKatAktif}.`;
    } else {
      pesanPolos = `<strong>Aturan ${esc(sesi)} (${esc(formatLabelDurasiRingkas(master.durasiMenit))}):</strong> <strong>${esc(evPolos.aturan.labelPendek)} Polos</strong> (masuk Juara Induk 1–3 saja, tanpa kategori). Timer ${esc(sesi)} belum dimulai.`;
    }
    banner.className = `dnc-info-jendela-banner${kelasPolos ? ' ' + kelasPolos : ''}`;
    banner.innerHTML = pesanPolos;
    return;
  }

  const sk = master.docs.find(x => x.kategori === kat) || null;
  const evalJ = evaluasiJendelaKategoriSesi(sesi, kat, master, sk);
  if (!evalJ) {
    banner.className = 'dnc-info-jendela-banner dnc-disembunyikan';
    banner.innerHTML = '';
    return;
  }

  let pesan = '';
  if (evalJ.status === 'aktif') {
    const sisaTampil = evalJ.aturan.modeJendela === 'awal'
      ? Number(evalJ.sisaFaseDetik || 0)
      : sisa;
    pesan = `<strong>Jendela ${esc(sesi)} — ${esc(kat)} AKTIF</strong> (${esc(evalJ.aturan.label)}). Sisa waktu: <strong class="dnc-tabular">${esc(formatCountdown(sisaTampil))}</strong>${infoKatAktif}.`;
  } else if (evalJ.status === 'tunggu') {
    const tunggu = formatCountdown(Math.max(0, sisa - evalJ.aturan.durasiMenit * 60));
    pesan = `<strong>Belum Masuk Jendela ${esc(sesi)} — ${esc(kat)}:</strong> Berlaku pada <strong>${esc(evalJ.aturan.label)}</strong> (terbuka sekitar <strong class="dnc-tabular">${esc(tunggu)}</strong> lagi). Ikan Induk tetap masuk hitungan <strong>Juara Induk 1–3</strong> durasi penuh ${esc(sesi)}${infoKatAktif}.`;
  } else if (evalJ.status === 'jeda') {
    pesan = `<strong>Timer ${esc(sesi)} Sedang Dijeda</strong> (sisa <strong class="dnc-tabular">${esc(formatCountdown(sisa))}</strong>). Aturan ${esc(kat)}: ${esc(evalJ.aturan.label)}.`;
  } else if (evalJ.status === 'lewat') {
    if (evalJ.aturan.modeJendela === 'awal' && master.statusKategori === 'Berjalan' && sisa > 0) {
      pesan = `<strong>Jendela ${esc(sesi)} — ${esc(kat)} Selesai</strong> (${esc(evalJ.aturan.label)}). Ikan Induk tetap masuk hitungan <strong>Juara Induk 1–3</strong>${infoKatAktif}.`;
    } else {
      pesan = `<strong>Perhatian:</strong> Timer ${esc(sesi)} — ${esc(kat)} (${esc(evalJ.aturan.label)}) telah habis atau ditandai selesai.`;
    }
  } else {
    pesan = `<strong>Aturan ${esc(sesi)} (${esc(formatLabelDurasiRingkas(master.durasiMenit))}):</strong> Induk 1–3 penuh sepanjang sesi · ${esc(kat)} berlaku pada <strong>${esc(evalJ.aturan.label)}</strong>. Timer ${esc(sesi)} belum dimulai.`;
  }

  banner.className = `dnc-info-jendela-banner${evalJ.bannerKelas ? ' ' + evalJ.bannerKelas : ''}`;
  banner.innerHTML = pesan;
}

function renderTimerSesiM3() {
  const wadah = $('dnc-wadah-timer-sesi');
  if (!wadah) return;

  const lombaAktif = stateMemori.jadwal.find(j => j.id === stateMemori.lombaAktifM3) || null;
  const daftarSesi = dapatkanStrukturSesiLomba(lombaAktif);
  wadah.classList.toggle('dnc-sesi-tunggal', daftarSesi.length === 1);

  wadah.innerHTML = daftarSesi.map(sesiDef => {
    const master = dapatkanMasterTimerSesi(sesiDef.sesiKe);
    const faseList = daftarFaseTerurutSesi(sesiDef, master);
    const sisa = master.sisaDetik;
    const seg = formatSegmenCountdown(sisa);

    let cls = '';
    let statusLabel = master.statusKategori || 'Belum Mulai';
    let badgeCls = 'dnc-badge-netral';

    if (master.statusKategori === 'Berjalan') {
      if (sisa <= 0) {
        cls = 'habis';
        statusLabel = 'Waktu Habis';
        badgeCls = 'dnc-badge-peringatan';
      } else {
        cls = 'berjalan';
        badgeCls = 'dnc-badge-primer';
      }
    } else if (master.statusKategori === 'Dijeda') {
      cls = 'jeda';
      statusLabel = 'Dijeda';
      badgeCls = 'dnc-badge-info';
    } else if (master.statusKategori === 'Selesai') {
      cls = 'selesai';
      badgeCls = 'dnc-badge-sukses';
    }

    const labelDur = formatLabelDurasi(master.durasiMenit);
    let infoMulai = `Total Durasi: ${labelDur}`;
    if (master.statusKategori === 'Berjalan' && master.waktuMulai) {
      infoMulai = `Mulai ${formatJam(master.waktuMulai)} • Target Selesai ${formatJam(master.waktuSelesaiTarget)}`;
    } else if (master.statusKategori === 'Dijeda') {
      infoMulai = `Dijeda • Sisa ${formatCountdown(sisa)} dari ${labelDur}`;
    } else if (master.statusKategori === 'Selesai') {
      infoMulai = `Selesai • Total durasi ${labelDur}`;
    }

    const infoFaseAktif = teksRingkasFaseAktifSesi(sesiDef, master, faseList);

    let tombolAksi = '';
    if (master.statusKategori === 'Berjalan') {
      tombolAksi = `
        <button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="jeda-sesi" data-sesi="${esc(sesiDef.sesiKe)}">Jeda</button>
        <button type="button" class="dnc-tombol dnc-tombol-sukses dnc-tombol-kecil" data-action="selesai-sesi" data-sesi="${esc(sesiDef.sesiKe)}">Selesai</button>
        <button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="reset-sesi" data-sesi="${esc(sesiDef.sesiKe)}">Reset</button>`;
    } else if (master.statusKategori === 'Dijeda') {
      tombolAksi = `
        <button type="button" class="dnc-tombol dnc-tombol-primer dnc-tombol-kecil" data-action="lanjut-sesi" data-sesi="${esc(sesiDef.sesiKe)}">Lanjutkan</button>
        <button type="button" class="dnc-tombol dnc-tombol-sukses dnc-tombol-kecil" data-action="selesai-sesi" data-sesi="${esc(sesiDef.sesiKe)}">Selesai</button>
        <button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="reset-sesi" data-sesi="${esc(sesiDef.sesiKe)}">Reset</button>`;
    } else if (master.statusKategori === 'Selesai') {
      tombolAksi = `
        <button type="button" class="dnc-tombol dnc-tombol-primer dnc-tombol-kecil" data-action="mulai-sesi" data-sesi="${esc(sesiDef.sesiKe)}">Mulai Ulang</button>
        <button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="reset-sesi" data-sesi="${esc(sesiDef.sesiKe)}">Reset</button>`;
    } else {
      tombolAksi = `<button type="button" class="dnc-tombol dnc-tombol-primer dnc-tombol-kecil" data-action="mulai-sesi" data-sesi="${esc(sesiDef.sesiKe)}">Mulai ${esc(sesiDef.sesiKe)}</button>`;
    }

    const timelineHtml = faseList.map(({ kat, ev, isPolos }) => {
      const faseCls = ev?.kelas || '';
      const namaFase = isPolos || kat === KATEGORI_POLOS ? 'Polos (Induk 1–3)' : kat;
      const aturanTeks = ev?.aturan?.label || 'Sepanjang sesi';
      const statusFaseTeks = ev?.teksStatus || 'Belum Mulai';
      return `
        <div class="dnc-fase-item ${faseCls}" data-fase-sesi="${esc(sesiDef.sesiKe)}" data-fase-kat="${esc(kat)}">
          <div class="dnc-fase-info">
            <span class="dnc-fase-nama">${esc(namaFase)}</span>
            <span class="dnc-fase-aturan">${esc(aturanTeks)}</span>
          </div>
          <span class="dnc-fase-status" data-fase-status>${esc(statusFaseTeks)}</span>
        </div>`;
    }).join('');

    const pesertaSesi = pendaftaranAktifUntukSesiM3(sesiDef.sesiKe);
    const jumlahLapakTerisi = lapakTerisiUntukSesiM3(sesiDef.sesiKe).size;
    const sisaSlotLapak = Math.max(0, 60 - jumlahLapakTerisi);
    const kelasBadgeSlot = sisaSlotLapak === 0 ? 'penuh' : 'tersedia';
    const tombolPesertaSesi = apakahBolehDataPesertaSesi()
      ? `<button type="button" class="dnc-tombol dnc-tombol-primer dnc-tombol-kecil" data-action="kelola-peserta-sesi" data-sesi="${esc(sesiDef.sesiKe)}">
           <svg class="dnc-ikon dnc-ikon-kecil"><use href="#icon-users"></use></svg>
           <span>Data Pemancing (${pesertaSesi.length})</span>
         </button>`
      : '';

    return `
      <div class="dnc-kartu-sesi" data-kartu-sesi="${esc(sesiDef.sesiKe)}">
        <div class="dnc-sesi-judul">
          <span>${esc(sesiDef.sesiKe)}</span>
          <span class="dnc-badge dnc-badge-info">${esc(labelDur)} · ${sesiDef.kategoriList.length} Kategori</span>
        </div>

        <div class="dnc-sesi-slot-bar">
          <div>
            <strong>Lapak Terisi:</strong>
            <span class="dnc-sesi-slot-badge ${kelasBadgeSlot} dnc-tabular">${jumlahLapakTerisi} / 60</span>
            <span class="dnc-sesi-peserta-meta" style="margin-left:4px;">${sisaSlotLapak > 0 ? `Sisa ${sisaSlotLapak} lapak` : 'Lapak Penuh'}</span>
          </div>
          ${tombolPesertaSesi}
        </div>

        <div class="dnc-sesi-master ${cls}" data-sesi-master="${esc(sesiDef.sesiKe)}">
          <div class="dnc-timer-atas">
            <span class="dnc-timer-kategori">Timer Utama ${esc(sesiDef.sesiKe)}</span>
            <span class="dnc-badge ${badgeCls}" data-sesi-badge>${esc(statusLabel)}</span>
          </div>

          <div class="dnc-timer-segmen">
            <div class="dnc-timer-kotak">
              <strong data-sesi-jam>${esc(seg.jam)}</strong>
              <span class="dnc-timer-satuan">Jam</span>
            </div>
            <span class="dnc-timer-pisah">:</span>
            <div class="dnc-timer-kotak">
              <strong data-sesi-menit>${esc(seg.menit)}</strong>
              <span class="dnc-timer-satuan">Menit</span>
            </div>
            <span class="dnc-timer-pisah">:</span>
            <div class="dnc-timer-kotak">
              <strong data-sesi-detik>${esc(seg.detik)}</strong>
              <span class="dnc-timer-satuan">Detik</span>
            </div>
          </div>

          <div class="dnc-sesi-progres" aria-hidden="true">
            <div class="dnc-sesi-progres-isi" data-sesi-progres style="width:${master.persenProgres}%;"></div>
          </div>

          <div class="dnc-sesi-aktif-info" data-sesi-aktif-info>${esc(infoFaseAktif)}</div>
          <div class="dnc-timer-meta">${esc(infoMulai)}</div>

          <div class="dnc-timer-aksi">
            ${tombolAksi}
            <button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="set-durasi-sesi" data-sesi="${esc(sesiDef.sesiKe)}">Atur Durasi</button>
            ${apakahAdminOwner() && master.docs.length > 0 ? `<button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="hapus-timer-sesi" data-sesi="${esc(sesiDef.sesiKe)}" title="Hapus konfigurasi & status timer ${esc(sesiDef.sesiKe)}">Hapus Timer</button>` : ''}
          </div>
        </div>

        <div class="dnc-sesi-timeline">
          <div class="dnc-sesi-timeline-judul">Timeline Kategori Otomatis</div>
          ${timelineHtml}
        </div>
      </div>`;
  }).join('');
}

function sinkronkanBaselineFaseTimer() {
  const lombaId = stateMemori.lombaAktifM3;
  if (!lombaId) return;
  const lombaAktif = stateMemori.jadwal.find(j => j.id === lombaId) || null;
  for (const sesiDef of dapatkanStrukturSesiLomba(lombaAktif)) {
    const master = dapatkanMasterTimerSesi(sesiDef.sesiKe);
    const sesiKey = `${lombaId}__${sesiDef.sesiKe}__SESI_HABIS`;
    stateMemori.statusFaseSebelumnya[sesiKey] = (master.statusKategori === 'Berjalan' && master.sisaDetik <= 0) ? 'habis' : master.statusKategori;
    const faseList = daftarFaseTerurutSesi(sesiDef, master);
    for (const { kat, ev, isPolos } of faseList) {
      if (isPolos || kat === KATEGORI_POLOS) continue;
      const fKey = `${lombaId}__${sesiDef.sesiKe}__${kat}`;
      stateMemori.statusFaseSebelumnya[fKey] = ev ? ev.status : 'belum';
    }
  }
}

function hapusTrackerNotifSesi(lombaId, sesiKe) {
  const prefix = `${lombaId}__${sesiKe}__`;
  Object.keys(stateMemori.notifTimerTerkirim).forEach(k => {
    if (k.startsWith(prefix)) delete stateMemori.notifTimerTerkirim[k];
  });
  Object.keys(stateMemori.statusFaseSebelumnya).forEach(k => {
    if (k.startsWith(prefix)) delete stateMemori.statusFaseSebelumnya[k];
  });
}

function aktifkanIntervalTimerM3() {
  if (stateMemori.timerIntervalId) {
    clearInterval(stateMemori.timerIntervalId);
    stateMemori.timerIntervalId = null;
  }
  stateMemori.timerIntervalId = setInterval(() => {
    const lombaId = stateMemori.lombaAktifM3;
    if (!lombaId) return;

    let adaBerjalan = false;
    const lombaAktif = stateMemori.jadwal.find(j => j.id === lombaId) || null;
    for (const sesiDef of dapatkanStrukturSesiLomba(lombaAktif)) {
      const master = dapatkanMasterTimerSesi(sesiDef.sesiKe);
      if (master.statusKategori !== 'Berjalan' || !master.waktuSelesaiTarget) continue;
      adaBerjalan = true;

      const sisa = master.sisaDetik;
      const seg = formatSegmenCountdown(sisa);
      const faseList = daftarFaseTerurutSesi(sesiDef, master);

      // Update tampilan DOM jika halaman M3 aktif
      if (stateMemori.menuAktif === 'DNC-M3') {
        const box = document.querySelector(`[data-sesi-master="${sesiDef.sesiKe}"]`);
        if (box) {
          const jamEl = box.querySelector('[data-sesi-jam]');
          const mntEl = box.querySelector('[data-sesi-menit]');
          const dtkEl = box.querySelector('[data-sesi-detik]');
          const badge = box.querySelector('[data-sesi-badge]');
          const prog = box.querySelector('[data-sesi-progres]');
          const infoEl = box.querySelector('[data-sesi-aktif-info]');

          if (jamEl) jamEl.textContent = seg.jam;
          if (mntEl) mntEl.textContent = seg.menit;
          if (dtkEl) dtkEl.textContent = seg.detik;
          if (prog) prog.style.width = `${master.persenProgres}%`;
          if (infoEl) infoEl.textContent = teksRingkasFaseAktifSesi(sesiDef, master, faseList);

          if (sisa <= 0) {
            if (badge) {
              badge.textContent = 'Waktu Habis';
              badge.className = 'dnc-badge dnc-badge-peringatan';
            }
            box.className = 'dnc-sesi-master habis';
          } else {
            if (badge) {
              badge.textContent = 'Berjalan';
              badge.className = 'dnc-badge dnc-badge-primer';
            }
            box.className = 'dnc-sesi-master berjalan';
          }
        }

        const kartu = document.querySelector(`[data-kartu-sesi="${sesiDef.sesiKe}"]`);
        if (kartu) {
          for (const { kat, ev } of faseList) {
            const item = kartu.querySelector(`[data-fase-kat="${kat}"]`);
            if (!item || !ev) continue;
            item.className = `dnc-fase-item ${ev.kelas || ''}`;
            const stEl = item.querySelector('[data-fase-status]');
            if (stEl) stEl.textContent = ev.teksStatus;
          }
        }
      }

      // Deteksi perpindahan kategori otomatis (tunggu/belum -> aktif)
      for (const { kat, ev, isPolos } of faseList) {
        if (!ev || isPolos || kat === KATEGORI_POLOS) continue;
        const fKey = `${lombaId}__${sesiDef.sesiKe}__${kat}`;
        const prev = stateMemori.statusFaseSebelumnya[fKey];
        const notifKey = `${fKey}__${master.waktuMulai || 'run'}`;
        if ((prev === 'tunggu' || prev === 'belum') && ev.status === 'aktif' && !stateMemori.notifTimerTerkirim[notifKey]) {
          stateMemori.notifTimerTerkirim[notifKey] = true;
          const labelDurasi = formatLabelDurasi(ev.aturan.durasiMenit);
          picuNotifikasiPerpindahanTimer({
            judul: `${sesiDef.sesiKe}: Kategori ${kat} Dimulai!`,
            pesan: `Memasuki ${ev.aturan.label}. Penimbangan kategori ${kat} resmi dibuka (sisa ${formatCountdown(sisa)}).`,
            teksSuara: `Perhatian. ${sesiDef.sesiKe} memasuki kategori ${kat}. Sisa waktu ${labelDurasi}. Penimbangan kategori ${kat} resmi dibuka.`,
            jenisBel: 'pindah',
            selesaiSesi: false
          });
        }
        stateMemori.statusFaseSebelumnya[fKey] = ev.status;
      }

      // Deteksi waktu sesi berakhir (sisa <= 0)
      const sesiKey = `${lombaId}__${sesiDef.sesiKe}__SESI_HABIS`;
      const prevSesi = stateMemori.statusFaseSebelumnya[sesiKey];
      const notifSesiKey = `${sesiKey}__${master.waktuMulai || 'run'}`;
      if (prevSesi !== 'habis' && sisa <= 0 && !stateMemori.notifTimerTerkirim[notifSesiKey]) {
        stateMemori.notifTimerTerkirim[notifSesiKey] = true;
        picuNotifikasiPerpindahanTimer({
          judul: `Waktu ${sesiDef.sesiKe} Telah Habis!`,
          pesan: `Seluruh kategori pada ${sesiDef.sesiKe} telah selesai. Silakan tuntaskan penimbangan akhir.`,
          teksSuara: `Perhatian. Waktu ${sesiDef.sesiKe} telah berakhir. Silakan selesaikan penimbangan akhir.`,
          jenisBel: 'selesai',
          selesaiSesi: true
        });
      }
      stateMemori.statusFaseSebelumnya[sesiKey] = sisa <= 0 ? 'habis' : 'Berjalan';
    }

    if (adaBerjalan && stateMemori.menuAktif === 'DNC-M3') {
      sinkronFormTangkapanOtomatis();
      renderBannerJendelaSesi1();
    }
  }, 1000);
}

async function pastikanDokumenSesiAda(sesiKe) {
  const lombaId = stateMemori.lombaAktifM3;
  if (!lombaId) return [];
  const sesiDef = STRUKTUR_SESI_STANDAR.find(s => s.sesiKe === sesiKe);
  if (!sesiDef) return [];
  const cfg = dapatkanPengaturanDefault();
  const durDefault = Number(cfg[sesiDef.kunciDurasi] || sesiDef.durasiDefaultMenit || 120);

  let docs = dapatkanDaftarSkSesi(sesiKe);
  for (const kat of sesiDef.kategoriList) {
    if (!docs.some(d => d.kategori === kat)) {
      const aturanJ = ATURAN_JENDELA_SESI[sesiKe]?.[kat] || null;
      const created = await dbCreate(COLLECTIONS.SESI_KATEGORI, {
        lombaId,
        sesiKe,
        kategori: kat,
        durasiMenit: durDefault,
        aturanMulaiAkhirMenit: aturanJ ? aturanJ.durasiMenit : null,
        aturanModeJendela: aturanJ ? (aturanJ.modeJendela || 'akhir') : 'akhir',
        waktuMulai: null,
        waktuSelesaiTarget: null,
        sisaDetikJeda: null,
        statusKategori: 'Belum Mulai'
      });
      stateMemori.sesiKategori.push(created);
    }
  }
  return dapatkanDaftarSkSesi(sesiKe);
}

async function aksiMulaiSesi(sesiKe) {
  if (!stateMemori.lombaAktifM3) {
    tampilkanToast('Pilih jadwal lomba terlebih dahulu.', 'info');
    return;
  }
  bukaKunciAudioTimer();
  const docs = await pastikanDokumenSesiAda(sesiKe);
  if (docs.length === 0) return;

  const master = dapatkanMasterTimerSesi(sesiKe);
  const durasiMenit = Number(master.durasiMenit || 120);
  const mulai = new Date();
  const target = new Date(mulai.getTime() + durasiMenit * 60000);

  hapusTrackerNotifSesi(stateMemori.lombaAktifM3, sesiKe);

  await Promise.all(docs.map(sk => {
    const aturanJ = dapatkanAturanJendelaKategori(sesiKe, sk.kategori, sk);
    return dbUpdate(COLLECTIONS.SESI_KATEGORI, sk.id, {
      durasiMenit,
      aturanMulaiAkhirMenit: aturanJ ? aturanJ.durasiMenit : null,
      aturanModeJendela: aturanJ ? (aturanJ.modeJendela || 'akhir') : 'akhir',
      waktuMulai: mulai.toISOString(),
      waktuSelesaiTarget: target.toISOString(),
      sisaDetikJeda: null,
      statusKategori: 'Berjalan'
    });
  }));

  stateMemori.overrideManualSesiForm = false;
  stateMemori.overrideManualKategoriForm = false;
  await muatDetailLombaM3(stateMemori.lombaAktifM3);
  const labelDur = formatLabelDurasi(durasiMenit);
  picuNotifikasiPerpindahanTimer({
    judul: `${sesiKe} Dimulai (${labelDur})`,
    pesan: `Timer utama ${sesiKe} berjalan otomatis. Notifikasi akan berbunyi saat setiap kategori terbuka.`,
    teksSuara: `Perhatian. ${sesiKe} dimulai dengan durasi ${labelDur}.`,
    jenisBel: 'mulai',
    selesaiSesi: false
  });
}

async function aksiJedaSesi(sesiKe) {
  const docs = dapatkanDaftarSkSesi(sesiKe);
  if (docs.length === 0) return;
  const master = dapatkanMasterTimerSesi(sesiKe);
  if (master.statusKategori !== 'Berjalan') return;
  const sisa = Math.max(0, master.sisaDetik);

  await Promise.all(docs.map(sk => dbUpdate(COLLECTIONS.SESI_KATEGORI, sk.id, {
    sisaDetikJeda: sisa,
    waktuSelesaiTarget: null,
    statusKategori: 'Dijeda'
  })));
  await muatDetailLombaM3(stateMemori.lombaAktifM3);
  tampilkanToast(`Timer ${sesiKe} dijeda (sisa ${formatCountdown(sisa)}).`, 'info');
}

async function aksiLanjutSesi(sesiKe) {
  bukaKunciAudioTimer();
  const docs = dapatkanDaftarSkSesi(sesiKe);
  if (docs.length === 0) return;
  const master = dapatkanMasterTimerSesi(sesiKe);
  if (master.statusKategori !== 'Dijeda') return;
  const sisa = Math.max(0, master.sisaDetik);
  if (sisa <= 0) {
    tampilkanToast('Sisa waktu sudah habis. Gunakan Reset atau Mulai Ulang.', 'info');
    return;
  }
  const now = new Date();
  const target = new Date(now.getTime() + sisa * 1000);

  await Promise.all(docs.map(sk => dbUpdate(COLLECTIONS.SESI_KATEGORI, sk.id, {
    waktuMulai: sk.waktuMulai || now.toISOString(),
    waktuSelesaiTarget: target.toISOString(),
    sisaDetikJeda: null,
    statusKategori: 'Berjalan'
  })));
  stateMemori.overrideManualSesiForm = false;
  stateMemori.overrideManualKategoriForm = false;
  await muatDetailLombaM3(stateMemori.lombaAktifM3);
  tampilkanToast(`Timer ${sesiKe} dilanjutkan (sisa ${formatCountdown(sisa)}).`);
}

async function aksiResetSesi(sesiKe) {
  const docs = dapatkanDaftarSkSesi(sesiKe);
  if (docs.length === 0) return;
  const master = dapatkanMasterTimerSesi(sesiKe);
  hapusTrackerNotifSesi(stateMemori.lombaAktifM3, sesiKe);

  await Promise.all(docs.map(sk => dbUpdate(COLLECTIONS.SESI_KATEGORI, sk.id, {
    durasiMenit: master.durasiMenit,
    waktuMulai: null,
    waktuSelesaiTarget: null,
    sisaDetikJeda: null,
    statusKategori: 'Belum Mulai'
  })));
  await muatDetailLombaM3(stateMemori.lombaAktifM3);
  tampilkanToast(`Timer ${sesiKe} direset ke ${formatLabelDurasi(master.durasiMenit)}.`, 'info');
}

async function aksiSelesaiSesi(sesiKe) {
  const docs = dapatkanDaftarSkSesi(sesiKe);
  if (docs.length === 0) return;
  await Promise.all(docs.map(sk => dbUpdate(COLLECTIONS.SESI_KATEGORI, sk.id, {
    waktuSelesaiTarget: null,
    sisaDetikJeda: 0,
    statusKategori: 'Selesai'
  })));
  await muatDetailLombaM3(stateMemori.lombaAktifM3);
  tampilkanToast(`${sesiKe} ditandai selesai.`);
}

async function aksiHapusTimerSesi(sesiKe) {
  if (!wajibAdminOwner('menghapus data timer sesi')) return;
  if (!stateMemori.lombaAktifM3) return;
  const docs = stateMemori.sesiKategori.filter(x => x.sesiKe === sesiKe);
  if (docs.length === 0) {
    tampilkanToast(`Data timer ${sesiKe} sudah kosong.`, 'info');
    return;
  }
  bukaKonfirmasi(
    `Hapus Timer ${sesiKe}`,
    `Hapus data konfigurasi & status timer berjalan untuk ${sesiKe}? Catatan penimbangan tidak ikut terhapus; Anda dapat memulai ulang timer kapan saja.`,
    `Hapus Timer ${sesiKe}`,
    async () => {
      hapusTrackerNotifSesi(stateMemori.lombaAktifM3, sesiKe);
      for (const sk of docs) {
        await dbDelete(COLLECTIONS.SESI_KATEGORI, sk.id);
      }
      await muatDetailLombaM3(stateMemori.lombaAktifM3);
      tampilkanToast(`Data timer ${sesiKe} berhasil dihapus.`);
    }
  );
}

async function aksiMulaiTimer(skId) {
  const sk = stateMemori.sesiKategori.find(x => x.id === skId);
  if (sk) return aksiMulaiSesi(sk.sesiKe);
}

async function aksiJedaTimer(skId) {
  const sk = stateMemori.sesiKategori.find(x => x.id === skId);
  if (sk) return aksiJedaSesi(sk.sesiKe);
}

async function aksiLanjutTimer(skId) {
  const sk = stateMemori.sesiKategori.find(x => x.id === skId);
  if (sk) return aksiLanjutSesi(sk.sesiKe);
}

async function aksiResetTimer(skId) {
  const sk = stateMemori.sesiKategori.find(x => x.id === skId);
  if (sk) return aksiResetSesi(sk.sesiKe);
}

async function aksiSelesaiTimer(skId) {
  const sk = stateMemori.sesiKategori.find(x => x.id === skId);
  if (sk) return aksiSelesaiSesi(sk.sesiKe);
}

async function terapkanJadwal3Sesi() {
  if (!stateMemori.lombaAktifM3) {
    tampilkanToast('Pilih jadwal lomba terlebih dahulu.', 'info');
    return;
  }
  const lombaId = stateMemori.lombaAktifM3;
  const lombaAktif = stateMemori.jadwal.find(j => j.id === lombaId) || null;
  const daftarSesi = dapatkanStrukturSesiLomba(lombaAktif);

  for (const sesiDef of daftarSesi) {
    const durSesi = sesiDef.durasiDefaultMenit;
    const master = dapatkanMasterTimerSesi(sesiDef.sesiKe);

    for (const kat of sesiDef.kategoriList) {
      const aturanJ = ATURAN_JENDELA_SESI[sesiDef.sesiKe]?.[kat] || null;
      const menitJendela = aturanJ ? aturanJ.durasiMenit : null;
      const sk = stateMemori.sesiKategori.find(x => x.sesiKe === sesiDef.sesiKe && x.kategori === kat);

      if (sk) {
        const patch = {
          durasiMenit: durSesi,
          aturanMulaiAkhirMenit: menitJendela,
          aturanModeJendela: aturanJ ? (aturanJ.modeJendela || 'akhir') : 'akhir'
        };
        if (master.statusKategori === 'Berjalan' && master.waktuMulai) {
          patch.waktuMulai = master.waktuMulai;
          patch.waktuSelesaiTarget = new Date(keTimestampMs(master.waktuMulai) + durSesi * 60000).toISOString();
          patch.sisaDetikJeda = null;
          patch.statusKategori = 'Berjalan';
        } else if (master.statusKategori === 'Dijeda') {
          patch.sisaDetikJeda = Math.min(Math.max(0, master.sisaDetik), durSesi * 60);
          patch.waktuSelesaiTarget = null;
          patch.statusKategori = 'Dijeda';
        }
        await dbUpdate(COLLECTIONS.SESI_KATEGORI, sk.id, patch);
      } else {
        await dbCreate(COLLECTIONS.SESI_KATEGORI, {
          lombaId,
          sesiKe: sesiDef.sesiKe,
          kategori: kat,
          durasiMenit: durSesi,
          aturanMulaiAkhirMenit: menitJendela,
          aturanModeJendela: aturanJ ? (aturanJ.modeJendela || 'akhir') : 'akhir',
          waktuMulai: master.statusKategori === 'Berjalan' ? master.waktuMulai : null,
          waktuSelesaiTarget: master.statusKategori === 'Berjalan' && master.waktuMulai
            ? new Date(keTimestampMs(master.waktuMulai) + durSesi * 60000).toISOString()
            : null,
          sisaDetikJeda: master.statusKategori === 'Dijeda' ? Math.min(Math.max(0, master.sisaDetik), durSesi * 60) : null,
          statusKategori: master.statusKategori === 'Selesai' ? 'Selesai' : (master.statusKategori || 'Belum Mulai')
        });
      }
    }
  }

  await muatDetailLombaM3(lombaId);
  const msgAturan = daftarSesi.length === 1
    ? `Aturan ${daftarSesi[0].sesiKe} (${formatLabelDurasi(daftarSesi[0].durasiDefaultMenit)}) berhasil diterapkan.`
    : 'Jadwal 3 sesi diterapkan: Sesi 1 (3 jam), Sesi 2 (2 jam), Sesi 3 (2 jam).';
  tampilkanToast(msgAturan);
}

async function terapkanAturanSesi1() {
  return await terapkanJadwal3Sesi();
}

async function aksiTerapkanAturanSesi1() {
  return await terapkanJadwal3Sesi();
}

async function bukaModalDurasiSesi(sesiKe) {
  if (!stateMemori.lombaAktifM3) return;
  const sesiDef = STRUKTUR_SESI_STANDAR.find(s => s.sesiKe === sesiKe);
  if (!sesiDef) return;
  const docs = await pastikanDokumenSesiAda(sesiKe);
  const master = dapatkanMasterTimerSesi(sesiKe);

  const totalDetikAwal = Math.max(0, Math.round(Number(master.durasiMenit || 0) * 60));
  const segDur = formatSegmenCountdown(totalDetikAwal);
  const sedangAktif = master.statusKategori === 'Berjalan' || master.statusKategori === 'Dijeda';
  const sisaDetikAwal = Math.max(0, master.sisaDetik);
  const segSisa = formatSegmenCountdown(sisaDetikAwal);

  const fields = [
    { name: 'durJam', label: `Total Durasi ${sesiKe} — Jam`, type: 'number', required: false, min: 0, step: 1, value: Number(segDur.jam), help: 'Mengatur total durasi sesi untuk semua kategori di dalam sesi ini.' },
    { name: 'durMenit', label: `Total Durasi ${sesiKe} — Menit`, type: 'number', required: false, min: 0, step: 1, value: Number(segDur.menit) },
    { name: 'durDetik', label: `Total Durasi ${sesiKe} — Detik`, type: 'number', required: false, min: 0, step: 1, value: Number(segDur.detik) }
  ];

  if (sedangAktif) {
    fields.push(
      { name: 'sesuaikanSisa', label: `Sesuaikan sisa waktu aktif saat ini (status: ${master.statusKategori})`, type: 'checkbox', value: true, help: 'Jika dicentang, hitungan mundur langsung mengikuti Sisa Jam/Menit/Detik di bawah.' },
      { name: 'sisaJam', label: 'Sisa Waktu — Jam', type: 'number', required: false, min: 0, step: 1, value: Number(segSisa.jam) },
      { name: 'sisaMenit', label: 'Sisa Waktu — Menit', type: 'number', required: false, min: 0, step: 1, value: Number(segSisa.menit) },
      { name: 'sisaDetik', label: 'Sisa Waktu — Detik', type: 'number', required: false, min: 0, step: 1, value: Number(segSisa.detik) }
    );
  }

  sesiDef.kategoriList.forEach((kat, idx) => {
    const sk = docs.find(x => x.kategori === kat);
    const aturanAktual = dapatkanAturanJendelaKategori(sesiKe, kat, sk);
    const aturanDef = ATURAN_JENDELA_SESI[sesiKe]?.[kat]?.durasiMenit || 0;
    const modeJ = aturanAktual?.modeJendela || ATURAN_JENDELA_SESI[sesiKe]?.[kat]?.modeJendela || 'akhir';
    const kataLabel = modeJ === 'awal' ? 'Menit Pertama' : 'Menit Terakhir';
    const kataHelp = modeJ === 'awal' ? 'menit pertama' : 'menit terakhir';
    const nilaiSaatIni = Number(aturanAktual?.durasiMenit || aturanDef);
    fields.push({
      name: `aturanKat_${idx}`,
      label: `Jendela Kategori ${kat} (${kataLabel})`,
      type: 'number',
      required: false,
      min: 0,
      step: 1,
      value: nilaiSaatIni,
      help: `Kategori ${kat} akan otomatis aktif pada ${nilaiSaatIni || aturanDef} ${kataHelp} ${sesiKe}.`
    });
  });

  bukaModalFormDnc({
    judul: `Atur Durasi & Jadwal ${sesiKe}`,
    teksSimpan: 'Simpan Pengaturan Sesi',
    fields,
    onSubmit: async val => {
      const dJam = Math.max(0, Math.floor(Number(val.durJam || 0)));
      const dMnt = Math.max(0, Math.floor(Number(val.durMenit || 0)));
      const dDtk = Math.max(0, Math.floor(Number(val.durDetik || 0)));
      const totalDurDetik = (dJam * 3600) + (dMnt * 60) + dDtk;
      if (totalDurDetik <= 0) {
        throw new Error('Total durasi sesi harus lebih dari 0 detik.');
      }

      const durasiMenitBaru = Number((totalDurDetik / 60).toFixed(4));
      const basePatch = { durasiMenit: durasiMenitBaru };

      if (sedangAktif) {
        if (val.sesuaikanSisa) {
          const sJam = Math.max(0, Math.floor(Number(val.sisaJam || 0)));
          const sMnt = Math.max(0, Math.floor(Number(val.sisaMenit || 0)));
          const sDtk = Math.max(0, Math.floor(Number(val.sisaDetik || 0)));
          const totalSisaDetik = (sJam * 3600) + (sMnt * 60) + sDtk;
          if (master.statusKategori === 'Berjalan') {
            const now = Date.now();
            basePatch.waktuSelesaiTarget = new Date(now + totalSisaDetik * 1000).toISOString();
            basePatch.waktuMulai = master.waktuMulai || new Date(now).toISOString();
            basePatch.sisaDetikJeda = null;
          } else {
            basePatch.sisaDetikJeda = totalSisaDetik;
            basePatch.waktuSelesaiTarget = null;
          }
        } else if (master.statusKategori === 'Berjalan' && master.waktuMulai) {
          basePatch.waktuSelesaiTarget = new Date(keTimestampMs(master.waktuMulai) + totalDurDetik * 1000).toISOString();
          basePatch.sisaDetikJeda = null;
        } else if (master.statusKategori === 'Dijeda') {
          basePatch.sisaDetikJeda = Math.min(sisaDetikAwal, totalDurDetik);
        }
      }

      await Promise.all(sesiDef.kategoriList.map((kat, idx) => {
        const sk = docs.find(x => x.kategori === kat);
        if (!sk) return Promise.resolve();
        const menitAturan = Math.max(0, Math.floor(Number(val[`aturanKat_${idx}`] || 0)));
        const modeJ = ATURAN_JENDELA_SESI[sesiKe]?.[kat]?.modeJendela || 'akhir';
        return dbUpdate(COLLECTIONS.SESI_KATEGORI, sk.id, {
          ...basePatch,
          aturanMulaiAkhirMenit: menitAturan > 0 ? menitAturan : null,
          aturanModeJendela: modeJ
        });
      }));

      hapusTrackerNotifSesi(stateMemori.lombaAktifM3, sesiKe);
      await muatDetailLombaM3(stateMemori.lombaAktifM3);
      tampilkanToast(`Durasi & jadwal ${sesiKe} diatur ke ${formatLabelDurasi(durasiMenitBaru)}.`);
    }
  });
}

function bukaModalDurasiTimer(skId) {
  const sk = stateMemori.sesiKategori.find(x => x.id === skId);
  if (sk) return bukaModalDurasiSesi(sk.sesiKe);
}

async function hapusPesertaDariSesiM3(regId, sesiKe) {
  if (!wajibAdminOwner('menghapus pemancing terdaftar dari sesi')) return;
  const reg = (stateMemori.pendaftaranM3 || []).find(r => r.id === regId);
  if (!reg) return;
  const sesiNormHapus = normalisasiNamaSesi(sesiKe);
  const daftarSesi = daftarSesiDariTeks(reg.sesiDiikuti);
  const sisaSesi = daftarSesi.filter(s => s !== sesiNormHapus);

  if (sisaSesi.length > 0) {
    const sesiBaruTeks = sisaSesi.join(', ');
    await dbUpdate(COLLECTIONS.PENDAFTARAN, reg.id, { sesiDiikuti: sesiBaruTeks });
    if (reg.statusBayar === 'Lunas') {
      await sinkronkanTransaksiBiayaLomba({ ...reg, sesiDiikuti: sesiBaruTeks });
    }
  } else {
    const trxList = await dbList(COLLECTIONS.TRANSAKSI, { whereEq: { referensiId: reg.id }, limit: 20 });
    for (const trx of trxList) await dbDelete(COLLECTIONS.TRANSAKSI, trx.id);
    await dbDelete(COLLECTIONS.PENDAFTARAN, reg.id);
  }
  tandaiSemuaKotor('DNC-M1', 'DNC-M4', 'DNC-M5');
  await muatDetailLombaM3(stateMemori.lombaAktifM3);
  tampilkanToast(`Pemancing ${reg.namaPemancingSnapshot} dihapus dari ${sesiKe}.`);
}

async function simpanAtauTemukanPemancingBaruM3(item) {
  const namaBersih = String(item.namaPemancing || '').trim();
  const hpBersih = String(item.nomorHp || '').trim();
  const komunitasBersih = String(item.komunitas || '').trim();
  const namaNorm = teks(namaBersih);
  const hpNorm = hpBersih.replace(/\D+/g, '');

  const cocok = stateMemori.pemancing.find(p => {
    if (teks(p.namaPemancing) !== namaNorm) return false;
    const pHpNorm = String(p.nomorHp || '').replace(/\D+/g, '');
    if (!hpNorm || !pHpNorm) return true;
    return pHpNorm === hpNorm;
  });
  if (cocok) return cocok;

  const kodeBaru = kodeOtomatis(stateMemori.pemancing, 'kodePemancing', 'PMC-');
  const baru = await dbCreate(COLLECTIONS.PEMANCING, {
    kodePemancing: kodeBaru,
    namaPemancing: namaBersih,
    nomorHp: hpBersih,
    komunitas: komunitasBersih,
    catatan: 'Didaftarkan melalui pendataan sesi M3'
  });
  stateMemori.pemancing.push(baru);
  return baru;
}

function bukaModalPesertaSesiM3(sesiKe, opsi = {}) {
  const modeMulaiSesi = Boolean(opsi && opsi.modeMulaiSesi);
  if (!apakahBolehDataPesertaSesi()) {
    tampilkanToast('Akses dibatasi untuk mendata pemancing sesi.', 'error');
    return;
  }
  if (!stateMemori.lombaAktifM3) {
    tampilkanToast('Pilih jadwal lomba terlebih dahulu.', 'info');
    return;
  }
  const lomba = stateMemori.jadwal.find(j => j.id === stateMemori.lombaAktifM3);
  if (!lomba) return;

  const biayaDefault = (lomba.sesiLomba && Number(lomba.biayaDaftarDefault || 0) > 0)
    ? Math.max(0, Number(lomba.biayaDaftarDefault || 0))
    : (hitungTarifDefaultLomba(sesiKe, lomba.jenisLomba) || Math.max(0, Number(lomba.biayaDaftarDefault || 0)));
  const draftList = [];
  let lapakDipilih = '';
  let modeInputPmc = stateMemori.pemancing.length > 0 ? 'lama' : 'baru';

  const renderChipGrid = (mulai, akhir, clsBlok, petaTerisi, petaDraft) => {
    let out = '';
    for (let i = mulai; i <= akhir; i++) {
      const kode = String(i).padStart(2, '0');
      const adaTerisi = petaTerisi.get(kode);
      const adaDraft = petaDraft.get(kode);
      let cls = `dnc-sesi-lapak-chip ${clsBlok}`;
      let disabledAttr = '';
      let title = `Lapak ${kode} (${i <= 30 ? 'Lapak A' : 'Lapak B'}) - Tersedia`;
      if (adaTerisi) {
        cls += ' terisi';
        disabledAttr = 'disabled';
        title = `Lapak ${kode} terisi: ${adaTerisi.namaPemancingSnapshot}`;
      } else if (adaDraft) {
        cls += ' draft';
        disabledAttr = 'disabled';
        title = `Lapak ${kode} di daftar draft: ${adaDraft.namaPemancing}`;
      } else if (lapakDipilih === kode) {
        cls += ' dipilih';
        title = `Lapak ${kode} dipilih`;
      }
      out += `<button type="button" class="${cls}" data-sesi-lapak="${kode}" title="${esc(title)}" ${disabledAttr}>${kode}</button>`;
    }
    return out;
  };

  bukaModalFormDnc({
    judul: modeMulaiSesi
      ? `Mulai ${sesiKe} • Pendataan Pemancing & Lapak 01–60`
      : `Pendataan Pemancing & Lapak 01–60 • ${sesiKe}`,
    teksSimpan: modeMulaiSesi ? `Simpan Peserta & Mulai ${sesiKe}` : 'Simpan Peserta & Buat Tagihan',
    lebar: true,
    fields: [],
    onRender: wadah => {
      const renderIsiModal = () => {
        const pesertaTersimpan = pendaftaranAktifUntukSesiM3(sesiKe);
        const petaTerisi = lapakTerisiUntukSesiM3(sesiKe);
        const petaDraft = new Map(draftList.map(d => [d.nomorLapak, d]));
        const totalTerpakai = petaTerisi.size + draftList.length;
        const sisaSlot = Math.max(0, 60 - totalTerpakai);

        const prevPmc = wadah.querySelector('#dnc-modal-sesi-pmc')?.value || '';
        const prevNamaBaru = wadah.querySelector('#dnc-modal-sesi-nama-baru')?.value || '';
        const prevHpBaru = wadah.querySelector('#dnc-modal-sesi-hp-baru')?.value || '';
        const prevKomBaru = wadah.querySelector('#dnc-modal-sesi-komunitas-baru')?.value || '';
        const prevBiaya = wadah.querySelector('#dnc-modal-sesi-biaya')?.value;
        const nilaiBiaya = prevBiaya !== undefined && prevBiaya !== '' ? prevBiaya : String(biayaDefault);

        const daftarPmcSorted = [...stateMemori.pemancing].sort((a, b) => teks(a.namaPemancing).localeCompare(teks(b.namaPemancing)));
        const opsiPmc = daftarPmcSorted
          .map(p => `<option value="${esc(p.id)}" ${p.id === prevPmc ? 'selected' : ''}>${esc(p.kodePemancing)} - ${esc(p.namaPemancing)}${p.komunitas ? ` (${esc(p.komunitas)})` : ''}</option>`)
          .join('');

        const barisDraftHtml = draftList.map((d, idx) => `
          <div class="dnc-sesi-peserta-baris is-draft">
            <div class="dnc-sesi-peserta-info">
              <div>
                <span class="dnc-badge dnc-badge-peringatan dnc-tabular" style="margin-right:6px;">Draft • Lapak ${esc(d.nomorLapak)}</span>
                <strong>${esc(d.namaPemancing)}</strong>
                ${d.isPemancingBaru ? '<span class="dnc-badge dnc-badge-info" style="margin-left:6px;">Pemancing Baru</span>' : ''}
              </div>
              <div class="dnc-sesi-peserta-meta">${esc(d.blokLapak)}${d.komunitas ? ` · ${esc(d.komunitas)}` : ''}${d.nomorHp ? ` · ${esc(d.nomorHp)}` : ''} · Tagihan otomatis: ${esc(formatRupiah(d.nominalBiaya))} (Belum Lunas)</div>
            </div>
            <div class="dnc-sesi-peserta-aksi">
              <button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-hapus-draft-sesi="${idx}">Batal</button>
            </div>
          </div>`).join('');

        const barisTersimpanHtml = pesertaTersimpan.map(r => {
          const blok = deteksiBlokLapak(r) || 'Lapak A';
          const lapakKode = normalisasiKodeLapakPicker(r.nomorLapak) || String(r.nomorLapak || '-');
          const badgeStatus = r.statusBayar === 'Lunas'
            ? '<span class="dnc-badge dnc-badge-sukses">Lunas</span>'
            : '<span class="dnc-badge dnc-badge-peringatan">Belum Lunas</span>';
          const btnHapus = apakahAdminOwner()
            ? `<button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-hapus-terdaftar-sesi="${esc(r.id)}">Hapus</button>`
            : '';
          return `
            <div class="dnc-sesi-peserta-baris">
              <div class="dnc-sesi-peserta-info">
                <div><span class="dnc-badge dnc-badge-primer dnc-tabular" style="margin-right:6px;">Lapak ${esc(lapakKode)}</span><strong>${esc(r.namaPemancingSnapshot)}</strong></div>
                <div class="dnc-sesi-peserta-meta">${esc(blok)} · Biaya: ${esc(formatRupiah(r.nominalBiaya))}</div>
              </div>
              <div class="dnc-sesi-peserta-aksi">${badgeStatus}${btnHapus}</div>
            </div>`;
        }).join('');

        const bannerMulaiHtml = modeMulaiSesi
          ? `<div class="dnc-sesi-mulai-banner">
               <div>
                 <strong>Langkah Awal ${esc(sesiKe)}:</strong> Data pemancing beserta nomor lapak sebelum timer berjalan. Semua peserta baru otomatis tercatat sebagai <strong>Tagihan Belum Lunas</strong> di menu <em>Lomba &amp; Kantin</em> untuk dilunasi Admin Keuangan.
               </div>
               <button type="button" id="dnc-btn-mulai-tanpa-tambah" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil">Mulai Timer Tanpa Tambah Peserta</button>
             </div>`
          : '';

        const inputPemancingHtml = modeInputPmc === 'baru'
          ? `<div class="dnc-sesi-baru-grid">
               <div class="dnc-grup-field" style="margin-bottom:0;">
                 <label for="dnc-modal-sesi-nama-baru" class="dnc-label">Nama Pemancing Baru <span class="dnc-wajib">*</span></label>
                 <input type="text" id="dnc-modal-sesi-nama-baru" class="dnc-input" value="${esc(prevNamaBaru)}" placeholder="Contoh: Pak Budi Santoso">
               </div>
               <div class="dnc-grup-field" style="margin-bottom:0;">
                 <label for="dnc-modal-sesi-hp-baru" class="dnc-label">Nomor HP (Opsional)</label>
                 <input type="tel" id="dnc-modal-sesi-hp-baru" class="dnc-input" value="${esc(prevHpBaru)}" placeholder="08xxxxxxxxxx">
               </div>
               <div class="dnc-grup-field" style="margin-bottom:0;">
                 <label for="dnc-modal-sesi-komunitas-baru" class="dnc-label">Tim / Komunitas (Opsional)</label>
                 <input type="text" id="dnc-modal-sesi-komunitas-baru" class="dnc-input" value="${esc(prevKomBaru)}" placeholder="Contoh: Strike Mania">
               </div>
             </div>`
          : `<div class="dnc-grup-field" style="margin-bottom:0;">
               <label for="dnc-modal-sesi-pmc" class="dnc-label">Pilih Pemancing Terdaftar</label>
               <select id="dnc-modal-sesi-pmc" class="dnc-select">
                 <option value="">-- Pilih Pemancing (${daftarPmcSorted.length} tersimpan) --</option>
                 ${opsiPmc}
               </select>
             </div>`;

        wadah.innerHTML = `
          ${bannerMulaiHtml}
          <div class="dnc-sesi-slot-bar">
            <div>
              <strong>${esc(lomba.namaLomba)}</strong> · <span class="dnc-badge dnc-badge-info">${esc(sesiKe)}</span>
              <div class="dnc-sesi-peserta-meta">Biaya default jadwal: <strong>${esc(formatRupiah(biayaDefault))}</strong> · Status awal otomatis <strong>Belum Lunas</strong> (masuk Tagihan DNC-M5).</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <span class="dnc-sesi-slot-badge ${sisaSlot === 0 ? 'penuh' : 'tersedia'} dnc-tabular">Terisi ${totalTerpakai} / 60</span>
              <span class="dnc-sesi-slot-badge dnc-tabular">Sisa ${sisaSlot} Lapak</span>
            </div>
          </div>

          <div class="dnc-sesi-form-kotak">
            <div class="dnc-sesi-mode-bar">
              <button type="button" class="dnc-sesi-mode-btn ${modeInputPmc === 'lama' ? 'aktif' : ''}" data-sesi-mode-pmc="lama" ${daftarPmcSorted.length === 0 ? 'disabled' : ''}>
                Pilih dari Daftar (${daftarPmcSorted.length})
              </button>
              <button type="button" class="dnc-sesi-mode-btn ${modeInputPmc === 'baru' ? 'aktif' : ''}" data-sesi-mode-pmc="baru">
                + Input Pemancing Baru
              </button>
            </div>

            ${inputPemancingHtml}

            <div class="dnc-sesi-lapak-biaya-grid">
              <div class="dnc-grup-field" style="margin-bottom:0;">
                <label for="dnc-modal-sesi-lapak" class="dnc-label">Nomor Lapak (01–60)</label>
                <input type="text" id="dnc-modal-sesi-lapak" class="dnc-input dnc-tabular" value="${esc(lapakDipilih)}" placeholder="Klik nomor di grid bawah" readonly>
              </div>
              <div class="dnc-grup-field" style="margin-bottom:0;">
                <label for="dnc-modal-sesi-biaya" class="dnc-label">Biaya Sesi (Rp)</label>
                <input type="number" id="dnc-modal-sesi-biaya" class="dnc-input dnc-tabular" min="0" step="1000" value="${esc(nilaiBiaya)}">
              </div>
            </div>

            <div class="dnc-sesi-lapak-seksi">
              <div class="dnc-sesi-lapak-header">
                <strong style="font-size:12.5px;">Pilih Nomor Lapak Tersedia (01–60)</strong>
                <div class="dnc-sesi-lapak-legenda">
                  <span class="dnc-sesi-legenda-item"><span class="dnc-sesi-legenda-dot"></span>Tersedia</span>
                  <span class="dnc-sesi-legenda-item"><span class="dnc-sesi-legenda-dot dipilih"></span>Dipilih</span>
                  <span class="dnc-sesi-legenda-item"><span class="dnc-sesi-legenda-dot draft"></span>Draft Baru</span>
                  <span class="dnc-sesi-legenda-item"><span class="dnc-sesi-legenda-dot terisi"></span>Sudah Terisi</span>
                </div>
              </div>
              <div class="dnc-sesi-lapak-blok-label">Lapak A (01–30)</div>
              <div class="dnc-sesi-lapak-grid">${renderChipGrid(1, 30, 'lapak-a', petaTerisi, petaDraft)}</div>
              <div class="dnc-sesi-lapak-blok-label">Lapak B (31–60)</div>
              <div class="dnc-sesi-lapak-grid">${renderChipGrid(31, 60, 'lapak-b', petaTerisi, petaDraft)}</div>
            </div>

            <div class="dnc-sesi-form-aksi">
              <span class="dnc-bantuan-field" style="margin:0;">Anda dapat menambahkan beberapa pemancing (lama maupun baru) ke daftar draft sekaligus sebelum menekan tombol Simpan di bawah.</span>
              <button type="button" id="dnc-btn-tambah-draft-sesi" class="dnc-tombol dnc-tombol-aksen dnc-tombol-kecil" ${sisaSlot === 0 ? 'disabled' : ''}>
                <svg class="dnc-ikon dnc-ikon-kecil"><use href="#icon-plus"></use></svg>
                <span>Tambah ke Daftar Draft</span>
              </button>
            </div>
          </div>

          <div>
            <div class="dnc-sesi-lapak-header" style="margin-bottom:6px;">
              <strong style="font-size:13px;">Daftar Pemancing ${esc(sesiKe)} (${draftList.length} draft baru · ${pesertaTersimpan.length} tersimpan)</strong>
            </div>
            <div class="dnc-sesi-peserta-wrap">
              ${barisDraftHtml}${barisTersimpanHtml || (!barisDraftHtml ? '<p class="dnc-bantuan-field" style="margin:6px 0;">Belum ada pemancing terdata pada sesi ini.</p>' : '')}
            </div>
          </div>`;

        const btnSimpan = $('dnc-btn-simpan-modal');
        if (btnSimpan) {
          if (modeMulaiSesi) {
            if (draftList.length > 0) {
              btnSimpan.textContent = `Simpan ${draftList.length} Peserta & Mulai ${sesiKe}`;
            } else if (pesertaTersimpan.length > 0) {
              btnSimpan.textContent = `Mulai ${sesiKe} (${pesertaTersimpan.length} Peserta)`;
            } else {
              btnSimpan.textContent = `Simpan Peserta & Mulai ${sesiKe}`;
            }
          } else {
            btnSimpan.textContent = draftList.length > 0
              ? `Simpan ${draftList.length} Peserta & Buat Tagihan`
              : 'Simpan Peserta & Buat Tagihan';
          }
        }
      };

      const tambahDraftDariInput = (wajibError = true) => {
        const kode = normalisasiKodeLapakPicker(lapakDipilih || wadah.querySelector('#dnc-modal-sesi-lapak')?.value || '');
        const biayaVal = Math.max(0, Number(wadah.querySelector('#dnc-modal-sesi-biaya')?.value || 0));
        const petaTerisi = lapakTerisiUntukSesiM3(sesiKe);

        if (modeInputPmc === 'baru') {
          const namaBaru = String(wadah.querySelector('#dnc-modal-sesi-nama-baru')?.value || '').trim();
          const hpBaru = String(wadah.querySelector('#dnc-modal-sesi-hp-baru')?.value || '').trim();
          const komBaru = String(wadah.querySelector('#dnc-modal-sesi-komunitas-baru')?.value || '').trim();
          if (!namaBaru || !kode) {
            if (wajibError) tampilkanToast('Isi nama pemancing baru dan klik nomor lapak (01–60) yang tersedia terlebih dahulu.', 'info');
            return false;
          }
          if (petaTerisi.has(kode) || draftList.some(d => d.nomorLapak === kode)) {
            if (wajibError) tampilkanToast(`Lapak ${kode} sudah digunakan pada ${sesiKe}. Pilih lapak lain.`, 'error');
            return false;
          }
          if (petaTerisi.size + draftList.length >= 60) {
            if (wajibError) tampilkanToast(`Kapasitas maksimal 60 lapak pada ${sesiKe} sudah penuh.`, 'error');
            return false;
          }
          const blok = deteksiBlokLapak({ nomorLapak: kode }) || 'Lapak A';
          draftList.push({
            isPemancingBaru: true,
            pemancingId: '',
            namaPemancing: namaBaru,
            nomorHp: hpBaru,
            komunitas: komBaru,
            nomorLapak: kode,
            blokLapak: blok,
            nominalBiaya: biayaVal
          });
          lapakDipilih = '';
          const inpNama = wadah.querySelector('#dnc-modal-sesi-nama-baru');
          const inpHp = wadah.querySelector('#dnc-modal-sesi-hp-baru');
          const inpKom = wadah.querySelector('#dnc-modal-sesi-komunitas-baru');
          if (inpNama) inpNama.value = '';
          if (inpHp) inpHp.value = '';
          if (inpKom) inpKom.value = '';
          renderIsiModal();
          return true;
        }

        const pmcId = wadah.querySelector('#dnc-modal-sesi-pmc')?.value || '';
        if (!pmcId || !kode) {
          if (wajibError) tampilkanToast('Pilih pemancing dan klik nomor lapak (01–60) yang tersedia terlebih dahulu.', 'info');
          return false;
        }
        if (petaTerisi.has(kode) || draftList.some(d => d.nomorLapak === kode)) {
          if (wajibError) tampilkanToast(`Lapak ${kode} sudah digunakan pada ${sesiKe}. Pilih lapak lain.`, 'error');
          return false;
        }
        if (petaTerisi.size + draftList.length >= 60) {
          if (wajibError) tampilkanToast(`Kapasitas maksimal 60 lapak pada ${sesiKe} sudah penuh.`, 'error');
          return false;
        }
        const pmc = stateMemori.pemancing.find(p => p.id === pmcId);
        if (!pmc) return false;
        const blok = deteksiBlokLapak({ nomorLapak: kode }) || 'Lapak A';
        draftList.push({
          isPemancingBaru: false,
          pemancingId: pmc.id,
          namaPemancing: pmc.namaPemancing,
          nomorHp: pmc.nomorHp || '',
          komunitas: pmc.komunitas || '',
          nomorLapak: kode,
          blokLapak: blok,
          nominalBiaya: biayaVal
        });
        lapakDipilih = '';
        const selPmc = wadah.querySelector('#dnc-modal-sesi-pmc');
        if (selPmc) selPmc.value = '';
        renderIsiModal();
        return true;
      };

      if (wadah._dncSesiClickHandler) {
        wadah.removeEventListener('click', wadah._dncSesiClickHandler);
      }
      wadah._dncSesiClickHandler = async ev => {
        const btnMode = ev.target.closest('[data-sesi-mode-pmc]');
        if (btnMode && !btnMode.disabled) {
          modeInputPmc = btnMode.dataset.sesiModePmc === 'baru' ? 'baru' : 'lama';
          renderIsiModal();
          return;
        }
        const btnMulaiLangsung = ev.target.closest('#dnc-btn-mulai-tanpa-tambah');
        if (btnMulaiLangsung) {
          bukaKunciAudioTimer();
          await denganLoading(btnMulaiLangsung, 'Memulai...', async () => {
            await aksiMulaiSesi(sesiKe);
            tutupModalFormDnc();
          });
          return;
        }
        const chip = ev.target.closest('[data-sesi-lapak]');
        if (chip && !chip.disabled) {
          lapakDipilih = chip.dataset.sesiLapak || '';
          renderIsiModal();
          return;
        }
        if (ev.target.closest('#dnc-btn-tambah-draft-sesi')) {
          tambahDraftDariInput(true);
          return;
        }
        const btnHapusDraft = ev.target.closest('[data-hapus-draft-sesi]');
        if (btnHapusDraft) {
          const idx = Number(btnHapusDraft.dataset.hapusDraftSesi);
          if (!Number.isNaN(idx)) {
            draftList.splice(idx, 1);
            renderIsiModal();
          }
          return;
        }
        const btnHapusTerdaftar = ev.target.closest('[data-hapus-terdaftar-sesi]');
        if (btnHapusTerdaftar) {
          const regId = btnHapusTerdaftar.dataset.hapusTerdaftarSesi;
          await denganLoading(btnHapusTerdaftar, '...', async () => {
            await hapusPesertaDariSesiM3(regId, sesiKe);
            renderIsiModal();
          });
        }
      };
      wadah.addEventListener('click', wadah._dncSesiClickHandler);

      wadah._dncTambahDraftPending = () => tambahDraftDariInput(false);
      renderIsiModal();
    },
    onSubmit: async () => {
      if (modeMulaiSesi) bukaKunciAudioTimer();
      const wadah = $('dnc-modal-fields');
      if (draftList.length === 0 && typeof wadah?._dncTambahDraftPending === 'function') {
        wadah._dncTambahDraftPending();
      }
      const pesertaSudahAda = pendaftaranAktifUntukSesiM3(sesiKe);
      if (draftList.length === 0) {
        if (modeMulaiSesi && pesertaSudahAda.length > 0) {
          await aksiMulaiSesi(sesiKe);
          return;
        }
        throw new Error(
          modeMulaiSesi
            ? 'Tambahkan minimal 1 pemancing beserta nomor lapak (01–60), atau klik "Mulai Timer Tanpa Tambah Peserta".'
            : 'Tambahkan minimal 1 pemancing beserta nomor lapak (01–60) ke daftar draft terlebih dahulu.'
        );
      }

      const daftarTerbaru = await dbList(COLLECTIONS.PENDAFTARAN, { whereEq: { lombaId: lomba.id }, limit: 250 });
      stateMemori.pendaftaranM3 = daftarTerbaru;
      const petaTerisi = lapakTerisiUntukSesiM3(sesiKe);
      if (petaTerisi.size + draftList.length > 60) {
        throw new Error(`Jumlah peserta melebihi kapasitas maksimal 60 lapak pada ${sesiKe}.`);
      }
      for (const item of draftList) {
        if (petaTerisi.has(item.nomorLapak)) {
          throw new Error(`Lapak ${item.nomorLapak} baru saja terisi pada ${sesiKe}. Silakan pilih lapak lain.`);
        }
      }

      const pencatat = penggunaAktif?.namaLengkap || penggunaAktif?.role || 'Panitia';
      const tglDefault = lomba.tanggalLomba || hariIniIso();
      let jumlahPemancingBaru = 0;

      for (const item of draftList) {
        let pmcIdFinal = item.pemancingId;
        let namaFinal = item.namaPemancing;
        if (item.isPemancingBaru) {
          const jmlSebelum = stateMemori.pemancing.length;
          const pmcSaved = await simpanAtauTemukanPemancingBaruM3(item);
          pmcIdFinal = pmcSaved.id;
          namaFinal = pmcSaved.namaPemancing;
          if (stateMemori.pemancing.length > jmlSebelum) jumlahPemancingBaru += 1;
        }
        await dbCreate(COLLECTIONS.PENDAFTARAN, {
          lombaId: lomba.id,
          namaLombaSnapshot: lomba.namaLomba,
          pemancingId: pmcIdFinal,
          namaPemancingSnapshot: namaFinal,
          blokLapak: item.blokLapak,
          nomorLapak: item.nomorLapak,
          sesiDiikuti: sesiKe,
          nominalBiaya: item.nominalBiaya,
          statusBayar: 'Belum Lunas',
          metodeBayar: '-',
          tanggalBayar: tglDefault,
          sumberInput: 'Pendataan Sesi M3',
          dicatatOleh: pencatat
        });
      }

      tandaiSemuaKotor('DNC-M1', 'DNC-M2', 'DNC-M4', 'DNC-M5');
      isiSelectPemancingM3();

      const infoBaru = jumlahPemancingBaru > 0 ? ` (${jumlahPemancingBaru} pemancing baru tersimpan)` : '';
      if (modeMulaiSesi) {
        await aksiMulaiSesi(sesiKe);
        tampilkanToast(`${draftList.length} pemancing didata${infoBaru} & ${sesiKe} dimulai! Tagihan Belum Lunas otomatis masuk ke menu Lomba & Kantin.`);
      } else {
        await muatDetailLombaM3(lomba.id);
        tampilkanToast(`${draftList.length} pemancing berhasil didata pada ${sesiKe}${infoBaru}. Tagihan Belum Lunas otomatis tersedia di menu Lomba & Kantin.`);
      }
    }
  });
}

function normalisasiKodeLapakPicker(val) {
  const m = String(val || '').trim().match(/\d+/);
  if (!m) return '';
  const n = parseInt(m[0], 10);
  if (n < 1 || n > 60) return '';
  return String(n).padStart(2, '0');
}

function sinkronHighlightLapakPicker(val = '') {
  const picker = $('dnc-lapak-picker');
  if (!picker) return;
  const target = normalisasiKodeLapakPicker(val);
  picker.querySelectorAll('.dnc-lapak-btn[data-lapak]').forEach(btn => {
    const aktif = Boolean(target && btn.dataset.lapak === target);
    btn.classList.toggle('aktif', aktif);
    btn.setAttribute('aria-pressed', aktif ? 'true' : 'false');
  });
}

function renderPreviewPoinTangkapan() {
  const el = $('dnc-info-poin-preview');
  if (!el) return;
  const lomba = stateMemori.jadwal.find(j => j.id === stateMemori.lombaAktifM3);
  if (!lomba) {
    el.textContent = '';
    return;
  }
  const jenis = $('dnc-tangkapan-jenis')?.value || 'Ikan Induk';
  const catatanJenis = jenis === 'Total Korang'
    ? 'Masuk akumulasi Total Korang sesi terpilih (Lapak A: 1–30 / Lapak B: 31–60 & Total C).'
    : 'Evaluasi per sesi: masuk Induk 1–3 durasi penuh sesi (sisanya otomatis jadi Ikan Titipan ke Korang sesi ini); nominasi kategori dihitung otomatis sesuai jendela waktu berjalan.';
  if (lomba.jenisLomba === 'Event Khusus') {
    const bb = dapatkanBobotPoinEvent(lomba);
    el.innerHTML = `Poin Series Event otomatis: <strong>Induk 1 = ${esc(formatPoin(bb.poinInduk1))}</strong>, <strong>Induk 2 = ${esc(formatPoin(bb.poinInduk2))}</strong>, <strong>Induk 3 = ${esc(formatPoin(bb.poinInduk3))}</strong>, <strong>Total Berat Terbanyak = ${esc(formatPoin(bb.poinTotalBerat))} poin</strong> · ${esc(catatanJenis)}`;
  } else {
    el.textContent = `Lomba Reguler (0 poin event) · ${catatanJenis}`;
  }
}

function resetFormTangkapan() {
  $('dnc-tangkapan-id').value = '';
  stateMemori.overrideManualSesiForm = false;
  stateMemori.overrideManualKategoriForm = false;
  if ($('dnc-tangkapan-jenis')) $('dnc-tangkapan-jenis').value = 'Ikan Induk';
  if ($('dnc-tangkapan-blok-lapak')) $('dnc-tangkapan-blok-lapak').value = 'Lapak A';
  $('dnc-tangkapan-lapak').value = '';
  $('dnc-tangkapan-berat').value = '';
  $('dnc-tangkapan-catatan').value = '';
  $('dnc-btn-batal-edit-tangkapan').classList.add('dnc-disembunyikan');
  $('dnc-btn-simpan-tangkapan').innerHTML = `<svg class="dnc-ikon dnc-ikon-kecil"><use href="#icon-check"></use></svg><span>Simpan Tangkapan</span>`;
  sinkronHighlightLapakPicker('');
  sinkronFormTangkapanOtomatis({ paksa: true });
  renderPreviewPoinTangkapan();
  renderBannerJendelaSesi1();
}

function bersihkanPilihanUsangTangkapan() {
  const idValid = new Set(stateMemori.tangkapan.map(t => t.id));
  Array.from(stateMemori.terpilihTangkapan).forEach(id => {
    if (!idValid.has(id)) stateMemori.terpilihTangkapan.delete(id);
  });
}

function perbaruiKontrolHapusM3() {
  const isAdmin = apakahAdminOwner();
  const adaLomba = Boolean(stateMemori.lombaAktifM3);
  $('dnc-btn-hapus-semua-m3')?.classList.toggle('dnc-disembunyikan', !isAdmin || !adaLomba);
  $('dnc-btn-hapus-juara-kategori')?.classList.toggle('dnc-disembunyikan', !isAdmin || !adaLomba);
}

function perbaruiBilahMassalTangkapan() {
  const isAdmin = apakahAdminOwner();
  if (!isAdmin) stateMemori.terpilihTangkapan.clear();

  const countEl = $('dnc-bulk-count-tangkapan');
  if (countEl) countEl.textContent = String(stateMemori.terpilihTangkapan.size);
  $('dnc-bulk-bar-tangkapan')?.classList.toggle('dnc-disembunyikan', !isAdmin || stateMemori.terpilihTangkapan.size === 0);

  const wadah = $('dnc-wadah-riwayat-sesi');
  if (!wadah) return;
  wadah.querySelectorAll('input.dnc-check-pilih[data-bulk-all-sesi]').forEach(checkAll => {
    const sesi = checkAll.dataset.bulkAllSesi;
    const boxes = Array.from(wadah.querySelectorAll('input.dnc-check-pilih[data-bulk-tipe="tangkapan"]'))
      .filter(cb => cb.dataset.sesi === sesi);
    const jmlTercentang = boxes.filter(cb => cb.checked).length;
    checkAll.disabled = !isAdmin || boxes.length === 0;
    checkAll.checked = boxes.length > 0 && jmlTercentang === boxes.length;
    checkAll.indeterminate = jmlTercentang > 0 && jmlTercentang < boxes.length;
  });
}

async function hapusMassalTangkapanM3() {
  if (!wajibAdminOwner('menghapus catatan penimbangan secara massal')) return;
  if (!stateMemori.lombaAktifM3) return;
  const ids = Array.from(stateMemori.terpilihTangkapan).filter(id => stateMemori.tangkapan.some(t => t.id === id));
  if (ids.length === 0) {
    tampilkanToast('Pilih minimal 1 catatan penimbangan terlebih dahulu.', 'info');
    return;
  }
  bukaKonfirmasi(
    'Hapus Massal Penimbangan',
    `Hapus permanen ${ids.length} catatan penimbangan terpilih? Peringkat juara dan poin event lomba akan otomatis dihitung ulang.`,
    `Hapus ${ids.length} Catatan`,
    async () => {
      for (const id of ids) {
        await dbDelete(COLLECTIONS.TANGKAPAN, id);
      }
      stateMemori.terpilihTangkapan.clear();
      await sinkronkanPoinEventLomba(stateMemori.lombaAktifM3);
      tandaiSemuaKotor('DNC-M1', 'DNC-M4');
      await muatDetailLombaM3(stateMemori.lombaAktifM3);
      tampilkanToast(`${ids.length} catatan penimbangan berhasil dihapus.`);
    }
  );
}

async function hapusDataSesiM3(sesiKe) {
  if (!wajibAdminOwner('menghapus data penimbangan per sesi')) return;
  if (!stateMemori.lombaAktifM3 || !sesiKe) return;
  const targetList = stateMemori.tangkapan.filter(t => t.sesiKe === sesiKe);
  if (targetList.length === 0) {
    tampilkanToast(`Belum ada catatan penimbangan pada ${sesiKe}.`, 'info');
    return;
  }
  bukaKonfirmasi(
    `Hapus Penimbangan ${sesiKe}`,
    `Hapus permanen seluruh ${targetList.length} catatan penimbangan pada ${sesiKe}? Peringkat juara dan poin event akan otomatis diperbarui.`,
    `Hapus ${targetList.length} Data ${sesiKe}`,
    async () => {
      const lombaId = stateMemori.lombaAktifM3;
      const semuaLomba = await dbList(COLLECTIONS.TANGKAPAN, { whereEq: { lombaId }, limit: 500 });
      const hapusList = semuaLomba.filter(t => t.sesiKe === sesiKe);
      for (const t of hapusList) {
        await dbDelete(COLLECTIONS.TANGKAPAN, t.id);
        stateMemori.terpilihTangkapan.delete(t.id);
      }
      await sinkronkanPoinEventLomba(lombaId);
      tandaiSemuaKotor('DNC-M1', 'DNC-M4');
      await muatDetailLombaM3(lombaId);
      tampilkanToast(`${hapusList.length} catatan penimbangan ${sesiKe} berhasil dihapus.`);
    }
  );
}

async function hapusSemuaPenimbanganLombaM3() {
  if (!wajibAdminOwner('menghapus seluruh data penimbangan dan timer lomba')) return;
  const lombaId = stateMemori.lombaAktifM3;
  if (!lombaId) {
    tampilkanToast('Pilih jadwal lomba terlebih dahulu.', 'info');
    return;
  }
  const lomba = stateMemori.jadwal.find(j => j.id === lombaId);
  const jmlTgk = stateMemori.tangkapan.length;
  const jmlSk = stateMemori.sesiKategori.length;
  if (jmlTgk === 0 && jmlSk === 0) {
    tampilkanToast('Belum ada catatan penimbangan maupun timer sesi pada lomba ini.', 'info');
    return;
  }
  bukaKonfirmasi(
    'Hapus Semua Data Lomba',
    `Hapus permanen seluruh ${jmlTgk} catatan penimbangan dan ${jmlSk} konfigurasi timer sesi pada "${lomba?.namaLomba || 'lomba aktif'}"? Jadwal lomba dan data pendaftaran peserta tetap dipertahankan.`,
    'Hapus Semua Data',
    async () => {
      let terhapusTgk = 0;
      let terhapusSk = 0;
      while (true) {
        const batch = await dbList(COLLECTIONS.TANGKAPAN, { whereEq: { lombaId }, limit: 300 });
        if (batch.length === 0) break;
        for (const t of batch) {
          await dbDelete(COLLECTIONS.TANGKAPAN, t.id);
          terhapusTgk += 1;
        }
        if (batch.length < 300) break;
      }
      while (true) {
        const skBatch = await dbList(COLLECTIONS.SESI_KATEGORI, { whereEq: { lombaId }, limit: 100 });
        if (skBatch.length === 0) break;
        for (const sk of skBatch) {
          await dbDelete(COLLECTIONS.SESI_KATEGORI, sk.id);
          terhapusSk += 1;
        }
        if (skBatch.length < 100) break;
      }
      stateMemori.terpilihTangkapan.clear();
      dapatkanStrukturSesiLomba(lomba).forEach(s => hapusTrackerNotifSesi(lombaId, s.sesiKe));
      tandaiSemuaKotor('DNC-M1', 'DNC-M4');
      await muatDetailLombaM3(lombaId);
      tampilkanToast(`Berhasil menghapus ${terhapusTgk} catatan penimbangan & ${terhapusSk} timer sesi.`);
    }
  );
}

function renderTabelTangkapanM3() {
  const isAdmin = apakahAdminOwner();
  if (!isAdmin) stateMemori.terpilihTangkapan.clear();
  bersihkanPilihanUsangTangkapan();

  const q = teks($('dnc-cari-tangkapan')?.value);
  const fSesi = $('dnc-filter-tangkapan-sesi')?.value || '';
  const fKat = $('dnc-filter-tangkapan-kategori')?.value || '';
  const fJenis = $('dnc-filter-tangkapan-jenis')?.value || '';
  const fBlok = $('dnc-filter-tangkapan-blok')?.value || '';

  const lombaAktif = stateMemori.jadwal.find(j => j.id === stateMemori.lombaAktifM3) || null;
  const { nominasi, poinByTangkapanId } = hitungPoinPodiumEvent(lombaAktif, stateMemori.tangkapan);
  const { statusMap } = nominasi;

  const filtered = stateMemori.tangkapan.filter(t => {
    const blok = dapatkanBlokLapak(t);
    const jenis = dapatkanJenisTimbang(t);
    const infoStatus = statusMap.get(t.id)?.status || jenis;
    if (fSesi && t.sesiKe !== fSesi) return false;
    if (fKat && t.kategori !== fKat) return false;
    if (fJenis && jenis !== fJenis) return false;
    if (fBlok && blok !== fBlok) return false;
    if (q && !teks(`${t.namaPemancingSnapshot} ${t.kategori} ${jenis} ${infoStatus} ${blok} ${t.nomorLapak} ${t.catatan}`).includes(q)) return false;
    return true;
  });

  const kolomDasar = ['Waktu', 'Sesi', 'Jenis / Status', 'Kategori', 'Pemancing', 'Blok', 'Lapak', 'Berat (kg)', 'Poin Event', 'Aksi'];
  const kolomLabels = isAdmin ? ['Pilih', ...kolomDasar] : kolomDasar;

  const buatSelTangkapan = t => {
    const blok = dapatkanBlokLapak(t);
    const jenis = dapatkanJenisTimbang(t);
    const st = statusMap.get(t.id);
    let badgeJenis = '<span class="dnc-badge dnc-badge-netral">Ikan Induk</span>';
    if (jenis === 'Total Korang') {
      badgeJenis = '<span class="dnc-badge dnc-badge-sukses">Total Korang</span>';
    } else if (st) {
      badgeJenis = renderBadgeMultiGelarHtml(st);
    }

    const badgeBlok = blok === 'Lapak A'
      ? '<span class="dnc-badge dnc-badge-primer">Lapak A</span>'
      : blok === 'Lapak B'
        ? '<span class="dnc-badge dnc-badge-sukses">Lapak B</span>'
        : '<span class="dnc-badge dnc-badge-netral">-</span>';

    const badgeKat = t.kategori === KATEGORI_POLOS
      ? '<span class="dnc-badge-polos">Polos</span>'
      : `<span class="dnc-badge dnc-badge-info">${esc(t.kategori)}</span>`;

    const selDasar = [
      esc(formatJam(t.waktuTimbang || t.dibuat)),
      esc(t.sesiKe),
      badgeJenis,
      badgeKat,
      `<strong>${esc(t.namaPemancingSnapshot)}</strong>`,
      badgeBlok,
      esc(t.nomorLapak),
      `<span class="dnc-tabular"><strong>${esc(formatBerat(t.beratKg))}</strong></span>`,
      `<span class="dnc-tabular">${esc(formatPoin(lombaAktif?.jenisLomba === 'Event Khusus' ? (poinByTangkapanId.get(t.id) || 0) : 0))}</span>`,
      isAdmin
        ? `<div class="dnc-aksi-tumpuk">
             <button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="edit-tangkapan" data-id="${esc(t.id)}">Ubah</button>
             <button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="hapus-tangkapan" data-id="${esc(t.id)}">Hapus</button>
           </div>`
        : htmlTagAksesAdmin()
    ];

    if (isAdmin) {
      const cbHtml = `<input type="checkbox" class="dnc-check-pilih" data-bulk-tipe="tangkapan" data-sesi="${esc(t.sesiKe)}" data-id="${esc(t.id)}" aria-label="Pilih tangkapan ${esc(t.namaPemancingSnapshot)}"${stateMemori.terpilihTangkapan.has(t.id) ? ' checked' : ''}>`;
      return [cbHtml, ...selDasar];
    }
    return selDasar;
  };

  const buatBarisHtml = t => {
    const cells = buatSelTangkapan(t);
    const terpilih = isAdmin && stateMemori.terpilihTangkapan.has(t.id);
    const trCls = terpilih ? ' class="dnc-baris-terpilih"' : '';
    return `<tr${trCls}>${cells.map((cellHtml, cIdx) => {
      const label = kolomLabels[cIdx];
      let cls = '';
      if (label === 'Aksi') cls = ' class="dnc-sel-aksi"';
      else if (label === 'Pilih') cls = ' class="dnc-kol-pilih"';
      return `<td data-label="${esc(label)}"${cls}>${cellHtml}</td>`;
    }).join('')}</tr>`;
  };

  const wadah = $('dnc-wadah-riwayat-sesi');
  if (!wadah) {
    renderTabelDnc(
      'dnc-tabel-tangkapan',
      kolomLabels,
      filtered,
      buatSelTangkapan,
      'Belum ada tangkapan tercatat pada lomba ini.',
      {
        sembunyikanPilih: !isAdmin,
        isRowSelected: t => isAdmin && stateMemori.terpilihTangkapan.has(t.id)
      }
    );
    perbaruiBilahMassalTangkapan();
    perbaruiKontrolHapusM3();
    return;
  }

  const daftarSesiUrut = [];
  const sudahAda = new Set();
  const masukkanSesi = namaSesi => {
    if (!namaSesi || sudahAda.has(namaSesi)) return;
    sudahAda.add(namaSesi);
    daftarSesiUrut.push(namaSesi);
  };

  if (fSesi) {
    masukkanSesi(fSesi);
  } else {
    dapatkanStrukturSesiLomba(lombaAktif).forEach(s => masukkanSesi(s.sesiKe));
    filtered.forEach(t => masukkanSesi(t.sesiKe));
  }

  wadah.innerHTML = daftarSesiUrut.map((sesiKe, sIdx) => {
    const rowsSesi = filtered.filter(t => t.sesiKe === sesiKe);
    const jmlTotalSesi = stateMemori.tangkapan.filter(t => t.sesiKe === sesiKe).length;
    let jmlIndukPodium = 0;
    let jmlTitipan = 0;
    let beratTitipan = 0;
    let jmlKorang = 0;
    let beratKorang = 0;

    for (const r of rowsSesi) {
      const jenis = dapatkanJenisTimbang(r);
      const st = statusMap.get(r.id);
      const kg = Number(r.beratKg || 0);
      if (jenis === 'Total Korang') {
        jmlKorang += 1;
        beratKorang += kg;
      } else if (st?.isTitipan) {
        jmlTitipan += 1;
        beratTitipan += kg;
      } else if (st && st.peringkat >= 1) {
        jmlIndukPodium += 1;
      }
    }

    const theadHtml = `<thead><tr>${kolomLabels.map(k => {
      if (k === 'Pilih') {
        return `<th class="dnc-kol-pilih"><input type="checkbox" class="dnc-check-pilih" data-bulk-all-sesi="${esc(sesiKe)}" aria-label="Pilih semua penimbangan ${esc(sesiKe)}"></th>`;
      }
      return `<th>${esc(k)}</th>`;
    }).join('')}</tr></thead>`;

    const sesiNormKartu = normalisasiNamaSesi(sesiKe);
    const clsKartu = sesiNormKartu === 'Sesi 1'
      ? 'sesi-1'
      : (sesiNormKartu === 'Sesi 2'
        ? 'sesi-2'
        : (sesiNormKartu === 'Sesi 3'
          ? 'sesi-3'
          : (sesiNormKartu === 'Sesi Mingguan Malam 4 Jam'
            ? 'sesi-mingguan-malam-4-jam'
            : (sesiNormKartu === 'Sesi Mingguan Siang 3 Jam' ? 'sesi-mingguan-siang-3-jam' : 'sesi-1'))));
    const tbodyIdAttr = sIdx === 0 ? ' id="dnc-tabel-tangkapan"' : '';
    const tbodyIsi = rowsSesi.length === 0
      ? `<tr><td colspan="${kolomLabels.length}" class="dnc-tabel-kosong">Belum ada tangkapan tercatat pada ${esc(sesiKe)}.</td></tr>`
      : rowsSesi.map(buatBarisHtml).join('');

    const btnHapusSesi = isAdmin && jmlTotalSesi > 0
      ? `<button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="hapus-sesi-m3" data-sesi="${esc(sesiKe)}" title="Hapus seluruh catatan penimbangan ${esc(sesiKe)}">Hapus ${esc(sesiKe)}</button>`
      : '';

    return `
      <div class="dnc-riwayat-sesi-kartu ${clsKartu}">
        <div class="dnc-riwayat-sesi-header">
          <h3 class="dnc-riwayat-sesi-judul">
            <span class="dnc-badge ${kelasBadgeSesiLomba(sesiKe)}">${esc(sesiKe)}</span>
            <span>Riwayat Penimbangan ${esc(sesiKe)}</span>
          </h3>
          <div class="dnc-riwayat-sesi-ringkas">
            <span class="dnc-riwayat-sesi-meta">Catat: <strong>${rowsSesi.length}</strong></span>
            <span class="dnc-riwayat-sesi-meta">Induk 1–3: <strong>${jmlIndukPodium}</strong></span>
            <span class="dnc-riwayat-sesi-meta">Titipan: <strong>${jmlTitipan} (${esc(formatBerat(beratTitipan))})</strong></span>
            <span class="dnc-riwayat-sesi-meta">Korang: <strong>${jmlKorang} (${esc(formatBerat(beratKorang))})</strong></span>
            ${btnHapusSesi}
          </div>
        </div>
        <div class="dnc-pembungkus-tabel">
          <table class="dnc-tabel">
            ${theadHtml}
            <tbody${tbodyIdAttr}>${tbodyIsi}</tbody>
          </table>
        </div>
      </div>`;
  }).join('');

  perbaruiBilahMassalTangkapan();
  perbaruiKontrolHapusM3();
}

function renderNominasiLapakM3() {
  const lombaAktif = stateMemori.jadwal.find(j => j.id === stateMemori.lombaAktifM3) || null;
  const strukturAktif = dapatkanStrukturSesiLomba(lombaAktif);
  const selSesi = $('dnc-nominasi-filter-sesi');
  let filterSesi = selSesi?.value || '';
  if (!filterSesi || !strukturAktif.some(s => s.sesiKe === filterSesi)) {
    filterSesi = strukturAktif[0]?.sesiKe || 'Sesi 1';
    if (selSesi && Array.from(selSesi.options).some(o => o.value === filterSesi)) {
      selSesi.value = filterSesi;
    }
  }
  const labelSesi = filterSesi;
  const dataTangkapan = stateMemori.lombaAktifM3 ? stateMemori.tangkapan : [];
  const masterSesi = dapatkanMasterTimerSesi(filterSesi);
  const {
    indukPodium,
    semuaInduk,
    nominasiKategori,
    ringkasTitipan,
    totalA,
    totalB,
    juaraTotalA,
    juaraTotalB,
    pemenangC
  } = hitungNominasiLapak(dataTangkapan, filterSesi, stateMemori.sesiKategori);

  // 0. Banner Aturan Nominasi Sesi Aktif
  const bannerAturan = $('dnc-info-aturan-nominasi-sesi');
  if (bannerAturan) {
    const durLabel = formatLabelDurasiRingkas(masterSesi.durasiMenit);
    const evPolosSesi = evaluasiFasePolosSesi(filterSesi, masterSesi);
    const infoPolos = evPolosSesi
      ? `${evPolosSesi.aturan.labelPendek} Polos (masuk Induk 1–3 saja, tanpa kategori)`
      : `Juara Induk 1–3 dihitung dari seluruh ${durLabel.toLowerCase()} sesi`;
    const rincianKat = kategoriTersediaUntukSesi(filterSesi).map(kat => {
      const sk = masterSesi.docs.find(x => x.kategori === kat) || null;
      const aturan = dapatkanAturanJendelaKategori(filterSesi, kat, sk);
      if (!aturan) return null;
      const labelPendek = aturan.label.replace(new RegExp(`\\s+${filterSesi}$`), '');
      return `${kat}: ${labelPendek}`;
    }).filter(Boolean).join(' · ');
    bannerAturan.innerHTML = `<strong>Aturan ${esc(filterSesi)} (Total ${esc(durLabel)}):</strong> ${esc(infoPolos)}${rincianKat ? ` · ${esc(rincianKat)}` : ''}.`;
  }

  // 1. Podium Juara Induk 1, 2 & 3 (Durasi Penuh Sesi)
  const wadahInduk = $('dnc-wadah-nominasi-induk');
  if (wadahInduk) {
    wadahInduk.innerHTML = [0, 1, 2].map(i => {
      const p = indukPodium[i];
      const rankNum = i + 1;
      if (!p) {
        return `
          <div class="dnc-podium-kartu juara-${rankNum}">
            <span class="dnc-podium-rank">Induk ${rankNum}</span>
            <div class="dnc-podium-nama" style="color:var(--text-muted);">-</div>
            <div class="dnc-podium-berat" style="color:var(--text-muted);">0.000 kg</div>
            <div class="dnc-podium-meta">Belum ada data Ikan Induk (${esc(labelSesi)})</div>
          </div>`;
      }
      return `
        <div class="dnc-podium-kartu juara-${rankNum}">
          <span class="dnc-podium-rank">Induk ${rankNum}</span>
          <div class="dnc-podium-nama">${esc(p.namaPemancing)}</div>
          <div class="dnc-podium-berat">${esc(formatBerat(p.beratKg))}</div>
          <div class="dnc-podium-meta">${esc(formatLabelLapak(p.blokLapak, p.nomorLapak))} • ${esc(p.sesiKe)} • ${esc(formatJam(p.waktuTimbang))}</div>
        </div>`;
    }).join('');
  }

  // 1b. Nominasi Kategori Terberat (Hanya kategori berlaku pada sesi terpilih & sah jendela waktu)
  const daftarKartuKat = [
    { id: 'dnc-card-kat-c1', kat: 'Induk C1', cls: 'kat-c1', judul: 'Nominasi Induk C1' },
    { id: 'dnc-card-kat-c2', kat: 'Induk C2', cls: 'kat-c2', judul: 'Nominasi Induk C2' },
    { id: 'dnc-card-kat-ss', kat: 'SS', cls: 'kat-ss', judul: 'Nominasi SS' },
    { id: 'dnc-card-kat-bintang', kat: 'Induk Bintang', cls: 'kat-bintang', judul: 'Nominasi Induk Bintang' },
    { id: 'dnc-card-kat-ekstra', kat: 'Induk Ekstra', cls: 'kat-ekstra', judul: 'Nominasi Induk Ekstra' }
  ];
  for (const cfgKat of daftarKartuKat) {
    const cardKat = $(cfgKat.id);
    if (!cardKat) continue;
    const skKat = masterSesi.docs.find(x => x.kategori === cfgKat.kat) || null;
    const aturanKat = dapatkanAturanJendelaKategori(filterSesi, cfgKat.kat, skKat);
    if (!aturanKat) {
      cardKat.classList.add('dnc-disembunyikan');
      cardKat.innerHTML = '';
      continue;
    }
    cardKat.classList.remove('dnc-disembunyikan');
    const topItem = nominasiKategori?.[cfgKat.kat] || null;
    const infoSisa = topItem && typeof topItem.sisaDetikSesiSaatTimbang === 'number'
      ? ` • Sisa ${formatCountdown(topItem.sisaDetikSesiSaatTimbang)}`
      : '';
    cardKat.innerHTML = `
      <div class="dnc-nominasi-header">
        <div>
          <div class="dnc-nominasi-judul">${esc(cfgKat.judul)}</div>
          <div class="dnc-nominasi-sub">Terberat ${esc(aturanKat.label)}</div>
        </div>
        <span class="dnc-badge-kategori-top ${cfgKat.cls}">${esc(cfgKat.kat)}</span>
      </div>
      <div class="dnc-nominasi-highlight">
        <span class="dnc-nominasi-nama">${esc(topItem ? topItem.namaPemancing : '-')}</span>
        <span class="dnc-nominasi-berat">${esc(formatBerat(topItem ? topItem.beratKg : 0))}</span>
        <span class="dnc-nominasi-meta">${topItem ? `${esc(formatLabelLapak(topItem.blokLapak, topItem.nomorLapak))} • ${esc(formatJam(topItem.waktuTimbang))}${esc(infoSisa)}` : `Belum ada Ikan Induk pada jendela ${esc(aturanKat.label)}.`}</span>
      </div>`;
  }

  // 2. Bar ringkasan Ikan Titipan -> Total Korang
  const barTitipan = $('dnc-info-ringkas-titipan');
  if (barTitipan) {
    if (ringkasTitipan.jumlahEkor > 0) {
      barTitipan.innerHTML = `
        <span><strong>Ikan Titipan Otomatis (${esc(labelSesi)}):</strong> <strong>${ringkasTitipan.jumlahEkor} ekor</strong> Ikan Induk di luar Juara Induk 1–3 &amp; Nominasi Kategori otomatis dialihkan ke <strong>Total Korang</strong> masing-masing pemancing.</span>
        <span class="dnc-badge dnc-badge-titipan dnc-tabular">Total Titipan: ${esc(formatBerat(ringkasTitipan.totalBerat))}</span>`;
    } else {
      barTitipan.innerHTML = `<span>Belum ada Ikan Titipan (${esc(labelSesi)}). Ikan Induk di luar peringkat 1–3 &amp; Nominasi Kategori otomatis masuk ke Total Korang.</span>`;
    }
  }

  // 3. Tabel Klasemen Induk & Status Ikan Titipan
  renderTabelDnc(
    'dnc-tabel-nominasi-induk',
    ['Peringkat', 'Pemancing', 'Lapak', 'Sesi & Kategori', 'Berat (kg)', 'Waktu Timbang', 'Status'],
    semuaInduk,
    (p, idx) => {
      const badgeStatus = renderBadgeMultiGelarHtml(p);
      return [
        `<strong class="dnc-tabular">#${idx + 1}</strong>`,
        `<strong>${esc(p.namaPemancing)}</strong>`,
        esc(formatLabelLapak(p.blokLapak, p.nomorLapak)),
        `${esc(p.sesiKe)} — ${esc(p.kategoriSah && p.kategoriSah.length > 0 ? p.kategoriSah.join(', ') : (p.kategori === KATEGORI_POLOS ? 'Polos (Induk 1–3 Saja)' : 'Induk Penuh (Luar Jendela Kategori)'))}`,
        `<span class="dnc-tabular"><strong>${esc(formatBerat(p.beratKg))}</strong></span>`,
        esc(formatJam(p.waktuTimbang)),
        badgeStatus
      ];
    },
    'Belum ada data timbangan Ikan Induk.'
  );

  // 4. Kartu Nominasi Total A, Total B, & Total C
  const cardA = $('dnc-card-total-a');
  if (cardA) {
    cardA.innerHTML = `
      <div class="dnc-nominasi-header">
        <div>
          <div class="dnc-nominasi-judul">Nominasi Total A</div>
          <div class="dnc-nominasi-sub">Korang + Titipan Lapak A (1–30) · ${esc(labelSesi)}</div>
        </div>
        <span class="dnc-badge dnc-badge-primer">Lapak A</span>
      </div>
      <div class="dnc-nominasi-highlight">
        <span class="dnc-nominasi-nama">${esc(juaraTotalA ? juaraTotalA.namaPemancing : '-')}</span>
        <span class="dnc-nominasi-berat">${esc(formatBerat(juaraTotalA ? juaraTotalA.totalBerat : 0))}</span>
        <span class="dnc-nominasi-meta">${juaraTotalA ? `Lapak ${esc(juaraTotalA.nomorLapak)} • ${juaraTotalA.jumlahIkan} catatan timbang` : 'Belum ada data Total Korang Lapak A.'}</span>
        ${juaraTotalA ? `<div class="dnc-nominasi-rincian"><span>Korang: <strong>${esc(formatBerat(juaraTotalA.beratKorang))}</strong></span><span>+</span><span>Titipan: <strong>${esc(formatBerat(juaraTotalA.beratTitipan))}</strong> (${juaraTotalA.jumlahTitipan} ekor)</span></div>` : ''}
      </div>`;
  }

  const cardB = $('dnc-card-total-b');
  if (cardB) {
    cardB.innerHTML = `
      <div class="dnc-nominasi-header">
        <div>
          <div class="dnc-nominasi-judul">Nominasi Total B</div>
          <div class="dnc-nominasi-sub">Korang + Titipan Lapak B (31–60) · ${esc(labelSesi)}</div>
        </div>
        <span class="dnc-badge dnc-badge-sukses">Lapak B</span>
      </div>
      <div class="dnc-nominasi-highlight">
        <span class="dnc-nominasi-nama">${esc(juaraTotalB ? juaraTotalB.namaPemancing : '-')}</span>
        <span class="dnc-nominasi-berat">${esc(formatBerat(juaraTotalB ? juaraTotalB.totalBerat : 0))}</span>
        <span class="dnc-nominasi-meta">${juaraTotalB ? `Lapak ${esc(juaraTotalB.nomorLapak)} • ${juaraTotalB.jumlahIkan} catatan timbang` : 'Belum ada data Total Korang Lapak B.'}</span>
        ${juaraTotalB ? `<div class="dnc-nominasi-rincian"><span>Korang: <strong>${esc(formatBerat(juaraTotalB.beratKorang))}</strong></span><span>+</span><span>Titipan: <strong>${esc(formatBerat(juaraTotalB.beratTitipan))}</strong> (${juaraTotalB.jumlahTitipan} ekor)</span></div>` : ''}
      </div>`;
  }

  const cardC = $('dnc-card-total-c');
  if (cardC) {
    cardC.innerHTML = `
      <div class="dnc-nominasi-header">
        <div>
          <div class="dnc-nominasi-judul">Nominasi Total C</div>
          <div class="dnc-nominasi-sub">Total Terberat (Lapak A vs B) · ${esc(labelSesi)}</div>
        </div>
        <span class="dnc-badge dnc-badge-peringatan">Total C</span>
      </div>
      <div class="dnc-nominasi-highlight">
        <span class="dnc-nominasi-nama">${esc(pemenangC ? pemenangC.namaPemancing : '-')}</span>
        <span class="dnc-nominasi-berat">${esc(formatBerat(pemenangC ? pemenangC.totalBerat : 0))}</span>
        <span class="dnc-nominasi-meta">${pemenangC ? `${esc(formatLabelLapak(pemenangC.blokLapak, pemenangC.nomorLapak))} • Korang ${esc(formatBerat(pemenangC.beratKorang))} + Titipan ${esc(formatBerat(pemenangC.beratTitipan))}` : 'Belum ada data perbandingan total terberat.'}</span>
        <div class="dnc-nominasi-compare">
          <div>
            <span>Pemenang Total A</span>
            <strong class="dnc-tabular">${esc(juaraTotalA ? formatBerat(juaraTotalA.totalBerat) : '0.000 kg')}</strong>
            <span>${esc(juaraTotalA ? juaraTotalA.namaPemancing : 'Belum ada')}</span>
          </div>
          <div>
            <span>Pemenang Total B</span>
            <strong class="dnc-tabular">${esc(juaraTotalB ? formatBerat(juaraTotalB.totalBerat) : '0.000 kg')}</strong>
            <span>${esc(juaraTotalB ? juaraTotalB.namaPemancing : 'Belum ada')}</span>
          </div>
        </div>
      </div>`;
  }

  // 5. Tabel Klasemen Total Korang Lapak A (1–30) & Lapak B (31–60)
  renderTabelDnc(
    'dnc-tabel-total-a',
    ['No', 'Pemancing', 'Lapak', 'Korang (kg)', 'Titipan (kg)', 'Total (kg)'],
    totalA,
    (r, idx) => [
      `<strong class="dnc-tabular">#${idx + 1}</strong>`,
      `<strong>${esc(r.namaPemancing)}</strong>`,
      esc(r.nomorLapak),
      `<span class="dnc-tabular">${esc(formatBerat(r.beratKorang))}</span>`,
      `<span class="dnc-tabular">${esc(formatBerat(r.beratTitipan))}</span>`,
      `<span class="dnc-tabular"><strong>${esc(formatBerat(r.totalBerat))}</strong></span>`
    ],
    'Belum ada data Total Korang Lapak A (1–30).'
  );

  renderTabelDnc(
    'dnc-tabel-total-b',
    ['No', 'Pemancing', 'Lapak', 'Korang (kg)', 'Titipan (kg)', 'Total (kg)'],
    totalB,
    (r, idx) => [
      `<strong class="dnc-tabular">#${idx + 1}</strong>`,
      `<strong>${esc(r.namaPemancing)}</strong>`,
      esc(r.nomorLapak),
      `<span class="dnc-tabular">${esc(formatBerat(r.beratKorang))}</span>`,
      `<span class="dnc-tabular">${esc(formatBerat(r.beratTitipan))}</span>`,
      `<span class="dnc-tabular"><strong>${esc(formatBerat(r.totalBerat))}</strong></span>`
    ],
    'Belum ada data Total Korang Lapak B (31–60).'
  );

  // 6. Tabel Perbandingan Total C (Pemenang Total A vs Total B)
  const barisC = [];
  if (juaraTotalA) barisC.push({ label: 'Pemenang Total A (1–30)', item: juaraTotalA });
  if (juaraTotalB) barisC.push({ label: 'Pemenang Total B (31–60)', item: juaraTotalB });

  renderTabelDnc(
    'dnc-tabel-total-c',
    ['Nominasi', 'Pemancing', 'Blok & Lapak', 'Rincian (Korang + Titipan)', 'Total (kg)', 'Status'],
    barisC,
    row => {
      const it = row.item;
      const unggul = pemenangC && pemenangC.blokLapak === it.blokLapak && pemenangC.namaPemancing === it.namaPemancing && pemenangC.totalBerat === it.totalBerat;
      const badgeBlok = it.blokLapak === 'Lapak A'
        ? `<span class="dnc-badge dnc-badge-primer">${esc(formatLabelLapak(it.blokLapak, it.nomorLapak))}</span>`
        : `<span class="dnc-badge dnc-badge-sukses">${esc(formatLabelLapak(it.blokLapak, it.nomorLapak))}</span>`;
      const badgeStatus = unggul
        ? '<span class="dnc-badge dnc-badge-peringatan">Pemenang Total C</span>'
        : '<span class="dnc-badge dnc-badge-netral">Pembanding</span>';
      return [
        `<strong>${esc(row.label)}</strong>`,
        `<strong>${esc(it.namaPemancing)}</strong>`,
        badgeBlok,
        `<span class="dnc-tabular">Korang ${esc(formatBerat(it.beratKorang))} + Titipan ${esc(formatBerat(it.beratTitipan))}</span>`,
        `<span class="dnc-tabular"><strong>${esc(formatBerat(it.totalBerat))}</strong></span>`,
        badgeStatus
      ];
    },
    'Belum ada data perbandingan Total Lapak A vs Lapak B.'
  );
}

function renderNominasiTotalM3() {
  return renderNominasiLapakM3();
}

function renderPapanJuaraM3() {
  perbaruiKontrolHapusM3();
  renderNominasiTotalM3();

  // Rekap seluruh sesi dan kategori sesuai sesi jadwal aktif
  const lombaAktif = stateMemori.jadwal.find(j => j.id === stateMemori.lombaAktifM3) || null;
  const rekapHtml = dapatkanStrukturSesiLomba(lombaAktif).flatMap(s => s.kategoriList.map(k => {
    const top3 = hitungPeringkatSesiKategori(stateMemori.tangkapan, s.sesiKe, k, stateMemori.sesiKategori).slice(0, 3);
    const isi = top3.length === 0
      ? `<p class="dnc-bantuan-field" style="margin:0;">Belum ada ikan tertimbang.</p>`
      : top3.map((p, idx) => `
          <div style="display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px dashed var(--border);font-size:13px;">
            <span><strong>Juara ${idx + 1}:</strong> ${esc(p.namaPemancing)} (${esc(formatLabelLapak(p.blokLapak, p.nomorLapak))})</span>
            <strong class="dnc-tabular">${esc(formatBerat(p.beratKg))}</strong>
          </div>`).join('');
    return `<div class="dnc-rekap-box"><h4>${esc(s.sesiKe)} — ${esc(k)}</h4>${isi}</div>`;
  })).join('');
  $('dnc-wadah-rekap-semua-sesi').innerHTML = rekapHtml;
}


async function hapusSemuaJuaraKategoriM3() {
  if (!wajibAdminOwner('menghapus data juara sesi & kategori')) return;
  const lombaId = stateMemori.lombaAktifM3;
  if (!lombaId) {
    tampilkanToast('Pilih jadwal lomba terlebih dahulu.', 'info');
    return;
  }
  const sesi = $('dnc-juara-sesi')?.value || 'Sesi 1';
  const kat = $('dnc-juara-kategori')?.value || 'SS';
  const cocok = stateMemori.tangkapan.filter(t => apakahTangkapanMasukJendelaKategori(t, sesi, kat, stateMemori.sesiKategori));
  if (cocok.length === 0) {
    tampilkanToast(`Belum ada catatan penimbangan pada ${sesi} — ${kat}.`, 'info');
    return;
  }
  bukaKonfirmasi(
    `Hapus Data ${sesi} — ${kat}`,
    `Hapus permanen seluruh ${cocok.length} catatan penimbangan yang masuk peringkat ${sesi} — ${kat}? Podium, rekap juara, dan poin event akan otomatis dihitung ulang.`,
    `Hapus ${cocok.length} Data`,
    async () => {
      for (const t of cocok) {
        await dbDelete(COLLECTIONS.TANGKAPAN, t.id);
        stateMemori.terpilihTangkapan.delete(t.id);
      }
      await sinkronkanPoinEventLomba(lombaId);
      tandaiSemuaKotor('DNC-M1', 'DNC-M4');
      await muatDetailLombaM3(lombaId);
      tampilkanToast(`${cocok.length} catatan penimbangan pada ${sesi} — ${kat} berhasil dihapus.`);
    }
  );
}

// ===== BLOK: DNC_M4_EVENT_POIN =====
async function muatDataM4(paksa = false) {
  if (sudahDimuat['DNC-M4'] && !paksa) return;
  const [jadwal, pemancing, tangkapan, pendaftaran, seriesEvent, hadiahDoc] = await Promise.all([
    dbList(COLLECTIONS.JADWAL, { limit: 200 }),
    dbList(COLLECTIONS.PEMANCING, { limit: 300 }),
    dbList(COLLECTIONS.TANGKAPAN, { limit: 400 }),
    dbList(COLLECTIONS.PENDAFTARAN, { limit: 1000 }).catch(() => []),
    dbList(COLLECTIONS.SERIES, { limit: 100 }),
    dbGetById(COLLECTIONS.PENGATURAN, DOC_HADIAH_TAHUNAN).catch(() => null)
  ]);
  stateMemori.jadwal = jadwal;
  stateMemori.pemancing = pemancing;
  stateMemori.tangkapan = tangkapan;
  stateMemori.pendaftaran = pendaftaran;
  stateMemori.seriesEvent = seriesEvent;
  stateMemori.hadiahTahunan = normalisasiKonfigurasiHadiah(hadiahDoc);

  isiFilterTahunKlasemen();
  isiFilterSeriesKlasemen();
  isiSelectEventM4();
  renderTabelSeriesM4();
  renderKlasemenM4();
  renderDetailEventM4();
  renderKalkulatorHadiahM4();
  sudahDimuat['DNC-M4'] = true;
}

function isiFilterTahunKlasemen() {
  const sel = $('dnc-filter-tahun-klasemen');
  if (!sel) return;
  const lama = sel.value;
  const tahunSet = new Set([tahunSekarang()]);
  stateMemori.jadwal.forEach(j => {
    if (j.tahunPeriode) tahunSet.add(Number(j.tahunPeriode));
  });
  stateMemori.tangkapan.forEach(t => {
    if (t.tahunPeriode) tahunSet.add(Number(t.tahunPeriode));
  });
  const sorted = Array.from(tahunSet).sort((a, b) => b - a);
  sel.innerHTML = sorted.map(t => `<option value="${t}">Tahun ${t}</option>`).join('');
  sel.value = lama && sorted.includes(Number(lama)) ? lama : String(tahunSekarang());
}

function urutkanSeriesEvent(daftar) {
  return [...(daftar || [])].sort((a, b) => {
    const skorStatus = s => (s.statusSeries === 'Aktif' ? 0 : s.statusSeries === 'Draf' ? 1 : 2);
    const diffStatus = skorStatus(a) - skorStatus(b);
    if (diffStatus !== 0) return diffStatus;
    return String(b.tanggalMulai || '').localeCompare(String(a.tanggalMulai || ''));
  });
}

function isiFilterSeriesKlasemen() {
  const sel = $('dnc-filter-series-klasemen');
  if (!sel) return;
  const lama = stateMemori.seriesAktifM4 || sel.value;
  const terurut = urutkanSeriesEvent(stateMemori.seriesEvent);
  const opsiSeries = terurut.map(s => {
    const labelTgl = `${formatTanggal(s.tanggalMulai)} – ${formatTanggal(s.tanggalSelesai)}`;
    return `<option value="${esc(s.id)}">${esc(s.namaSeries)} (${esc(labelTgl)}) [${esc(s.statusSeries || 'Aktif')}]</option>`;
  }).join('');

  sel.innerHTML = `${opsiSeries}<option value="ALL_YEAR">Semua Event Berdasarkan Tahun</option>`;

  if (lama && (lama === 'ALL_YEAR' || terurut.some(s => s.id === lama))) {
    sel.value = lama;
  } else if (terurut.length > 0) {
    sel.value = terurut[0].id;
  } else {
    sel.value = 'ALL_YEAR';
  }
  stateMemori.seriesAktifM4 = sel.value;
  sinkronTampilanFilterTahunM4();
}

function sinkronTampilanFilterTahunM4() {
  const selSeries = $('dnc-filter-series-klasemen');
  const selTahun = $('dnc-filter-tahun-klasemen');
  if (!selSeries || !selTahun) return;
  const modeTahun = selSeries.value === 'ALL_YEAR';
  selTahun.classList.toggle('dnc-disembunyikan', !modeTahun);
}

function dapatkanEventDalamFilterSeries(seriesId, tahun) {
  const semuaEvent = stateMemori.jadwal.filter(j => j.jenisLomba === 'Event Khusus');
  if (seriesId && seriesId !== 'ALL_YEAR') {
    const sr = stateMemori.seriesEvent.find(s => s.id === seriesId);
    if (!sr) return [];
    return semuaEvent.filter(j => {
      if (j.seriesId) return j.seriesId === sr.id;
      const tgl = String(j.tanggalLomba || '');
      return Boolean(sr.tanggalMulai && sr.tanggalSelesai && tgl >= sr.tanggalMulai && tgl <= sr.tanggalSelesai);
    });
  }
  const thn = Number(tahun || tahunSekarang());
  return semuaEvent.filter(j => Number(j.tahunPeriode) === thn);
}

function isiSelectEventM4() {
  const sel = $('dnc-select-event-m4');
  if (!sel) return;
  const events = stateMemori.jadwal.filter(j => j.jenisLomba === 'Event Khusus');
  sel.innerHTML = `<option value="">-- Pilih Jadwal Event Khusus --</option>` + events
    .map(e => `<option value="${esc(e.id)}">${esc(e.kodeLomba)} - ${esc(e.namaLomba)} (${esc(formatTanggal(e.tanggalLomba))})</option>`).join('');
  if (events.length > 0 && !events.some(e => e.id === stateMemori.eventAktifM4)) {
    stateMemori.eventAktifM4 = events[0].id;
  }
  sel.value = stateMemori.eventAktifM4 || '';
}

function hitungKlasemenSeries({ seriesId = 'ALL_YEAR', tahun = tahunSekarang() } = {}) {
  const seriesObj = seriesId && seriesId !== 'ALL_YEAR'
    ? stateMemori.seriesEvent.find(s => s.id === seriesId) || null
    : null;
  const events = dapatkanEventDalamFilterSeries(seriesId, tahun);
  const mapPemancing = new Map();
  const kodeMap = new Map(stateMemori.pemancing.map(p => [p.id, p.kodePemancing]));

  for (const ev of events) {
    const tangkapanEv = stateMemori.tangkapan.filter(t => t.lombaId === ev.id);
    if (tangkapanEv.length === 0) continue;
    const { poinByPemancingId } = hitungPoinPodiumEvent(ev, tangkapanEv, seriesObj);

    const pesertaEvent = new Map();
    for (const t of tangkapanEv) {
      const key = t.pemancingId || t.namaPemancingSnapshot;
      if (!key) continue;
      if (!pesertaEvent.has(key)) {
        pesertaEvent.set(key, {
          pemancingId: t.pemancingId || key,
          namaPemancing: t.namaPemancingSnapshot || '-',
          beratEvent: 0,
          jumlahIkan: 0
        });
      }
      const pEv = pesertaEvent.get(key);
      pEv.jumlahIkan += 1;
      pEv.beratEvent = Number((pEv.beratEvent + Number(t.beratKg || 0)).toFixed(3));
    }

    for (const [key, pEv] of pesertaEvent.entries()) {
      if (!mapPemancing.has(key)) {
        mapPemancing.set(key, {
          pemancingId: pEv.pemancingId,
          kodePemancing: kodeMap.get(pEv.pemancingId) || '-',
          namaPemancing: pEv.namaPemancing,
          eventSet: new Set(),
          induk1Count: 0,
          induk2Count: 0,
          induk3Count: 0,
          totalBeratCount: 0,
          totalIkan: 0,
          totalBerat: 0,
          totalPoin: 0
        });
      }
      const row = mapPemancing.get(key);
      row.eventSet.add(ev.id);
      row.totalIkan += pEv.jumlahIkan;
      row.totalBerat = Number((row.totalBerat + pEv.beratEvent).toFixed(3));
      const podium = poinByPemancingId.get(key);
      if (podium) {
        const daftarRank = Array.isArray(podium.daftarPeringkat)
          ? podium.daftarPeringkat
          : (podium.peringkatInduk > 0 ? [podium.peringkatInduk] : []);
        for (const rk of daftarRank) {
          if (rk === 1) row.induk1Count += 1;
          else if (rk === 2) row.induk2Count += 1;
          else if (rk === 3) row.induk3Count += 1;
        }
        row.totalBeratCount += Number(podium.totalBeratCount || 0);
        row.totalPoin = Number((row.totalPoin + Number(podium.poinEvent || 0)).toFixed(2));
      }
    }
  }

  return Array.from(mapPemancing.values())
    .map(r => ({ ...r, jumlahEvent: r.eventSet.size }))
    .sort((a, b) => {
      if (b.totalPoin !== a.totalPoin) return b.totalPoin - a.totalPoin;
      if (b.induk1Count !== a.induk1Count) return b.induk1Count - a.induk1Count;
      if (b.induk2Count !== a.induk2Count) return b.induk2Count - a.induk2Count;
      if (b.induk3Count !== a.induk3Count) return b.induk3Count - a.induk3Count;
      if (b.totalBeratCount !== a.totalBeratCount) return b.totalBeratCount - a.totalBeratCount;
      if (b.totalBerat !== a.totalBerat) return b.totalBerat - a.totalBerat;
      return b.jumlahEvent - a.jumlahEvent;
    });
}

function hitungKlasemenTahunan(tahun) {
  return hitungKlasemenSeries({ seriesId: 'ALL_YEAR', tahun });
}

function renderKlasemenM4() {
  const seriesId = $('dnc-filter-series-klasemen')?.value || 'ALL_YEAR';
  stateMemori.seriesAktifM4 = seriesId;
  sinkronTampilanFilterTahunM4();

  const thn = Number($('dnc-filter-tahun-klasemen')?.value || tahunSekarang());
  const q = teks($('dnc-cari-klasemen')?.value);
  const seriesObj = seriesId !== 'ALL_YEAR'
    ? stateMemori.seriesEvent.find(s => s.id === seriesId) || null
    : null;
  const eventsTerkait = dapatkanEventDalamFilterSeries(seriesId, thn);
  const cfg = dapatkanPengaturanDefault();

  const p1 = seriesObj ? Number(seriesObj.poinInduk1 ?? 5) : Number(cfg.defaultPoinInduk1 ?? 5);
  const p2 = seriesObj ? Number(seriesObj.poinInduk2 ?? 4) : Number(cfg.defaultPoinInduk2 ?? 4);
  const p3 = seriesObj ? Number(seriesObj.poinInduk3 ?? 3) : Number(cfg.defaultPoinInduk3 ?? 3);
  const pTB = seriesObj ? Number(seriesObj.poinTotalBerat ?? 2) : Number(cfg.defaultPoinTotalBerat ?? 2);

  const infoBox = $('dnc-info-aturan-series');
  if (infoBox) {
    if (seriesObj) {
      infoBox.innerHTML = `
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center;">
          <div>
            <strong>${esc(seriesObj.namaSeries)}</strong> (${esc(formatTanggal(seriesObj.tanggalMulai))} – ${esc(formatTanggal(seriesObj.tanggalSelesai))}) · <strong>${eventsTerkait.length}</strong> Event Khusus
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="dnc-badge dnc-badge-peringatan">Induk 1: ${formatPoin(p1)} poin</span>
            <span class="dnc-badge dnc-badge-primer">Induk 2: ${formatPoin(p2)} poin</span>
            <span class="dnc-badge dnc-badge-info">Induk 3: ${formatPoin(p3)} poin</span>
            <span class="dnc-badge dnc-badge-sukses">Total Berat: ${formatPoin(pTB)} poin</span>
          </div>
        </div>`;
    } else {
      infoBox.innerHTML = `Akumulasi seluruh <strong>Event Khusus Tahun ${thn}</strong> (${eventsTerkait.length} event) · Aturan default: <strong>Induk 1 = ${formatPoin(p1)} poin</strong>, <strong>Induk 2 = ${formatPoin(p2)} poin</strong>, <strong>Induk 3 = ${formatPoin(p3)} poin</strong>, <strong>Total Berat Terbanyak = ${formatPoin(pTB)} poin</strong>.`;
    }
  }

  const judulCetak = seriesObj
    ? `Klasemen Poin ${seriesObj.namaSeries} (${formatTanggal(seriesObj.tanggalMulai)} – ${formatTanggal(seriesObj.tanggalSelesai)})`
    : `Klasemen Poin Event Akhir Tahun ${thn}`;
  $('dnc-cetak-judul-klasemen').innerHTML = `<h2 style="margin:0;">${esc(judulCetak)}</h2><p style="margin:4px 0 0;">Dicetak: ${esc(formatTanggal(hariIniIso()))}</p>`;

  const klasemen = hitungKlasemenSeries({ seriesId, tahun: thn })
    .map((r, i) => ({ ...r, peringkat: i + 1 }))
    .filter(r => !q || teks(`${r.kodePemancing} ${r.namaPemancing}`).includes(q));

  const formatPodiumRingkas = r => {
    const bagian = [];
    if (r.induk1Count > 0) bagian.push(`<span class="dnc-badge dnc-badge-peringatan">I1 ×${r.induk1Count}</span>`);
    if (r.induk2Count > 0) bagian.push(`<span class="dnc-badge dnc-badge-primer">I2 ×${r.induk2Count}</span>`);
    if (r.induk3Count > 0) bagian.push(`<span class="dnc-badge dnc-badge-info">I3 ×${r.induk3Count}</span>`);
    if (r.totalBeratCount > 0) bagian.push(`<span class="dnc-badge dnc-badge-sukses">TB ×${r.totalBeratCount}</span>`);
    return bagian.length > 0 ? `<div class="dnc-aksi-grup">${bagian.join('')}</div>` : '<span class="dnc-bantuan-field">-</span>';
  };

  renderTabelDnc(
    'dnc-tabel-klasemen',
    ['Peringkat', 'Kode', 'Pemancing', 'Jumlah Event', 'Podium (Induk 1/2/3 & Total Berat)', 'Total Berat (kg)', 'Total Poin'],
    klasemen,
    r => [
      `<span class="dnc-badge ${r.peringkat <= 3 ? 'dnc-badge-peringatan' : 'dnc-badge-netral'}">#${r.peringkat}</span>`,
      `<span class="dnc-tabular">${esc(r.kodePemancing)}</span>`,
      `<strong>${esc(r.namaPemancing)}</strong>`,
      `<span class="dnc-tabular">${r.jumlahEvent}</span>`,
      formatPodiumRingkas(r),
      `<span class="dnc-tabular">${esc(formatBerat(r.totalBerat))}</span>`,
      `<strong class="dnc-tabular" style="color:var(--primary);">${esc(formatPoin(r.totalPoin))}</strong>`
    ],
    seriesObj
      ? `Belum ada data penimbangan Event Khusus pada periode ${seriesObj.namaSeries}.`
      : `Belum ada poin event terkumpul untuk tahun ${thn}.`
  );
}

function renderTabelSeriesM4() {
  const daftar = urutkanSeriesEvent(stateMemori.seriesEvent);
  const isAdmin = apakahAdminOwner();
  $('dnc-th-aksi-series')?.classList.toggle('dnc-disembunyikan', !isAdmin);
  const kolom = isAdmin
    ? ['Nama Series', 'Periode Tanggal', 'Aturan Poin (Induk 1/2/3 & Total Berat)', 'Jumlah Event', 'Status', 'Aksi']
    : ['Nama Series', 'Periode Tanggal', 'Aturan Poin (Induk 1/2/3 & Total Berat)', 'Jumlah Event', 'Status'];
  renderTabelDnc(
    'dnc-tabel-series',
    kolom,
    daftar,
    s => {
      const jumlahEv = dapatkanEventDalamFilterSeries(s.id, tahunSekarang()).length;
      const clsStatus = s.statusSeries === 'Aktif'
        ? 'dnc-badge-sukses'
        : s.statusSeries === 'Selesai'
          ? 'dnc-badge-netral'
          : 'dnc-badge-info';
      const cells = [
        `<strong>${esc(s.namaSeries)}</strong>${s.catatan ? `<div class="dnc-bantuan-field">${esc(s.catatan)}</div>` : ''}`,
        `<span class="dnc-tabular">${esc(formatTanggal(s.tanggalMulai))} – ${esc(formatTanggal(s.tanggalSelesai))}</span>`,
        `<span class="dnc-tabular"><strong>${formatPoin(s.poinInduk1 ?? 5)}</strong> / <strong>${formatPoin(s.poinInduk2 ?? 4)}</strong> / <strong>${formatPoin(s.poinInduk3 ?? 3)}</strong> · TB: <strong>${formatPoin(s.poinTotalBerat ?? 2)}</strong> poin</span>`,
        `<span class="dnc-tabular">${jumlahEv} event</span>`,
        `<span class="dnc-badge ${clsStatus}">${esc(s.statusSeries || 'Aktif')}</span>`
      ];
      if (isAdmin) {
        cells.push(
          `<div class="dnc-aksi-tumpuk">
             <button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="pilih-series" data-id="${esc(s.id)}">Klasemen</button>
             <button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="edit-series" data-id="${esc(s.id)}">Ubah</button>
             <button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="hapus-series" data-id="${esc(s.id)}">Hapus</button>
           </div>`
        );
      }
      return cells;
    },
    isAdmin
      ? 'Belum ada periode series event. Klik "Tambah Periode Series" untuk memulai.'
      : 'Belum ada periode series event.'
  );
}

function bukaFormSeriesEvent(existing = null) {
  if (!wajibAdminOwner(existing ? 'mengubah periode series event' : 'menambah periode series event')) return;
  const isEdit = Boolean(existing);
  const cfg = dapatkanPengaturanDefault();
  const thn = tahunSekarang();
  bukaModalFormDnc({
    judul: isEdit ? 'Ubah Periode Series Event' : 'Tambah Periode Series Event',
    teksSimpan: isEdit ? 'Simpan Perubahan' : 'Buat Periode Series',
    fields: [
      { name: 'namaSeries', label: 'Nama Periode Series', type: 'text', required: true, value: existing ? existing.namaSeries : `Series Event ${thn}`, placeholder: 'Contoh: Series Event 2026 Putaran 1' },
      { name: 'tanggalMulai', label: 'Tanggal Mulai Periode', type: 'date', required: true, value: existing ? existing.tanggalMulai : `${thn}-01-01` },
      { name: 'tanggalSelesai', label: 'Tanggal Selesai Periode', type: 'date', required: true, value: existing ? existing.tanggalSelesai : `${thn}-12-31` },
      { name: 'poinInduk1', label: 'Poin Juara Induk 1', type: 'number', required: true, min: 0, step: '1', value: existing ? (existing.poinInduk1 ?? 5) : (cfg.defaultPoinInduk1 ?? 5) },
      { name: 'poinInduk2', label: 'Poin Juara Induk 2', type: 'number', required: true, min: 0, step: '1', value: existing ? (existing.poinInduk2 ?? 4) : (cfg.defaultPoinInduk2 ?? 4) },
      { name: 'poinInduk3', label: 'Poin Juara Induk 3', type: 'number', required: true, min: 0, step: '1', value: existing ? (existing.poinInduk3 ?? 3) : (cfg.defaultPoinInduk3 ?? 3) },
      { name: 'poinTotalBerat', label: 'Poin Total Berat Terbanyak', type: 'number', required: true, min: 0, step: '1', value: existing ? (existing.poinTotalBerat ?? 2) : (cfg.defaultPoinTotalBerat ?? 2) },
      { name: 'statusSeries', label: 'Status Periode', type: 'select', required: true, value: existing ? (existing.statusSeries || 'Aktif') : 'Aktif', options: ['Aktif', 'Selesai', 'Draf'] },
      { name: 'catatan', label: 'Catatan (Opsional)', type: 'textarea', value: existing ? (existing.catatan || '') : '', placeholder: 'Contoh: Hadiah utama akhir periode untuk juara klasemen.' }
    ],
    onSubmit: async val => {
      if (!val.namaSeries || !val.tanggalMulai || !val.tanggalSelesai) {
        throw new Error('Nama series, tanggal mulai, dan tanggal selesai wajib diisi.');
      }
      if (val.tanggalSelesai < val.tanggalMulai) {
        throw new Error('Tanggal selesai periode tidak boleh lebih awal dari tanggal mulai.');
      }
      const payload = {
        namaSeries: val.namaSeries,
        tanggalMulai: val.tanggalMulai,
        tanggalSelesai: val.tanggalSelesai,
        poinInduk1: Math.max(0, Number(val.poinInduk1 || 0)),
        poinInduk2: Math.max(0, Number(val.poinInduk2 || 0)),
        poinInduk3: Math.max(0, Number(val.poinInduk3 || 0)),
        poinTotalBerat: Math.max(0, Number(val.poinTotalBerat || 0)),
        statusSeries: val.statusSeries || 'Aktif',
        catatan: val.catatan || ''
      };
      if (isEdit) {
        await dbUpdate(COLLECTIONS.SERIES, existing.id, payload);
        stateMemori.seriesAktifM4 = existing.id;
        tampilkanToast('Periode Series Event berhasil diperbarui.');
      } else {
        const baru = await dbCreate(COLLECTIONS.SERIES, payload);
        stateMemori.seriesAktifM4 = baru.id;
        tampilkanToast('Periode Series Event baru berhasil dibuat.');
      }
      tandaiSemuaKotor('DNC-M1', 'DNC-M2', 'DNC-M3');
      await muatDataM4(true);
    }
  });
}

function hapusSeriesEvent(id) {
  if (!wajibAdminOwner('menghapus periode series event')) return;
  const target = stateMemori.seriesEvent.find(s => s.id === id);
  if (!target) return;
  bukaKonfirmasi(
    'Hapus Periode Series Event',
    `Hapus periode "${target.namaSeries}"? Jadwal lomba tidak ikut terhapus, namun tidak lagi terhubung ke periode ini.`,
    'Hapus Series',
    async () => {
      await dbDelete(COLLECTIONS.SERIES, id);
      if (stateMemori.seriesAktifM4 === id) stateMemori.seriesAktifM4 = '';
      tandaiSemuaKotor('DNC-M1', 'DNC-M2', 'DNC-M3');
      await muatDataM4(true);
      tampilkanToast('Periode Series Event berhasil dihapus.');
    }
  );
}

function renderDetailEventM4() {
  const eventId = $('dnc-select-event-m4')?.value || '';
  stateMemori.eventAktifM4 = eventId;
  const ev = stateMemori.jadwal.find(j => j.id === eventId);
  const box = $('dnc-bobot-event-info');

  if (!ev) {
    box.innerHTML = 'Pilih jadwal bertipe <strong>Event Khusus</strong> untuk melihat periode series, aturan poin Induk 1–3 &amp; Total Berat Terbanyak, serta rincian perolehan tiap pemancing.';
    renderTabelDnc('dnc-tabel-riwayat-poin-event', ['Peringkat Event', 'Pemancing', 'Status Podium & Total Berat', 'Berat Terbaik (kg)', 'Poin Event'], []);
    return;
  }

  const sr = dapatkanSeriesUntukLomba(ev);
  const tangkapanEv = stateMemori.tangkapan.filter(t => t.lombaId === ev.id);
  const { bobot, poinByPemancingId } = hitungPoinPodiumEvent(ev, tangkapanEv, sr);

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <div>
        <h4 style="margin:0 0 4px;">${esc(ev.namaLomba)} (${esc(formatTanggal(ev.tanggalLomba))})</h4>
        <div class="dnc-bantuan-field">
          Periode Series: <strong>${esc(sr ? sr.namaSeries : 'Belum terhubung periode series')}</strong> · Poin otomatis diberikan kepada peraih <strong>Juara Induk 1, 2, 3</strong> dan <strong>Total Berat Terbanyak</strong>.
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <span class="dnc-badge dnc-badge-peringatan">Induk 1: ${formatPoin(bobot.poinInduk1)} poin</span>
        <span class="dnc-badge dnc-badge-primer">Induk 2: ${formatPoin(bobot.poinInduk2)} poin</span>
        <span class="dnc-badge dnc-badge-info">Induk 3: ${formatPoin(bobot.poinInduk3)} poin</span>
        <span class="dnc-badge dnc-badge-sukses">Total Berat: ${formatPoin(bobot.poinTotalBerat)} poin</span>
      </div>
    </div>`;

  const map = new Map();
  for (const t of tangkapanEv) {
    const key = t.pemancingId || t.namaPemancingSnapshot;
    if (!key) continue;
    if (!map.has(key)) {
      map.set(key, {
        key,
        nama: t.namaPemancingSnapshot || '-',
        beratTerbaik: 0,
        beratTotalTerbaik: 0,
        peringkatInduk: 0,
        daftarPeringkat: [],
        totalBeratCount: 0,
        poinEvent: 0
      });
    }
    const r = map.get(key);
    const berat = Number(t.beratKg || 0);
    if (dapatkanJenisTimbang(t) === 'Ikan Induk' && berat > r.beratTerbaik) {
      r.beratTerbaik = berat;
    }
    const podium = poinByPemancingId.get(key);
    if (podium) {
      r.peringkatInduk = podium.peringkatInduk;
      r.daftarPeringkat = Array.isArray(podium.daftarPeringkat) ? podium.daftarPeringkat : (podium.peringkatInduk > 0 ? [podium.peringkatInduk] : []);
      r.totalBeratCount = Number(podium.totalBeratCount || 0);
      r.poinEvent = podium.poinEvent;
      r.beratTerbaik = Math.max(r.beratTerbaik, Number(podium.beratTerbaik || 0));
      r.beratTotalTerbaik = Math.max(r.beratTotalTerbaik, Number(podium.beratTotalTerbaik || 0));
    }
  }

  const rows = Array.from(map.values()).sort((a, b) => {
    if (b.poinEvent !== a.poinEvent) return b.poinEvent - a.poinEvent;
    if (a.peringkatInduk && !b.peringkatInduk) return -1;
    if (!a.peringkatInduk && b.peringkatInduk) return 1;
    if (b.totalBeratCount !== a.totalBeratCount) return b.totalBeratCount - a.totalBeratCount;
    return Math.max(b.beratTerbaik, b.beratTotalTerbaik) - Math.max(a.beratTerbaik, a.beratTotalTerbaik);
  });

  renderTabelDnc(
    'dnc-tabel-riwayat-poin-event',
    ['Peringkat Event', 'Pemancing', 'Status Podium & Total Berat', 'Berat Terbaik (kg)', 'Poin Event'],
    rows,
    (r, i) => {
      const daftarRk = r.daftarPeringkat && r.daftarPeringkat.length > 0 ? r.daftarPeringkat : (r.peringkatInduk ? [r.peringkatInduk] : []);
      const badges = daftarRk.map(rk => (
        rk === 1
          ? '<span class="dnc-badge dnc-badge-peringatan">Juara Induk 1</span>'
          : rk === 2
            ? '<span class="dnc-badge dnc-badge-primer">Juara Induk 2</span>'
            : '<span class="dnc-badge dnc-badge-info">Juara Induk 3</span>'
      ));
      if (r.totalBeratCount > 0) {
        badges.push(`<span class="dnc-badge dnc-badge-sukses">Total Berat Terbanyak${r.totalBeratCount > 1 ? ` ×${r.totalBeratCount}` : ''}</span>`);
      }
      const badgePodium = badges.length > 0
        ? `<div class="dnc-aksi-grup">${badges.join('')}</div>`
        : '<span class="dnc-badge dnc-badge-netral">Peserta</span>';
      const beratTampil = r.beratTerbaik > 0 ? r.beratTerbaik : r.beratTotalTerbaik;
      return [
        `<strong class="dnc-tabular">#${i + 1}</strong>`,
        `<strong>${esc(r.nama)}</strong>`,
        badgePodium,
        `<span class="dnc-tabular">${esc(formatBerat(beratTampil))}</span>`,
        `<strong class="dnc-tabular" style="color:var(--primary);">${esc(formatPoin(r.poinEvent))}</strong>`
      ];
    },
    'Belum ada ikan tertimbang pada event ini.'
  );
}

function bukaModalBobotEvent() {
  if (!wajibAdminOwner('mengatur bobot poin event')) return;
  const ev = stateMemori.jadwal.find(j => j.id === stateMemori.eventAktifM4);
  if (!ev) {
    tampilkanToast('Pilih jadwal Event Khusus terlebih dahulu.', 'info');
    return;
  }
  const bb = dapatkanBobotPoinEvent(ev);
  const opsiSeries = [
    { value: '', label: '-- Otomatis sesuai tanggal periode / Tanpa Series --' },
    ...stateMemori.seriesEvent.map(s => ({
      value: s.id,
      label: `${s.namaSeries} (${formatTanggal(s.tanggalMulai)} – ${formatTanggal(s.tanggalSelesai)})`
    }))
  ];
  bukaModalFormDnc({
    judul: `Atur Bobot Poin — ${ev.namaLomba}`,
    teksSimpan: 'Simpan & Hitung Ulang Poin',
    fields: [
      { name: 'seriesId', label: 'Periode Series Event', type: 'select', value: ev.seriesId || '', options: opsiSeries },
      { name: 'poinInduk1', label: 'Poin Juara Induk 1', type: 'number', required: true, min: 0, step: '1', value: bb.poinInduk1 },
      { name: 'poinInduk2', label: 'Poin Juara Induk 2', type: 'number', required: true, min: 0, step: '1', value: bb.poinInduk2 },
      { name: 'poinInduk3', label: 'Poin Juara Induk 3', type: 'number', required: true, min: 0, step: '1', value: bb.poinInduk3 },
      { name: 'poinTotalBerat', label: 'Poin Total Berat Terbanyak', type: 'number', required: true, min: 0, step: '1', value: bb.poinTotalBerat }
    ],
    onSubmit: async val => {
      const patch = {
        seriesId: val.seriesId || '',
        poinInduk1: Math.max(0, Number(val.poinInduk1 || 0)),
        poinInduk2: Math.max(0, Number(val.poinInduk2 || 0)),
        poinInduk3: Math.max(0, Number(val.poinInduk3 || 0)),
        poinTotalBerat: Math.max(0, Number(val.poinTotalBerat || 0))
      };
      await dbUpdate(COLLECTIONS.JADWAL, ev.id, patch);
      const idxLocal = stateMemori.jadwal.findIndex(j => j.id === ev.id);
      if (idxLocal >= 0) stateMemori.jadwal[idxLocal] = { ...stateMemori.jadwal[idxLocal], ...patch };
      await sinkronkanPoinEventLomba(ev.id);
      tandaiSemuaKotor('DNC-M1', 'DNC-M2', 'DNC-M3');
      await muatDataM4(true);
      tampilkanToast('Bobot poin Induk 1–3, Total Berat Terbanyak, dan klasemen event berhasil diperbarui.');
    }
  });
}

// --- Sub-Tab Perhitungan Hadiah Tahunan (DNC-M4) ---
const DOC_HADIAH_TAHUNAN = 'hadiah_tahunan';

// Basis default Rp 336.960.000 & 14 Kategori Hadiah Tahunan dengan rasio eksak terkunci permanen (Total = 100%)
const BASIS_POOL_HADIAH_DEFAULT = 336960000;
const PRESET_HADIAH_TERKUNCI = Object.freeze([
  Object.freeze({ id: 'hd-1', nama: 'Juara 1 poin terbanyak', nominalDefault: 100000000, rasio: 100000000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: true, isTakTerduga: false }),
  Object.freeze({ id: 'hd-2', nama: 'Juara 2 poin terbanyak', nominalDefault: 75000000, rasio: 75000000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: true, isTakTerduga: false }),
  Object.freeze({ id: 'hd-3', nama: 'Juara 3 poin terbanyak', nominalDefault: 50000000, rasio: 50000000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: true, isTakTerduga: false }),
  Object.freeze({ id: 'hd-4', nama: 'Juara 4 poin terbanyak', nominalDefault: 30000000, rasio: 30000000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: true, isTakTerduga: false }),
  Object.freeze({ id: 'hd-5', nama: 'Juara 5 poin terbanyak', nominalDefault: 15000000, rasio: 15000000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: true, isTakTerduga: false }),
  Object.freeze({ id: 'hd-6', nama: 'Juara 6 poin terbanyak', nominalDefault: 12000000, rasio: 12000000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: true, isTakTerduga: false }),
  Object.freeze({ id: 'hd-7', nama: 'Juara 7 poin terbanyak', nominalDefault: 10000000, rasio: 10000000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: true, isTakTerduga: false }),
  Object.freeze({ id: 'hd-8', nama: 'Juara 8 poin terbanyak', nominalDefault: 7500000, rasio: 7500000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: true, isTakTerduga: false }),
  Object.freeze({ id: 'hd-9', nama: 'Juara 9 poin terbanyak', nominalDefault: 5000000, rasio: 5000000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: true, isTakTerduga: false }),
  Object.freeze({ id: 'hd-10', nama: 'Juara 10 poin terbanyak', nominalDefault: 5000000, rasio: 5000000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: true, isTakTerduga: false }),
  Object.freeze({ id: 'hd-11', nama: 'Juara Induk terberat (1 ikan)', nominalDefault: 8500000, rasio: 8500000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: false, isTakTerduga: false }),
  Object.freeze({ id: 'hd-12', nama: 'Juara total ikan terberat Siang', nominalDefault: 8500000, rasio: 8500000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: false, isTakTerduga: false }),
  Object.freeze({ id: 'hd-13', nama: 'Juara total ikan terberat Malam', nominalDefault: 7000000, rasio: 7000000 / BASIS_POOL_HADIAH_DEFAULT, isPoin: false, isTakTerduga: false }),
  Object.freeze({ id: 'hd-14', nama: 'Biaya tak terduga', nominalDefault: 3460000, rasio: null, isPoin: false, isTakTerduga: true })
]);

function buatDaftarKategoriHadiahTerkunci() {
  const sumRasioLain = PRESET_HADIAH_TERKUNCI
    .filter(item => !item.isTakTerduga)
    .reduce((acc, item) => acc + (item.nominalDefault / BASIS_POOL_HADIAH_DEFAULT), 0);
  const rasioPenyeimbang = Math.max(0, 1 - sumRasioLain);
  return PRESET_HADIAH_TERKUNCI.map(item => {
    const rasioEksak = item.isTakTerduga
      ? rasioPenyeimbang
      : (item.nominalDefault / BASIS_POOL_HADIAH_DEFAULT);
    return {
      id: item.id,
      nama: item.nama,
      nominalDefault: item.nominalDefault,
      rasio: rasioEksak,
      persen: rasioEksak * 100,
      nominal: 0,
      isPoin: item.isPoin,
      isTakTerduga: item.isTakTerduga
    };
  });
}

function buatPresetHadiahDefault() {
  const dasar = {
    jumlahEvent: 312,
    biayaEvent: 20000,
    totalLapak: 60,
    persenPanitia: 10,
    autoBalance: true,
    pembulatan: 0,
    kategori: buatDaftarKategoriHadiahTerkunci()
  };
  hitungUlangSemuaHadiah(dasar);
  return dasar;
}

function normalisasiDesimalLapak(nilai, fallback = 0) {
  const n = Number(nilai);
  if (!Number.isFinite(n) || n < 0) return fallback;
  return Math.round(n * 100) / 100;
}

function formatAngkaHadiahId(angka, maxDesimal = 2) {
  const n = Number(angka || 0);
  return n.toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: maxDesimal });
}

function normalisasiKunciLapakRealita(item) {
  const kodePicker = normalisasiKodeLapakPicker(item?.nomorLapak);
  if (kodePicker) return `LPK-${kodePicker}`;
  const rawLapak = String(item?.nomorLapak || '').trim().toUpperCase();
  if (rawLapak) {
    const blok = deteksiBlokLapak(item);
    return blok ? `${blok}|${rawLapak}` : `RAW-${rawLapak}`;
  }
  if (item?.pemancingId) return `PMC-${item.pemancingId}`;
  return '';
}

function hitungRealitaLapakEventKhusus(
  daftarJadwal = stateMemori.jadwal,
  daftarPendaftaran = stateMemori.pendaftaran,
  daftarTangkapan = stateMemori.tangkapan
) {
  const eventKhusus = (daftarJadwal || []).filter(j => j.jenisLomba === 'Event Khusus');
  const kapasitasStandar = 60;
  let totalLapakTerisi = 0;
  let eventTerdata = 0;

  eventKhusus.forEach(ev => {
    const setLapak = new Set();
    (daftarPendaftaran || []).forEach(r => {
      if (r.lombaId !== ev.id) return;
      const k = normalisasiKunciLapakRealita(r);
      if (k) setLapak.add(k);
    });
    (daftarTangkapan || []).forEach(t => {
      if (t.lombaId !== ev.id) return;
      const k = normalisasiKunciLapakRealita(t);
      if (k) setLapak.add(k);
    });
    if (setLapak.size > 0) {
      eventTerdata += 1;
      totalLapakTerisi += setLapak.size;
    }
  });

  const jumlahEventKhusus = eventKhusus.length;
  const rataRataTerisi = eventTerdata > 0
    ? normalisasiDesimalLapak(totalLapakTerisi / eventTerdata, 0)
    : 0;
  const selisihDariPenuh = eventTerdata > 0
    ? normalisasiDesimalLapak(Math.max(0, kapasitasStandar - rataRataTerisi), 0)
    : 0;
  const persenOkupansi = eventTerdata > 0
    ? Number(((rataRataTerisi / kapasitasStandar) * 100).toFixed(1))
    : 0;

  return {
    jumlahEventKhusus,
    eventTerdata,
    eventBelumTerdata: Math.max(0, jumlahEventKhusus - eventTerdata),
    totalLapakTerisi,
    rataRataTerisi,
    kapasitasStandar,
    selisihDariPenuh,
    persenOkupansi
  };
}

function renderInfoRealitaHadiahM4() {
  const box = $('dnc-hadiah-info-realita');
  if (!box) return;
  const realita = hitungRealitaLapakEventKhusus();
  if (realita.jumlahEventKhusus === 0) {
    box.classList.add('dnc-disembunyikan');
    box.innerHTML = '';
    return;
  }

  const chips = [
    `<span class="dnc-hadiah-realita-chip">Event Khusus Terjadwal: <strong>${esc(formatAngkaHadiahId(realita.jumlahEventKhusus, 0))} event</strong></span>`
  ];

  if (realita.eventTerdata > 0) {
    chips.push(
      `<span class="dnc-hadiah-realita-chip">Lapak Terisi Aktual: <strong>${esc(formatAngkaHadiahId(realita.totalLapakTerisi, 0))} lapak</strong> (${esc(formatAngkaHadiahId(realita.eventTerdata, 0))}/${esc(formatAngkaHadiahId(realita.jumlahEventKhusus, 0))} event terdata)</span>`,
      `<span class="dnc-hadiah-realita-chip">Rata-rata Realita: <strong>${esc(formatAngkaHadiahId(realita.rataRataTerisi, 2))} lapak/event</strong> (${esc(formatAngkaHadiahId(realita.persenOkupansi, 1))}%)</span>`
    );
    if (realita.selisihDariPenuh > 0) {
      chips.push(
        `<span class="dnc-hadiah-realita-kurang">Di bawah penuh 60 lapak: <strong>-${esc(formatAngkaHadiahId(realita.selisihDariPenuh, 2))} lapak/event</strong></span>`
      );
    }
  } else {
    chips.push(
      `<span class="dnc-hadiah-realita-kurang">Belum ada data pendaftaran/timbang lapak pada Event Khusus</span>`
    );
  }

  box.innerHTML = chips.join('');
  box.classList.remove('dnc-disembunyikan');
}

function hitungDanaHadiahTahunanRealita(
  daftarJadwal = stateMemori.jadwal,
  daftarPendaftaran = stateMemori.pendaftaran
) {
  const petaJadwal = new Map((daftarJadwal || []).map(j => [j.id, j]));
  const eventLunasSet = new Set();
  let totalDanaTahunan = 0;
  let totalSlotLunas = 0;

  for (const reg of (daftarPendaftaran || [])) {
    if (reg.statusBayar !== 'Lunas') continue;
    const jadwal = petaJadwal.get(reg.lombaId) || null;
    if (!jadwal || jadwal.jenisLomba !== 'Event Khusus') continue;
    const dist = hitungDistribusiBiayaLomba(reg, jadwal);
    if (dist.totalTahunan > 0) {
      totalDanaTahunan += dist.totalTahunan;
      const slotBerkontribusi = dist.rincianSesi.filter(s => s.tahunan > 0).length || 1;
      totalSlotLunas += slotBerkontribusi;
      eventLunasSet.add(jadwal.id);
    }
  }

  const jumlahEventLunas = eventLunasSet.size;
  const rataRataLapakLunas = jumlahEventLunas > 0
    ? normalisasiDesimalLapak(totalSlotLunas / jumlahEventLunas, 0)
    : 0;

  return {
    totalDanaTahunan,
    jumlahEventLunas,
    totalSlotLunas,
    rataRataLapakLunas
  };
}

function renderInfoRealitaDanaHadiahM4() {
  const box = $('dnc-hadiah-info-realita-dana');
  if (!box) return;
  const dana = hitungDanaHadiahTahunanRealita();
  const subEl = $('dnc-hadiah-realita-dana-sub');
  const nilaiEl = $('dnc-hadiah-realita-dana-nilai');
  const btnEl = $('dnc-btn-terapkan-dana-realita');

  if (nilaiEl) nilaiEl.textContent = formatRupiah(dana.totalDanaTahunan);
  if (subEl) {
    subEl.textContent = dana.totalDanaTahunan > 0
      ? `Terkumpul dari ${formatAngkaHadiahId(dana.totalSlotLunas, 0)} peserta lunas pada ${formatAngkaHadiahId(dana.jumlahEventLunas, 0)} Event Khusus (rata-rata ${formatAngkaHadiahId(dana.rataRataLapakLunas, 2)} lapak lunas/event).`
      : 'Belum ada pembayaran Lunas pada Event Khusus (Sesi 1 / Sesi 2) di menu Keuangan & Kantin.';
  }
  if (btnEl) {
    const isAdmin = apakahAdminOwner();
    btnEl.classList.toggle('dnc-disembunyikan', !isAdmin);
    btnEl.disabled = dana.totalDanaTahunan <= 0;
  }
  box.classList.remove('dnc-disembunyikan');
}

function normalisasiKonfigurasiHadiah(doc) {
  const pembulatanValid = [0, 50000, 100000];
  const pembulatanNum = Number(doc?.pembulatan || 0);
  const cfg = {
    jumlahEvent: Math.max(0, Math.round(Number(doc?.jumlahEvent ?? 312) || 0)),
    biayaEvent: Math.max(0, Math.round(Number(doc?.biayaEvent ?? 20000) || 0)),
    totalLapak: normalisasiDesimalLapak(doc?.totalLapak ?? 60, 60),
    persenPanitia: Math.min(100, Math.max(0, Number(doc?.persenPanitia ?? 10) || 0)),
    autoBalance: true,
    pembulatan: pembulatanValid.includes(pembulatanNum) ? pembulatanNum : 0,
    // Selalu kunci 14 kategori dan persentase permanen agar tidak bisa dimodifikasi siapa pun
    kategori: buatDaftarKategoriHadiahTerkunci()
  };
  hitungUlangSemuaHadiah(cfg);
  return cfg;
}

function dapatkanKonfigurasiHadiahAktif() {
  if (!stateMemori.hadiahTahunan) {
    stateMemori.hadiahTahunan = buatPresetHadiahDefault();
  }
  return stateMemori.hadiahTahunan;
}

function hitungRingkasanDanaHadiah(cfg) {
  const jumlahEvent = Math.max(0, Math.round(Number(cfg.jumlahEvent) || 0));
  const biayaEvent = Math.max(0, Math.round(Number(cfg.biayaEvent) || 0));
  const totalLapak = normalisasiDesimalLapak(cfg.totalLapak, 0);
  const persenPanitia = Math.min(100, Math.max(0, Number(cfg.persenPanitia) || 0));
  const totalBruto = Math.round(jumlahEvent * biayaEvent * totalLapak);
  const potonganPanitia = Math.round(totalBruto * (persenPanitia / 100));
  const saldoBersih = Math.max(0, totalBruto - potonganPanitia);
  return { jumlahEvent, biayaEvent, totalLapak, persenPanitia, totalBruto, potonganPanitia, saldoBersih };
}

function bulatkanNominalHadiah(nilai, kelipatan) {
  const n = Math.max(0, Number(nilai) || 0);
  const step = Number(kelipatan) || 0;
  if (step <= 0) return Math.round(n);
  return Math.round(n / step) * step;
}

function formatPersenId(angka) {
  const n = Number(angka || 0);
  return `${n.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}

function hitungUlangSemuaHadiah(cfg) {
  const ringkas = hitungRingkasanDanaHadiah(cfg);
  const step = Number(cfg.pembulatan) || 0;
  cfg.autoBalance = true;
  cfg.kategori = buatDaftarKategoriHadiahTerkunci();

  let sumNominalLain = 0;
  let idxTT = -1;
  cfg.kategori.forEach((item, idx) => {
    if (item.isTakTerduga) {
      idxTT = idx;
      return;
    }
    const rasioEksak = item.nominalDefault / BASIS_POOL_HADIAH_DEFAULT;
    const nomMentah = ringkas.saldoBersih * rasioEksak;
    const nomFinal = bulatkanNominalHadiah(nomMentah, step);
    item.nominal = nomFinal;
    sumNominalLain += nomFinal;
  });

  if (idxTT >= 0) {
    const sisaNominal = ringkas.saldoBersih - sumNominalLain;
    cfg.kategori[idxTT].nominal = ringkas.saldoBersih > 0 ? Math.max(0, Math.round(sisaNominal)) : 0;
  }
  return ringkas;
}

function hitungTotalDistribusiHadiah(cfg) {
  const ringkas = hitungRingkasanDanaHadiah(cfg);
  let totalNominal = 0;
  let totalRasio = 0;
  cfg.kategori.forEach(item => {
    totalNominal += Math.max(0, Math.round(Number(item.nominal) || 0));
    const r = Number.isFinite(item.rasio) ? Math.max(0, item.rasio) : (Math.max(0, Number(item.persen) || 0) / 100);
    totalRasio += r;
  });
  const totalPersen = Number((totalRasio * 100).toFixed(2));
  const selisihNominal = ringkas.saldoBersih - totalNominal;
  return {
    ...ringkas,
    totalNominal,
    totalPersen,
    selisihNominal
  };
}

function renderRingkasanDanValidasiHadiahM4() {
  const cfg = dapatkanKonfigurasiHadiahAktif();
  const stat = hitungTotalDistribusiHadiah(cfg);

  if ($('dnc-hadiah-kpi-bruto')) $('dnc-hadiah-kpi-bruto').textContent = formatRupiah(stat.totalBruto);
  if ($('dnc-hadiah-kpi-bruto-sub')) {
    $('dnc-hadiah-kpi-bruto-sub').textContent = `${formatAngkaHadiahId(stat.jumlahEvent, 0)} Event Khusus × ${formatRupiah(stat.biayaEvent)} × ${formatAngkaHadiahId(stat.totalLapak, 2)} lapak`;
  }
  renderInfoRealitaHadiahM4();
  renderInfoRealitaDanaHadiahM4();
  if ($('dnc-hadiah-kpi-panitia-label')) {
    const lblPersen = Number.isInteger(stat.persenPanitia)
      ? String(stat.persenPanitia)
      : stat.persenPanitia.toLocaleString('id-ID', { maximumFractionDigits: 2 });
    $('dnc-hadiah-kpi-panitia-label').textContent = `Potongan Panitia (${lblPersen}%)`;
  }
  if ($('dnc-hadiah-kpi-panitia')) $('dnc-hadiah-kpi-panitia').textContent = formatRupiah(stat.potonganPanitia);
  if ($('dnc-hadiah-kpi-bersih')) $('dnc-hadiah-kpi-bersih').textContent = formatRupiah(stat.saldoBersih);

  if ($('dnc-hadiah-total-persen')) $('dnc-hadiah-total-persen').textContent = formatPersenId(stat.totalPersen);
  if ($('dnc-hadiah-total-nominal')) $('dnc-hadiah-total-nominal').textContent = formatRupiah(stat.totalNominal);

  const box = $('dnc-hadiah-validasi-box');
  if (!box) return stat;

  box.classList.remove('aman', 'peringatan', 'bahaya');
  if (stat.saldoBersih <= 0) {
    box.classList.add('peringatan');
    box.innerHTML = `
      <span>Saldo Bersih masih Rp 0</span>
      <span class="dnc-hadiah-validasi-detail">Isi Jumlah Event, Biaya per Event, dan Total Lapak di atas untuk menghitung nominal hadiah otomatis.</span>
    `;
  } else if (stat.selisihNominal < -1) {
    const lebihRp = Math.max(0, stat.totalNominal - stat.saldoBersih);
    box.classList.add('peringatan');
    box.innerHTML = `
      <span>Pembulatan Melebihi Saldo Bersih (${esc(formatRupiah(lebihRp))})</span>
      <span class="dnc-hadiah-validasi-detail">Gunakan opsi "Tanpa Pembulatan (Presisi)" agar total distribusi kembali tepat sama dengan Saldo Bersih.</span>
    `;
  } else {
    box.classList.add('aman');
    const ketBulat = Number(cfg.pembulatan || 0) > 0
      ? `Pembulatan ${formatRupiah(cfg.pembulatan)} aktif — Biaya tak terduga menyerap selisih pembulatan secara otomatis.`
      : '14 kategori terkunci permanen (100,00%). Nominal otomatis mengikuti perubahan Saldo Bersih.';
    box.innerHTML = `
      <span>Distribusi Hadiah Terkunci Pas 100% (${esc(formatRupiah(stat.totalNominal))})</span>
      <span class="dnc-hadiah-validasi-detail">${esc(ketBulat)}</span>
    `;
  }
  return stat;
}

function renderTabelHadiahM4() {
  const cfg = dapatkanKonfigurasiHadiahAktif();
  const tbody = $('dnc-tabel-hadiah');
  if (!tbody) return;

  tbody.innerHTML = cfg.kategori.map((item, idx) => {
    const rowCls = item.isTakTerduga
      ? ' class="dnc-hadiah-row-takterduga"'
      : item.isPoin
        ? ' class="dnc-hadiah-row-poin"'
        : '';
    const tagTambahan = item.isTakTerduga
      ? '<span class="dnc-hadiah-tag-auto">Penyeimbang</span>'
      : '';

    return `
      <tr${rowCls}>
        <td data-label="No" class="dnc-tabular"><strong>${idx + 1}</strong></td>
        <td data-label="Kategori Hadiah">
          <div class="dnc-hadiah-nama-tetap">
            <span>${esc(item.nama)}</span>
            ${tagTambahan}
          </div>
        </td>
        <td data-label="Persentase (%)" style="text-align:right;">
          <span class="dnc-hadiah-nilai-tetap persen">${esc(formatPersenId(item.persen))}</span>
        </td>
        <td data-label="Nominal Hadiah (Rp)" style="text-align:right;">
          <span class="dnc-hadiah-nilai-tetap nominal">${esc(formatRupiah(item.nominal))}</span>
        </td>
        <td data-label="Status">
          <span class="dnc-hadiah-tag-kunci">Terkunci</span>
        </td>
      </tr>
    `;
  }).join('');

  renderRingkasanDanValidasiHadiahM4();
}

function renderKalkulatorHadiahM4() {
  const cfg = dapatkanKonfigurasiHadiahAktif();
  const isAdmin = apakahAdminOwner();
  if ($('dnc-hadiah-jumlah-event')) {
    $('dnc-hadiah-jumlah-event').value = String(cfg.jumlahEvent);
    $('dnc-hadiah-jumlah-event').disabled = !isAdmin;
  }
  if ($('dnc-hadiah-biaya-event')) {
    $('dnc-hadiah-biaya-event').value = String(cfg.biayaEvent);
    $('dnc-hadiah-biaya-event').disabled = !isAdmin;
  }
  if ($('dnc-hadiah-total-lapak')) {
    $('dnc-hadiah-total-lapak').value = String(cfg.totalLapak);
    $('dnc-hadiah-total-lapak').disabled = !isAdmin;
  }
  if ($('dnc-hadiah-persen-panitia')) {
    $('dnc-hadiah-persen-panitia').value = String(cfg.persenPanitia);
    $('dnc-hadiah-persen-panitia').disabled = !isAdmin;
  }
  if ($('dnc-hadiah-auto-balance')) {
    $('dnc-hadiah-auto-balance').checked = true;
    $('dnc-hadiah-auto-balance').disabled = true;
  }
  if ($('dnc-hadiah-pembulatan')) {
    $('dnc-hadiah-pembulatan').value = String(cfg.pembulatan || 0);
    $('dnc-hadiah-pembulatan').disabled = !isAdmin;
  }
  ['dnc-btn-simpan-hadiah', 'dnc-btn-reset-hadiah', 'dnc-btn-sinkron-event-hadiah', 'dnc-btn-sinkron-lapak-hadiah', 'dnc-btn-terapkan-dana-realita'].forEach(idBtn => {
    $(idBtn)?.classList.toggle('dnc-disembunyikan', !isAdmin);
  });
  renderTabelHadiahM4();
}

function perbaruiParameterHadiahDariForm() {
  if (!apakahAdminOwner()) return;
  const cfg = dapatkanKonfigurasiHadiahAktif();
  cfg.jumlahEvent = Math.max(0, Math.round(Number($('dnc-hadiah-jumlah-event')?.value || 0)));
  cfg.biayaEvent = Math.max(0, Math.round(Number($('dnc-hadiah-biaya-event')?.value || 0)));
  cfg.totalLapak = normalisasiDesimalLapak($('dnc-hadiah-total-lapak')?.value, 0);
  cfg.persenPanitia = Math.min(100, Math.max(0, Number($('dnc-hadiah-persen-panitia')?.value || 0)));
  cfg.pembulatan = Number($('dnc-hadiah-pembulatan')?.value || 0);
  hitungUlangSemuaHadiah(cfg);
  renderTabelHadiahM4();
}

async function muatSegarDataRealitaHadiahM4() {
  const [daftarJadwal, daftarPendaftaran, daftarTangkapan] = await Promise.all([
    dbList(COLLECTIONS.JADWAL, { limit: 200 }),
    dbList(COLLECTIONS.PENDAFTARAN, { limit: 1000 }).catch(() => []),
    dbList(COLLECTIONS.TANGKAPAN, { limit: 400 })
  ]);
  stateMemori.jadwal = daftarJadwal;
  stateMemori.pendaftaran = daftarPendaftaran;
  stateMemori.tangkapan = daftarTangkapan;
  return hitungRealitaLapakEventKhusus(daftarJadwal, daftarPendaftaran, daftarTangkapan);
}

async function sinkronkanJumlahEventHadiahM4() {
  if (!wajibAdminOwner('menyinkronkan parameter hadiah')) return;
  await denganLoading($('dnc-btn-sinkron-event-hadiah'), 'Menyinkronkan...', async () => {
    const realita = await muatSegarDataRealitaHadiahM4();
    if (realita.jumlahEventKhusus === 0) {
      renderInfoRealitaHadiahM4();
      tampilkanToast('Belum ada jadwal berjenis Event Khusus di database untuk disinkronkan.', 'info');
      return;
    }

    const cfg = dapatkanKonfigurasiHadiahAktif();
    cfg.jumlahEvent = realita.jumlahEventKhusus;
    if ($('dnc-hadiah-jumlah-event')) $('dnc-hadiah-jumlah-event').value = String(realita.jumlahEventKhusus);

    if (realita.eventTerdata > 0) {
      cfg.totalLapak = realita.rataRataTerisi;
      if ($('dnc-hadiah-total-lapak')) $('dnc-hadiah-total-lapak').value = String(realita.rataRataTerisi);
    }

    hitungUlangSemuaHadiah(cfg);
    renderTabelHadiahM4();

    if (realita.eventTerdata > 0) {
      tampilkanToast(`Sinkron berhasil: ${realita.jumlahEventKhusus} Event Khusus & rata-rata ${formatAngkaHadiahId(realita.rataRataTerisi, 2)} lapak/event (${realita.totalLapakTerisi} lapak terisi).`);
    } else {
      tampilkanToast(`Jumlah Event Khusus disinkronkan: ${realita.jumlahEventKhusus} jadwal (belum ada data lapak terisi).`, 'info');
    }
  });
}

async function sinkronkanLapakRealitaHadiahM4() {
  if (!wajibAdminOwner('menyinkronkan realita lapak hadiah')) return;
  await denganLoading($('dnc-btn-sinkron-lapak-hadiah'), 'Menghitung...', async () => {
    const realita = await muatSegarDataRealitaHadiahM4();
    renderInfoRealitaHadiahM4();

    if (realita.jumlahEventKhusus === 0) {
      tampilkanToast('Belum ada jadwal berjenis Event Khusus di database.', 'info');
      return;
    }
    if (realita.eventTerdata === 0) {
      tampilkanToast('Belum ada data pendaftaran atau penimbangan lapak pada Event Khusus.', 'info');
      return;
    }

    const cfg = dapatkanKonfigurasiHadiahAktif();
    cfg.totalLapak = realita.rataRataTerisi;
    if ($('dnc-hadiah-total-lapak')) $('dnc-hadiah-total-lapak').value = String(realita.rataRataTerisi);
    hitungUlangSemuaHadiah(cfg);
    renderTabelHadiahM4();
    tampilkanToast(`Realita lapak disinkronkan: rata-rata ${formatAngkaHadiahId(realita.rataRataTerisi, 2)} lapak/event dari ${realita.totalLapakTerisi} lapak terisi (${realita.eventTerdata} event).`);
  });
}

async function terapkanDanaRealitaHadiahM4() {
  if (!wajibAdminOwner('menerapkan dana hadiah tahunan realita')) return;
  await denganLoading($('dnc-btn-terapkan-dana-realita'), 'Menyinkronkan...', async () => {
    await muatSegarDataRealitaHadiahM4();
    const dana = hitungDanaHadiahTahunanRealita();
    renderInfoRealitaHadiahM4();
    renderInfoRealitaDanaHadiahM4();

    if (dana.totalDanaTahunan <= 0 || dana.jumlahEventLunas <= 0) {
      tampilkanToast('Belum ada setoran Event Khusus berstatus Lunas di menu Keuangan.', 'info');
      return;
    }

    const cfg = dapatkanKonfigurasiHadiahAktif();
    cfg.jumlahEvent = dana.jumlahEventLunas;
    cfg.biayaEvent = 20000;
    cfg.totalLapak = dana.rataRataLapakLunas;

    if ($('dnc-hadiah-jumlah-event')) $('dnc-hadiah-jumlah-event').value = String(cfg.jumlahEvent);
    if ($('dnc-hadiah-biaya-event')) $('dnc-hadiah-biaya-event').value = String(cfg.biayaEvent);
    if ($('dnc-hadiah-total-lapak')) $('dnc-hadiah-total-lapak').value = String(cfg.totalLapak);

    hitungUlangSemuaHadiah(cfg);
    renderTabelHadiahM4();
    tampilkanToast(`Dana Realita diterapkan: ${formatRupiah(dana.totalDanaTahunan)} (${dana.jumlahEventLunas} Event Khusus × rata-rata ${formatAngkaHadiahId(dana.rataRataLapakLunas, 2)} lapak lunas). Klik "Simpan Parameter" jika ingin menyimpan permanen.`);
  });
}

function resetPresetHadiahM4() {
  if (!wajibAdminOwner('mereset parameter hadiah')) return;
  bukaKonfirmasi(
    'Reset Parameter Default Hadiah',
    'Kembalikan seluruh parameter sumber dana ke default (312 event, Rp 20.000, 60 lapak, panitia 10%, tanpa pembulatan)? Persentase 14 kategori tetap terkunci.',
    'Reset Parameter',
    () => {
      stateMemori.hadiahTahunan = buatPresetHadiahDefault();
      renderKalkulatorHadiahM4();
      tampilkanToast('Parameter default hadiah dimuat (Saldo Bersih Rp 336.960.000). Klik "Simpan Parameter" untuk menyimpan ke database.', 'info');
    }
  );
}

async function simpanKonfigurasiHadiahM4() {
  if (!wajibAdminOwner('menyimpan parameter hadiah tahunan')) return;
  const cfg = dapatkanKonfigurasiHadiahAktif();
  hitungUlangSemuaHadiah(cfg);
  const stat = hitungTotalDistribusiHadiah(cfg);

  const payload = {
    jumlahEvent: stat.jumlahEvent,
    biayaEvent: stat.biayaEvent,
    totalLapak: stat.totalLapak,
    persenPanitia: stat.persenPanitia,
    autoBalance: true,
    pembulatan: Number(cfg.pembulatan || 0),
    totalBruto: stat.totalBruto,
    potonganPanitia: stat.potonganPanitia,
    saldoBersih: stat.saldoBersih,
    totalPersen: stat.totalPersen,
    totalNominal: stat.totalNominal,
    kategori: cfg.kategori.map(k => ({
      id: k.id,
      nama: k.nama,
      persen: k.persen,
      nominal: Math.max(0, Math.round(Number(k.nominal) || 0)),
      isPoin: Boolean(k.isPoin),
      isTakTerduga: Boolean(k.isTakTerduga)
    })),
    diperbarui: new Date().toISOString()
  };

  await denganLoading($('dnc-btn-simpan-hadiah'), 'Menyimpan...', async () => {
    const saved = await dbCreate(COLLECTIONS.PENGATURAN, payload, DOC_HADIAH_TAHUNAN);
    stateMemori.hadiahTahunan = normalisasiKonfigurasiHadiah(saved);
    renderKalkulatorHadiahM4();
    tampilkanToast('Parameter Perhitungan Hadiah Tahunan berhasil disimpan.');
  });
}

// ===== BLOK: DNC_M5_KEUANGAN_KANTIN =====
async function muatDataM5(paksa = false) {
  if (sudahDimuat['DNC-M5'] && !paksa) return;
  const isKantinOnly = penggunaAktif?.role === 'Petugas Kantin';

  if (isKantinOnly) {
    const [pemancing, produk, transaksi] = await Promise.all([
      dbList(COLLECTIONS.PEMANCING, { limit: 300 }),
      dbList(COLLECTIONS.PRODUK, { limit: 200 }),
      dbList(COLLECTIONS.TRANSAKSI, { whereEq: { sumberKas: 'Penjualan Kantin' }, limit: 250 })
    ]);
    stateMemori.pemancing = pemancing;
    stateMemori.produk = produk;
    stateMemori.transaksi = transaksi;
  } else {
    const [jadwal, pemancing, pendaftaran, produk, transaksi] = await Promise.all([
      dbList(COLLECTIONS.JADWAL, { limit: 200 }),
      dbList(COLLECTIONS.PEMANCING, { limit: 300 }),
      dbList(COLLECTIONS.PENDAFTARAN, { limit: 1000 }),
      dbList(COLLECTIONS.PRODUK, { limit: 200 }),
      dbList(COLLECTIONS.TRANSAKSI, { limit: 1000 })
    ]);
    stateMemori.jadwal = jadwal;
    stateMemori.pemancing = pemancing;
    stateMemori.pendaftaran = pendaftaran;
    stateMemori.produk = produk;
    stateMemori.transaksi = transaksi;
  }

  terapkanAksesTabM5(penggunaAktif?.role || 'Admin');
  isiDropdownM5();
  if (!isKantinOnly) {
    renderRingkasanDistribusiM5();
    renderTabelTagihanPendaftaran();
    renderRekapHadiahSesiM5();
    renderTabelPendaftaran();
    renderTabelArusKas();
  }
  renderKeranjangKantin();
  renderTabelTagihanKantin();
  renderTabelRiwayatKantin();
  renderTabelProduk();
  sudahDimuat['DNC-M5'] = true;
}

function renderDropdownProdukKasir() {
  const selProd = $('dnc-kasir-produk');
  if (!selProd) return;
  const fKat = $('dnc-kasir-filter-kategori')?.value || '';
  const nilaiLama = selProd.value;
  const aktif = stateMemori.produk.filter(p => {
    if (p.statusAktif === false) return false;
    if (fKat && p.kategoriProduk !== fKat) return false;
    return true;
  });
  selProd.innerHTML = `<option value="">-- Pilih Produk --</option>` + aktif
    .map(p => `<option value="${esc(p.id)}">${esc(p.namaProduk)} — ${esc(formatRupiah(p.hargaJual))} (Stok: ${p.stok})</option>`).join('');
  if (nilaiLama && aktif.some(p => p.id === nilaiLama)) {
    selProd.value = nilaiLama;
  }
}

function isiDropdownM5() {
  const fLomba = $('dnc-filter-daftar-lomba');
  if (fLomba) {
    const lama = fLomba.value;
    fLomba.innerHTML = `<option value="">Semua Lomba</option>` + stateMemori.jadwal
      .map(j => `<option value="${esc(j.id)}">${esc(j.kodeLomba)} - ${esc(j.namaLomba)} [${esc(dapatkanLabelSesiLomba(j))}]</option>`).join('');
    fLomba.value = lama;
  }

  renderDropdownProdukKasir();

  const selPmc = $('dnc-kasir-pemancing');
  if (selPmc) {
    const lamaPmc = selPmc.value;
    selPmc.innerHTML = `<option value="">Pembeli Umum</option>` + stateMemori.pemancing
      .map(p => `<option value="${esc(p.id)}">${esc(p.namaPemancing)} (${esc(p.kodePemancing)})</option>`).join('');
    if (lamaPmc) selPmc.value = lamaPmc;
  }
}

function renderTabelTagihanPendaftaran() {
  if (!$('dnc-tabel-tagihan-pendaftaran')) return;
  const q = teks($('dnc-cari-tagihan-pendaftaran')?.value);
  const belumLunas = stateMemori.pendaftaran
    .filter(r => r.statusBayar !== 'Lunas')
    .filter(r => {
      if (!q) return true;
      const blok = deteksiBlokLapak(r);
      return teks(`${r.namaPemancingSnapshot} ${r.namaLombaSnapshot} ${r.sesiDiikuti} ${blok} ${r.nomorLapak}`).includes(q);
    });

  const pesertaUnik = new Set(belumLunas.map(r => r.pemancingId || r.namaPemancingSnapshot)).size;
  const totalNominal = belumLunas.reduce((acc, r) => acc + Math.max(0, Number(r.nominalBiaya || 0)), 0);
  if ($('dnc-tagihan-daftar-total-peserta')) $('dnc-tagihan-daftar-total-peserta').textContent = `${pesertaUnik} pemancing`;
  if ($('dnc-tagihan-daftar-total-item')) $('dnc-tagihan-daftar-total-item').textContent = `${belumLunas.length} tagihan sesi`;
  if ($('dnc-tagihan-daftar-total-nominal')) $('dnc-tagihan-daftar-total-nominal').textContent = `Total Tagihan: ${formatRupiah(totalNominal)}`;

  const bolehLunasi = apakahBolehLunasiPendaftaran();
  renderTabelDnc(
    'dnc-tabel-tagihan-pendaftaran',
    ['Tanggal', 'Lomba / Sesi', 'Pemancing / Lapak', 'Biaya Tagihan', 'Aksi'],
    belumLunas,
    r => {
      const blok = deteksiBlokLapak(r);
      const tombolAksi = [];
      if (bolehLunasi) {
        tombolAksi.push(`<button type="button" class="dnc-tombol dnc-tombol-sukses dnc-tombol-kecil" data-action="lunasi-daftar" data-id="${esc(r.id)}">Lunasi</button>`);
      }
      if (apakahAdminOwner()) {
        tombolAksi.push(`<button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="edit-daftar" data-id="${esc(r.id)}">Ubah</button>`);
      }
      const aksiHtml = tombolAksi.length > 0
        ? `<div class="dnc-tagihan-aksi-grup">${tombolAksi.join('')}</div>`
        : '<span class="dnc-badge dnc-badge-netral">Menunggu Keuangan</span>';
      return [
        esc(formatTanggal(r.tanggalBayar)),
        `<strong>${esc(r.namaLombaSnapshot)}</strong><br><small style="color:var(--text-muted);">${esc(r.sesiDiikuti || '-')}</small>`,
        `<strong>${esc(r.namaPemancingSnapshot)}</strong><br><small style="color:var(--text-muted);">${esc(formatLabelLapak(blok, r.nomorLapak))}</small>`,
        `<span class="dnc-tagihan-total-pill">${esc(formatRupiah(r.nominalBiaya))}</span>`,
        aksiHtml
      ];
    },
    q ? 'Tidak ada tagihan biaya pendaftaran yang cocok dengan pencarian.' : 'Tidak ada tagihan biaya pendaftaran yang belum lunas.'
  );
}

function renderRingkasanDistribusiM5() {
  if (!$('dnc-dist-total-empang')) return;
  let totalEmpang = 0;
  let totalHadiahSesi = 0;
  let totalTahunan = 0;
  let jmlLunas = 0;
  let jmlSlotSesi = 0;
  let jmlSlotEventKhusus = 0;
  const kelompokSesiSet = new Set();

  for (const reg of stateMemori.pendaftaran) {
    if (reg.statusBayar !== 'Lunas') continue;
    jmlLunas += 1;
    const dist = hitungDistribusiBiayaLomba(reg);
    totalEmpang += dist.totalEmpang;
    totalHadiahSesi += dist.totalHadiahSesi;
    totalTahunan += dist.totalTahunan;
    for (const s of dist.rincianSesi) {
      jmlSlotSesi += 1;
      kelompokSesiSet.add(`${dist.tanggalSesi}|${dist.lombaId}|${s.sesiKe}`);
      if (s.tahunan > 0) jmlSlotEventKhusus += 1;
    }
  }

  $('dnc-dist-total-empang').textContent = formatRupiah(totalEmpang);
  if ($('dnc-dist-sub-empang')) {
    $('dnc-dist-sub-empang').textContent = `Dari ${jmlLunas} pendaftaran lunas (${jmlSlotSesi} slot sesi)`;
  }
  if ($('dnc-dist-total-hadiah-sesi')) $('dnc-dist-total-hadiah-sesi').textContent = formatRupiah(totalHadiahSesi);
  if ($('dnc-dist-sub-hadiah-sesi')) {
    $('dnc-dist-sub-hadiah-sesi').textContent = `Tersebar di ${kelompokSesiSet.size} kelompok tanggal & sesi`;
  }
  if ($('dnc-dist-total-tahunan')) $('dnc-dist-total-tahunan').textContent = formatRupiah(totalTahunan);
  if ($('dnc-dist-sub-tahunan')) {
    $('dnc-dist-sub-tahunan').textContent = jmlSlotEventKhusus > 0
      ? `${jmlSlotEventKhusus} slot Event Khusus lunas × Rp 20.000 → M4 Hadiah Tahunan`
      : 'Rp 20.000/peserta Event Khusus lunas → M4 Hadiah Tahunan';
  }
}

function renderRekapHadiahSesiM5() {
  if (!$('dnc-tabel-rekap-hadiah-sesi')) return;
  const fTanggal = $('dnc-filter-rekap-hadiah-tanggal')?.value || '';
  const fSesi = $('dnc-filter-rekap-hadiah-sesi')?.value || '';
  const petaGrup = new Map();

  for (const reg of stateMemori.pendaftaran) {
    if (reg.statusBayar !== 'Lunas') continue;
    const dist = hitungDistribusiBiayaLomba(reg);
    if (fTanggal && dist.tanggalSesi !== fTanggal) continue;

    for (const s of dist.rincianSesi) {
      if (fSesi && s.sesiKe !== fSesi) continue;
      const key = `${dist.tanggalSesi}|${dist.lombaId || dist.namaLomba}|${s.sesiKe}`;
      if (!petaGrup.has(key)) {
        petaGrup.set(key, {
          tanggalSesi: dist.tanggalSesi,
          namaLomba: dist.namaLomba,
          jenisLomba: dist.jenisLomba,
          sesiKe: s.sesiKe,
          labelHadiah: s.labelHadiah,
          peserta: 0,
          empang: 0,
          hadiahSesi: 0,
          tahunan: 0,
          total: 0
        });
      }
      const g = petaGrup.get(key);
      g.peserta += 1;
      g.empang += s.empang;
      g.hadiahSesi += s.hadiahSesi;
      g.tahunan += s.tahunan;
      g.total += s.total;
    }
  }

  const daftarGrup = Array.from(petaGrup.values()).sort((a, b) => {
    const cmpTgl = String(b.tanggalSesi).localeCompare(String(a.tanggalSesi));
    if (cmpTgl !== 0) return cmpTgl;
    return String(a.sesiKe).localeCompare(String(b.sesiKe));
  });

  renderTabelDnc(
    'dnc-tabel-rekap-hadiah-sesi',
    ['Tanggal', 'Lomba & Jenis', 'Sesi / Kelompok Hadiah', 'Peserta Lunas', 'Saldo Empang', 'Hadiah Sesi', 'Hadiah Tahunan', 'Total Lunas'],
    daftarGrup,
    g => [
      esc(formatTanggal(g.tanggalSesi)),
      `<strong>${esc(g.namaLomba)}</strong><br><span class="dnc-badge ${kelasBadgeJenisLomba(g.jenisLomba)}">${esc(g.jenisLomba)}</span>`,
      `<span class="dnc-badge ${kelasBadgeSesiLomba(g.sesiKe)}">${esc(g.sesiKe)}</span><br><small style="color:var(--text-muted);">${esc(g.labelHadiah)}</small>`,
      `<span class="dnc-tabular"><strong>${g.peserta}</strong> peserta</span>`,
      `<span class="dnc-distribusi-badge-empang dnc-tabular">${esc(formatRupiah(g.empang))}</span>`,
      `<span class="dnc-distribusi-badge-hadiah dnc-tabular">${esc(formatRupiah(g.hadiahSesi))}</span>`,
      g.tahunan > 0
        ? `<span class="dnc-distribusi-badge-tahunan dnc-tabular">${esc(formatRupiah(g.tahunan))}</span>`
        : '<span style="color:var(--text-muted);">Rp 0</span>',
      `<strong class="dnc-tabular">${esc(formatRupiah(g.total))}</strong>`
    ],
    (fTanggal || fSesi)
      ? 'Tidak ada rekap distribusi yang cocok dengan filter tanggal/sesi.'
      : 'Belum ada biaya lomba yang lunas.'
  );
}

function bukaModalPelunasanPendaftaran(id) {
  if (!apakahBolehLunasiPendaftaran()) {
    tampilkanToast('Akses dibatasi: hanya Admin Keuangan atau Admin yang dapat melunasi tagihan biaya pendaftaran.', 'error');
    return;
  }
  const reg = stateMemori.pendaftaran.find(r => r.id === id);
  if (!reg) return;
  if (reg.statusBayar === 'Lunas') {
    tampilkanToast('Tagihan biaya pendaftaran ini sudah berstatus Lunas.', 'info');
    return;
  }
  const blok = deteksiBlokLapak(reg) || 'Lapak A';
  const ringkasanHtml = `
    <div class="dnc-modal-tagihan-box">
      <div class="dnc-modal-tagihan-header">
        <div>
          <strong>${esc(reg.namaPemancingSnapshot)}</strong>
          <span class="dnc-tagihan-rincian-meta">${esc(reg.namaLombaSnapshot)} • ${esc(reg.sesiDiikuti || '-')} • ${esc(formatLabelLapak(blok, reg.nomorLapak))}</span>
        </div>
        <span class="dnc-tagihan-total-pill">${esc(formatRupiah(reg.nominalBiaya))}</span>
      </div>
    </div>
    <div id="dnc-modal-preview-distribusi-lunas"></div>`;

  bukaModalFormDnc({
    judul: 'Pelunasan Biaya Pendaftaran Lomba',
    teksSimpan: 'Konfirmasi Lunas & Masuk Kas',
    fields: [
      { name: 'nominalBiaya', label: 'Nominal Pelunasan (Rp)', type: 'number', required: true, min: 0, value: Math.max(0, Number(reg.nominalBiaya || 0)) },
      { name: 'metodeBayar', label: 'Metode Pembayaran', type: 'select', required: true, value: 'Tunai', options: ['Tunai', 'Transfer', 'QRIS'] },
      { name: 'tanggalBayar', label: 'Tanggal Pelunasan', type: 'date', required: true, value: hariIniIso(), help: 'Nominal otomatis dipecah ke transaksi Saldo Empang, Hadiah Sesi, dan Hadiah Tahunan (khusus Event Khusus).' }
    ],
    onRender: wadah => {
      wadah.insertAdjacentHTML('afterbegin', ringkasanHtml);
      const previewEl = wadah.querySelector('#dnc-modal-preview-distribusi-lunas');
      const inpNominal = wadah.querySelector('[name="nominalBiaya"]');
      const perbaruiPreview = () => {
        if (!previewEl) return;
        const nom = Math.max(0, Number(inpNominal?.value ?? reg.nominalBiaya ?? 0));
        previewEl.innerHTML = renderHtmlPreviewDistribusi(hitungDistribusiBiayaLomba(reg, null, nom));
      };
      inpNominal?.addEventListener('input', perbaruiPreview);
      perbaruiPreview();
    },
    onSubmit: async val => {
      if (!apakahBolehLunasiPendaftaran()) throw new Error('Akses ditolak: hanya Admin Keuangan atau Admin yang dapat melunasi tagihan pendaftaran.');
      const pelunas = penggunaAktif?.namaLengkap || penggunaAktif?.role || 'Admin Keuangan';
      const nominalFinal = Math.max(0, Number(val.nominalBiaya || 0));
      const payloadUpdate = {
        nominalBiaya: nominalFinal,
        statusBayar: 'Lunas',
        metodeBayar: val.metodeBayar || 'Tunai',
        tanggalBayar: val.tanggalBayar || hariIniIso(),
        dilunasiOleh: pelunas,
        dilunasiPada: new Date().toISOString()
      };
      await dbUpdate(COLLECTIONS.PENDAFTARAN, reg.id, payloadUpdate);
      const regFinal = { ...reg, ...payloadUpdate, id: reg.id };
      await sinkronkanTransaksiBiayaLomba(regFinal);
      const dist = hitungDistribusiBiayaLomba(regFinal);
      tandaiSemuaKotor('DNC-M1', 'DNC-M3', 'DNC-M4');
      await muatDataM5(true);
      const infoTahunan = dist.totalTahunan > 0 ? `, Tahunan ${formatRupiah(dist.totalTahunan)}` : '';
      tampilkanToast(`Lunas ${reg.namaPemancingSnapshot}: Empang ${formatRupiah(dist.totalEmpang)}, Hadiah Sesi ${formatRupiah(dist.totalHadiahSesi)}${infoTahunan}.`);
    }
  });
}

function renderTabelPendaftaran() {
  const q = teks($('dnc-cari-daftar')?.value);
  const fLomba = $('dnc-filter-daftar-lomba')?.value || '';
  const fStatus = $('dnc-filter-daftar-status')?.value || '';

  const filtered = stateMemori.pendaftaran.filter(r => {
    const blok = deteksiBlokLapak(r);
    if (fLomba && r.lombaId !== fLomba) return false;
    if (fStatus && r.statusBayar !== fStatus) return false;
    if (q && !teks(`${r.namaPemancingSnapshot} ${r.namaLombaSnapshot} ${blok} ${r.nomorLapak}`).includes(q)) return false;
    return true;
  });

  renderTabelDnc(
    'dnc-tabel-pendaftaran',
    ['Tanggal', 'Lomba', 'Pemancing', 'Lapak / Sesi', 'Biaya', 'Alokasi Dana', 'Metode', 'Status', 'Aksi'],
    filtered,
    r => {
      const dist = hitungDistribusiBiayaLomba(r);
      const badgeAlokasi = [
        `<span class="dnc-distribusi-badge-empang">Empang ${esc(formatRupiah(dist.totalEmpang))}</span>`,
        `<span class="dnc-distribusi-badge-hadiah">Hadiah ${esc(formatRupiah(dist.totalHadiahSesi))}</span>`
      ];
      if (dist.totalTahunan > 0) {
        badgeAlokasi.push(`<span class="dnc-distribusi-badge-tahunan">Tahunan ${esc(formatRupiah(dist.totalTahunan))}</span>`);
      }
      const ketAlokasi = r.statusBayar === 'Lunas'
        ? ''
        : '<small style="color:var(--text-muted);display:block;margin-top:3px;">Estimasi saat lunas</small>';

      return [
        esc(formatTanggal(r.tanggalBayar)),
        `${esc(r.namaLombaSnapshot)}<br><small style="color:var(--text-muted);">${esc(dist.jenisLomba)}</small>`,
        `<strong>${esc(r.namaPemancingSnapshot)}</strong>`,
        `${esc(formatLabelLapak(deteksiBlokLapak(r), r.nomorLapak))}<br><small style="color:var(--text-muted);">${esc(r.sesiDiikuti)}</small>`,
        `<span class="dnc-tabular"><strong>${esc(formatRupiah(r.nominalBiaya))}</strong></span>`,
        `<div style="display:flex;flex-wrap:wrap;gap:4px;">${badgeAlokasi.join('')}</div>${ketAlokasi}`,
        esc(r.metodeBayar),
        `<span class="dnc-badge ${r.statusBayar === 'Lunas' ? 'dnc-badge-sukses' : 'dnc-badge-peringatan'}">${esc(r.statusBayar)}</span>`,
        (() => {
          const btns = [];
          if (r.statusBayar !== 'Lunas' && apakahBolehLunasiPendaftaran()) {
            btns.push(`<button type="button" class="dnc-tombol dnc-tombol-sukses dnc-tombol-kecil" data-action="lunasi-daftar" data-id="${esc(r.id)}">Lunasi</button>`);
          }
          if (apakahAdminOwner()) {
            btns.push(`<button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="edit-daftar" data-id="${esc(r.id)}">Ubah</button>`);
            btns.push(`<button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="hapus-daftar" data-id="${esc(r.id)}">Hapus</button>`);
          }
          return btns.length > 0 ? `<div class="dnc-aksi-tumpuk">${btns.join('')}</div>` : htmlTagAksesAdmin();
        })()
      ];
    }
  );
}

function bukaFormPendaftaran(existing = null) {
  if (existing && !wajibAdminOwner('mengubah data pendaftaran lomba')) return;
  if (stateMemori.jadwal.length === 0) {
    tampilkanToast('Tambahkan jadwal lomba terlebih dahulu di menu Jadwal Lomba.', 'info');
    return;
  }
  if (stateMemori.pemancing.length === 0) {
    tampilkanToast('Belum ada data pemancing. Daftarkan pemancing baru saat Mulai Sesi atau tombol Data Pemancing di menu Lomba & Juara.', 'info');
    return;
  }
  const isEdit = Boolean(existing);
  const defaultLomba = existing ? stateMemori.jadwal.find(j => j.id === existing.lombaId) : stateMemori.jadwal[0];
  const blokAwal = existing ? (deteksiBlokLapak(existing) || 'Lapak A') : 'Lapak A';
  const defaultSesiDaftar = existing
    ? normalisasiDaftarSesiTeks(existing.sesiDiikuti)
    : (normalisasiNamaSesi(defaultLomba?.sesiLomba || '') || 'Sesi 1, Sesi 2, Sesi 3');

  bukaModalFormDnc({
    judul: isEdit ? 'Ubah Pendaftaran Lomba' : 'Tambah Pendaftaran Lomba',
    fields: [
      {
        name: 'lombaId', label: 'Jadwal Lomba', type: 'select', required: true,
        value: existing ? existing.lombaId : defaultLomba?.id,
        options: stateMemori.jadwal.map(j => ({ value: j.id, label: `${j.kodeLomba} - ${j.namaLomba} [${dapatkanLabelSesiLomba(j)}]` }))
      },
      {
        name: 'pemancingId', label: 'Pemancing', type: 'select', required: true,
        value: existing ? existing.pemancingId : stateMemori.pemancing[0]?.id,
        options: stateMemori.pemancing.map(p => ({ value: p.id, label: `${p.kodePemancing} - ${p.namaPemancing}` }))
      },
      {
        name: 'blokLapak', label: 'Blok Lapak', type: 'select', required: true,
        value: blokAwal,
        options: ['Lapak A', 'Lapak B'],
        help: 'Otomatis mendeteksi dari nomor lapak (1–30 = Lapak A, 31–60 = Lapak B, atau awalan huruf A/B).'
      },
      { name: 'nomorLapak', label: 'Nomor Lapak', type: 'text', required: true, value: existing ? existing.nomorLapak : '', placeholder: 'Contoh: 08 (Lapak A) atau 35 (Lapak B)' },
      {
        name: 'sesiDiikuti', label: 'Sesi yang Diikuti', type: 'checkboxes', required: true,
        value: defaultSesiDaftar,
        options: ['Sesi 1', 'Sesi 2', 'Sesi 3', 'Sesi Mingguan Malam 4 Jam', 'Sesi Mingguan Siang 3 Jam']
      },
      { name: 'nominalBiaya', label: 'Nominal Biaya Lomba (Rp)', type: 'number', required: true, min: 0, value: existing ? existing.nominalBiaya : (defaultLomba?.biayaDaftarDefault || 0) },
      { name: 'statusBayar', label: 'Status Pembayaran', type: 'select', required: true, value: existing ? existing.statusBayar : 'Lunas', options: ['Lunas', 'Belum Lunas'] },
      { name: 'metodeBayar', label: 'Metode Pembayaran', type: 'select', required: true, value: existing ? existing.metodeBayar : 'Tunai', options: ['Tunai', 'Transfer', 'QRIS'] },
      { name: 'tanggalBayar', label: 'Tanggal Bayar', type: 'date', required: true, value: existing ? existing.tanggalBayar : hariIniIso() }
    ],
    onRender: wadah => {
      const selBlok = wadah.querySelector('[name="blokLapak"]');
      const inpLapak = wadah.querySelector('[name="nomorLapak"]');
      if (inpLapak && selBlok) {
        inpLapak.addEventListener('input', () => {
          const auto = deteksiBlokLapak({ nomorLapak: inpLapak.value });
          if (auto) selBlok.value = auto;
        });
      }
      const selL = wadah.querySelector('[name="lombaId"]');
      const inpB = wadah.querySelector('[name="nominalBiaya"]');
      const cbs = Array.from(wadah.querySelectorAll('input[type="checkbox"][name="sesiDiikuti"]'));
      wadah.insertAdjacentHTML('beforeend', '<div id="dnc-modal-preview-distribusi-daftar"></div>');
      const previewBox = wadah.querySelector('#dnc-modal-preview-distribusi-daftar');

      const ambilSesiTercentang = () => cbs.filter(cb => cb.checked).map(cb => cb.value);
      const perbaruiPreviewDaftar = () => {
        if (!previewBox) return;
        const lmb = stateMemori.jadwal.find(j => j.id === selL?.value);
        const sesiDipilih = ambilSesiTercentang();
        if (!lmb || sesiDipilih.length === 0) {
          previewBox.innerHTML = '';
          return;
        }
        const dist = hitungDistribusiBiayaLomba(
          { lombaId: lmb.id, sesiDiikuti: sesiDipilih.join(', '), nominalBiaya: Number(inpB?.value || 0) },
          lmb,
          Number(inpB?.value || 0)
        );
        previewBox.innerHTML = renderHtmlPreviewDistribusi(dist);
      };

      const syncAturanSesiEvent = () => {
        const lmb = stateMemori.jadwal.find(j => j.id === selL?.value);
        const isEv = lmb?.jenisLomba === 'Event Khusus';
        cbs.forEach(cb => {
          if (cb.value === 'Sesi 3') {
            cb.disabled = isEv;
            if (isEv && cb.checked) cb.checked = false;
          }
        });
      };

      const syncLombaBaru = () => {
        const lmb = stateMemori.jadwal.find(j => j.id === selL?.value);
        if (!lmb) return;
        if (!isEdit && cbs.length > 0) {
          const sesiLmb = normalisasiNamaSesi(lmb.sesiLomba || '');
          const isEv = lmb.jenisLomba === 'Event Khusus';
          cbs.forEach(cb => {
            if (sesiLmb) {
              cb.checked = cb.value === sesiLmb;
            } else {
              cb.checked = isEv ? (cb.value === 'Sesi 1' || cb.value === 'Sesi 2') : !apakahSesiMingguanTerpisah(cb.value);
            }
          });
        }
        syncAturanSesiEvent();
        if (!isEdit && inpB) {
          const sesiDipilih = ambilSesiTercentang();
          inpB.value = String(hitungTarifDefaultLomba(sesiDipilih, lmb.jenisLomba) || lmb.biayaDaftarDefault || 0);
        }
        perbaruiPreviewDaftar();
      };

      selL?.addEventListener('change', syncLombaBaru);
      cbs.forEach(cb => cb.addEventListener('change', () => {
        const lmb = stateMemori.jadwal.find(j => j.id === selL?.value);
        if (!isEdit && lmb && inpB) {
          const sesiDipilih = ambilSesiTercentang();
          if (sesiDipilih.length > 0) {
            inpB.value = String(hitungTarifDefaultLomba(sesiDipilih, lmb.jenisLomba));
          }
        }
        perbaruiPreviewDaftar();
      }));
      inpB?.addEventListener('input', perbaruiPreviewDaftar);
      if (!isEdit) syncLombaBaru();
      else {
        syncAturanSesiEvent();
        perbaruiPreviewDaftar();
      }
    },
    onSubmit: async val => {
      if (!val.nomorLapak) throw new Error('Nomor lapak wajib diisi.');
      if (!val.sesiDiikuti || val.sesiDiikuti.length === 0) throw new Error('Pilih minimal satu sesi yang diikuti.');
      const lmb = stateMemori.jadwal.find(j => j.id === val.lombaId);
      const pmc = stateMemori.pemancing.find(p => p.id === val.pemancingId);
      if (!lmb || !pmc) throw new Error('Data lomba atau pemancing tidak valid.');
      if (lmb.jenisLomba === 'Event Khusus' && val.sesiDiikuti.includes('Sesi 3')) {
        throw new Error('Event Khusus hanya tersedia untuk Sesi 1 dan Sesi 2 (tidak ada Sesi 3 Event Khusus).');
      }
      const blokFinal = deteksiBlokLapak({ blokLapak: val.blokLapak, nomorLapak: val.nomorLapak }) || 'Lapak A';

      const payload = {
        lombaId: lmb.id,
        namaLombaSnapshot: lmb.namaLomba,
        pemancingId: pmc.id,
        namaPemancingSnapshot: pmc.namaPemancing,
        blokLapak: blokFinal,
        nomorLapak: val.nomorLapak,
        sesiDiikuti: val.sesiDiikuti.join(', '),
        nominalBiaya: Math.max(0, Number(val.nominalBiaya || 0)),
        statusBayar: val.statusBayar,
        metodeBayar: val.metodeBayar,
        tanggalBayar: val.tanggalBayar || hariIniIso()
      };

      let regSaved;
      if (isEdit) {
        await dbUpdate(COLLECTIONS.PENDAFTARAN, existing.id, payload);
        regSaved = { ...payload, id: existing.id };
      } else {
        regSaved = await dbCreate(COLLECTIONS.PENDAFTARAN, payload);
      }
      await sinkronkanTransaksiBiayaLomba(regSaved);
      tandaiSemuaKotor('DNC-M3', 'DNC-M4');
      await muatDataM5(true);
      tampilkanToast(isEdit ? 'Pendaftaran & kas lomba berhasil diperbarui.' : 'Pendaftaran lomba berhasil dicatat.');
    }
  });
}

async function hapusPendaftaran(id) {
  if (!wajibAdminOwner('menghapus data pendaftaran lomba')) return;
  const target = stateMemori.pendaftaran.find(r => r.id === id);
  if (!target) return;
  bukaKonfirmasi(
    'Hapus Pendaftaran',
    `Hapus pendaftaran ${target.namaPemancingSnapshot} pada ${target.namaLombaSnapshot}? Catatan kas terkait ikut dihapus.`,
    'Hapus',
    async () => {
      const trxList = await dbList(COLLECTIONS.TRANSAKSI, { whereEq: { referensiId: id }, limit: 20 });
      for (const trx of trxList) await dbDelete(COLLECTIONS.TRANSAKSI, trx.id);
      await dbDelete(COLLECTIONS.PENDAFTARAN, id);
      tandaiSemuaKotor('DNC-M1', 'DNC-M3', 'DNC-M4');
      await muatDataM5(true);
      tampilkanToast('Pendaftaran dan sinkronisasi kas berhasil dihapus.');
    }
  );
}

// --- Kasir Kantin ---
function tambahItemKeKeranjang() {
  const prodId = $('dnc-kasir-produk').value;
  const qty = Math.max(1, Math.round(Number($('dnc-kasir-qty').value || 1)));
  if (!prodId) {
    tampilkanToast('Pilih produk terlebih dahulu.', 'info');
    return;
  }
  const prod = stateMemori.produk.find(p => p.id === prodId);
  if (!prod) return;

  const existing = stateMemori.keranjangKantin.find(k => k.produkId === prodId);
  const totalQty = (existing ? existing.qty : 0) + qty;
  if (totalQty > Number(prod.stok || 0)) {
    tampilkanToast(`Stok ${prod.namaProduk} tidak cukup. Sisa stok: ${prod.stok}.`, 'error');
    return;
  }

  const labaUnit = dapatkanKeuntunganPerItemProduk(prod);
  if (existing) {
    existing.qty = totalQty;
    existing.hargaJual = Number(prod.hargaJual || 0);
    existing.subtotal = totalQty * Number(prod.hargaJual || 0);
    existing.keuntunganPerItem = labaUnit;
    existing.subtotalKeuntungan = totalQty * labaUnit;
  } else {
    stateMemori.keranjangKantin.push({
      produkId: prod.id,
      namaProduk: prod.namaProduk,
      hargaJual: Number(prod.hargaJual || 0),
      keuntunganPerItem: labaUnit,
      qty,
      subtotal: qty * Number(prod.hargaJual || 0),
      subtotalKeuntungan: qty * labaUnit
    });
  }
  $('dnc-kasir-qty').value = 1;
  renderKeranjangKantin();
}

function renderKeranjangKantin() {
  const wadah = $('dnc-keranjang-list');
  if (!wadah) return;
  if (stateMemori.keranjangKantin.length === 0) {
    wadah.innerHTML = `<p class="dnc-bantuan-field" style="margin:6px 0;">Keranjang masih kosong.</p>`;
    $('dnc-keranjang-total').textContent = 'Rp 0';
    if ($('dnc-keranjang-laba-total')) $('dnc-keranjang-laba-total').textContent = 'Rp 0';
    return;
  }
  let total = 0;
  let totalLaba = 0;
  wadah.innerHTML = stateMemori.keranjangKantin.map((item, idx) => {
    total += Number(item.subtotal || 0);
    const subLaba = Number.isFinite(Number(item.subtotalKeuntungan))
      ? Math.max(0, Number(item.subtotalKeuntungan))
      : Number(item.qty || 0) * Math.max(0, Number(item.keuntunganPerItem || 0));
    totalLaba += subLaba;
    return `
      <div class="dnc-keranjang-item">
        <div class="dnc-keranjang-info">
          <div class="dnc-keranjang-nama">${esc(item.namaProduk)}</div>
          <div class="dnc-keranjang-sub">${item.qty} × ${esc(formatRupiah(item.hargaJual))} = <strong>${esc(formatRupiah(item.subtotal))}</strong> · <span class="dnc-kantin-laba-chip">Laba ${esc(formatRupiah(subLaba))}</span></div>
        </div>
        <button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="hapus-item-keranjang" data-idx="${idx}">Hapus</button>
      </div>`;
  }).join('');
  $('dnc-keranjang-total').textContent = formatRupiah(total);
  if ($('dnc-keranjang-laba-total')) $('dnc-keranjang-laba-total').textContent = formatRupiah(totalLaba);
}

function kunciGrupTagihanKantin(t, petaPemancing) {
  if (t.pemancingId) {
    return {
      key: `pmc:${t.pemancingId}`,
      namaPembeli: t.namaPembeliSnapshot || petaPemancing.get(t.pemancingId) || 'Pemancing Terdaftar',
      tipePembeli: 'Pemancing'
    };
  }
  const catatanRapi = String(t.catatan || '').trim();
  return {
    key: catatanRapi ? `umum:${catatanRapi.toLowerCase()}` : `umum-nota:${t.id}`,
    namaPembeli: t.namaPembeliSnapshot || 'Pembeli Umum',
    tipePembeli: 'Umum'
  };
}

function susunDaftarTagihanAkumulasiKantin() {
  const petaPemancing = new Map(stateMemori.pemancing.map(p => [p.id, p.namaPemancing]));
  const petaGrup = new Map();
  for (const t of stateMemori.transaksi) {
    if (t.sumberKas !== 'Penjualan Kantin' || normalisasiStatusBayarTransaksi(t) !== 'Belum Bayar') continue;
    const info = kunciGrupTagihanKantin(t, petaPemancing);
    if (!petaGrup.has(info.key)) {
      petaGrup.set(info.key, {
        key: info.key, namaPembeli: info.namaPembeli, tipePembeli: info.tipePembeli,
        catatanSet: new Set(), transaksiList: [], totalNominal: 0, terbaru: ''
      });
    }
    const grup = petaGrup.get(info.key);
    if (t.catatan && String(t.catatan).trim()) grup.catatanSet.add(String(t.catatan).trim());
    grup.transaksiList.push(t);
    grup.totalNominal += Number(t.totalNominal || 0);
    const tglSort = String(t.dibuat || t.tanggalTransaksi || '');
    if (tglSort > grup.terbaru) grup.terbaru = tglSort;
  }
  return Array.from(petaGrup.values()).map(g => {
    g.transaksiList.sort((a, b) => String(b.tanggalTransaksi || '').localeCompare(String(a.tanggalTransaksi || '')) || String(b.nomorTransaksi || '').localeCompare(String(a.nomorTransaksi || '')));
    g.catatanRingkas = Array.from(g.catatanSet).join(' · ');
    return g;
  }).sort((a, b) => b.totalNominal - a.totalNominal || String(b.terbaru).localeCompare(String(a.terbaru)));
}

function htmlRincianTagihanList(transaksiList) {
  return `<ul class="dnc-tagihan-rincian-list">${transaksiList.map(t => `
    <li class="dnc-tagihan-rincian-item">
      <div>
        <span>${esc(t.detailItem)}</span>
        <span class="dnc-tagihan-rincian-meta">${esc(formatTanggal(t.tanggalTransaksi))} · ${esc(t.nomorTransaksi)}${t.catatan ? ` · ${esc(t.catatan)}` : ''}</span>
      </div>
      <strong class="dnc-tabular">${esc(formatRupiah(t.totalNominal))}</strong>
    </li>`).join('')}</ul>`;
}

function renderTabelTagihanKantin() {
  if (!$('dnc-tabel-tagihan-kantin')) return;
  const q = teks($('dnc-cari-tagihan-kantin')?.value);
  const filtered = susunDaftarTagihanAkumulasiKantin().filter(g => {
    if (!q) return true;
    const rincianTeks = g.transaksiList.map(t => `${t.nomorTransaksi} ${t.tanggalTransaksi} ${t.detailItem} ${t.catatan || ''}`).join(' ');
    return teks(`${g.namaPembeli} ${g.catatanRingkas} ${rincianTeks}`).includes(q);
  });

  const totalNota = filtered.reduce((acc, g) => acc + g.transaksiList.length, 0);
  const totalNominal = filtered.reduce((acc, g) => acc + g.totalNominal, 0);
  if ($('dnc-tagihan-total-pembeli')) $('dnc-tagihan-total-pembeli').textContent = `${filtered.length} pembeli`;
  if ($('dnc-tagihan-total-nota')) $('dnc-tagihan-total-nota').textContent = `${totalNota} nota`;
  if ($('dnc-tagihan-total-nominal')) $('dnc-tagihan-total-nominal').textContent = `Total Tagihan: ${formatRupiah(totalNominal)}`;

  const bolehLunasi = apakahBolehLunasiKantin();
  renderTabelDnc(
    'dnc-tabel-tagihan-kantin',
    ['Pembeli / Catatan', 'Jml Nota', 'Rincian Pembelian Belum Bayar', 'Total Tagihan', 'Aksi'],
    filtered,
    g => {
      const catatanHtml = g.catatanRingkas ? `<br><small style="color:var(--text-muted);">${esc(g.catatanRingkas)}</small>` : '';
      const badgeTipe = `<span class="dnc-badge ${g.tipePembeli === 'Pemancing' ? 'dnc-badge-primer' : 'dnc-badge-netral'}" style="margin-left:6px;">${esc(g.tipePembeli)}</span>`;
      const aksiHtml = bolehLunasi
        ? `<div class="dnc-tagihan-aksi-grup"><button type="button" class="dnc-tombol dnc-tombol-sukses dnc-tombol-kecil" data-action="lunasi-tagihan-grup" data-grup="${esc(g.key)}">Lunasi (${g.transaksiList.length})</button></div>`
        : `<span class="dnc-badge dnc-badge-netral">Menunggu Keuangan</span>`;
      return [
        `<strong>${esc(g.namaPembeli)}</strong>${badgeTipe}${catatanHtml}`,
        `<span class="dnc-badge dnc-badge-peringatan dnc-tabular">${g.transaksiList.length} nota</span>`,
        htmlRincianTagihanList(g.transaksiList),
        `<span class="dnc-tagihan-total-pill">${esc(formatRupiah(g.totalNominal))}</span>`,
        aksiHtml
      ];
    },
    q ? 'Tidak ada tagihan kantin yang cocok dengan pencarian.' : 'Tidak ada tagihan kantin yang belum dibayar.'
  );
}

function bukaModalPelunasanKantin(transaksiList, labelPembeli) {
  if (!apakahBolehLunasiKantin()) {
    tampilkanToast('Akses dibatasi: hanya Admin Keuangan atau Admin yang dapat memproses pelunasan tagihan kantin.', 'error');
    return;
  }
  const daftarBelumLunas = (transaksiList || []).filter(t => t && t.sumberKas === 'Penjualan Kantin' && normalisasiStatusBayarTransaksi(t) === 'Belum Bayar');
  if (daftarBelumLunas.length === 0) {
    tampilkanToast('Seluruh nota pada tagihan ini sudah berstatus Lunas.', 'info');
    return;
  }
  const totalTagihan = daftarBelumLunas.reduce((acc, t) => acc + Number(t.totalNominal || 0), 0);
  const ringkasanBoxHtml = `
    <div class="dnc-modal-tagihan-box">
      <div class="dnc-modal-tagihan-header">
        <div><strong>${esc(labelPembeli)}</strong><span class="dnc-tagihan-rincian-meta">${daftarBelumLunas.length} nota akumulasi belum dibayar</span></div>
        <span class="dnc-tagihan-total-pill">${esc(formatRupiah(totalTagihan))}</span>
      </div>
      ${htmlRincianTagihanList(daftarBelumLunas)}
    </div>`;

  bukaModalFormDnc({
    judul: 'Proses Pelunasan Tagihan Kantin',
    teksSimpan: `Konfirmasi Lunas (${formatRupiah(totalTagihan)})`,
    fields: [
      { name: 'metodeBayar', label: 'Metode Pembayaran', type: 'select', required: true, value: 'Tunai', options: ['Tunai', 'Transfer', 'QRIS'] },
      { name: 'tanggalPelunasan', label: 'Tanggal Pelunasan', type: 'date', required: true, value: hariIniIso(), help: 'Nominal akan masuk ke Dashboard & Rekap Arus Kas pada tanggal pelunasan ini.' },
      { name: 'catatanPelunasan', label: 'Catatan Pelunasan (Opsional)', type: 'text', value: '', placeholder: 'Contoh: Dibayar tunai di meja keuangan' }
    ],
    onRender: wadah => { wadah.insertAdjacentHTML('afterbegin', ringkasanBoxHtml); },
    onSubmit: async val => {
      if (!apakahBolehLunasiKantin()) throw new Error('Akses ditolak: hanya Admin Keuangan atau Admin yang dapat melunasi tagihan.');
      const pelunas = penggunaAktif?.namaLengkap || penggunaAktif?.role || 'Admin Keuangan';
      const waktuLunasIso = new Date().toISOString();
      const catatanLunas = String(val.catatanPelunasan || '').trim();
      for (const trx of daftarBelumLunas) {
        const catatanGabung = catatanLunas
          ? (trx.catatan ? `${trx.catatan} | Lunas: ${catatanLunas}` : `Lunas: ${catatanLunas}`)
          : (trx.catatan || '');
        await dbUpdate(COLLECTIONS.TRANSAKSI, trx.id, {
          statusBayar: 'Lunas',
          metodeBayar: val.metodeBayar,
          tanggalPelunasan: val.tanggalPelunasan,
          dilunasiOleh: pelunas,
          dilunasiPada: waktuLunasIso,
          catatan: catatanGabung
        });
      }
      tandaiSemuaKotor('DNC-M1');
      await muatDataM5(true);
      tampilkanToast(`Pelunasan ${daftarBelumLunas.length} nota (${formatRupiah(totalTagihan)}) untuk ${labelPembeli} berhasil diproses.`);
    }
  });
}

function lunasiTagihanGrupKantin(grupKey) {
  if (!grupKey) return;
  const grup = susunDaftarTagihanAkumulasiKantin().find(g => g.key === grupKey);
  if (!grup) {
    tampilkanToast('Tagihan yang dipilih sudah dilunasi atau tidak ditemukan.', 'info');
    return;
  }
  const label = grup.catatanRingkas ? `${grup.namaPembeli} (${grup.catatanRingkas})` : grup.namaPembeli;
  bukaModalPelunasanKantin(grup.transaksiList, label);
}

function lunasiSatuTransaksiKantin(id) {
  const trx = stateMemori.transaksi.find(t => t.id === id && t.sumberKas === 'Penjualan Kantin');
  if (!trx) return;
  const petaPemancing = new Map(stateMemori.pemancing.map(p => [p.id, p.namaPemancing]));
  const namaPembeli = trx.namaPembeliSnapshot || petaPemancing.get(trx.pemancingId) || 'Pembeli Umum';
  bukaModalPelunasanKantin([trx], trx.catatan ? `${namaPembeli} (${trx.catatan})` : namaPembeli);
}

function renderTabelRiwayatKantin() {
  const q = teks($('dnc-cari-riwayat-kantin')?.value);
  const fStatus = $('dnc-filter-status-kantin')?.value || '';
  const petaPemancing = new Map(stateMemori.pemancing.map(p => [p.id, p.namaPemancing]));
  const rows = stateMemori.transaksi
    .filter(t => {
      if (t.sumberKas !== 'Penjualan Kantin') return false;
      const st = normalisasiStatusBayarTransaksi(t);
      if (fStatus && st !== fStatus) return false;
      if (!q) return true;
      const namaPembeli = t.namaPembeliSnapshot || petaPemancing.get(t.pemancingId) || 'Pembeli Umum';
      return teks(`${t.nomorTransaksi} ${t.tanggalTransaksi} ${namaPembeli} ${t.catatan} ${t.detailItem} ${st} ${t.metodeBayar}`).includes(q);
    })
    .slice(0, 60);

  const petaProduk = new Map((stateMemori.produk || []).map(p => [p.id, p]));
  const bolehLunasi = apakahBolehLunasiKantin();
  renderTabelDnc(
    'dnc-tabel-riwayat-kantin',
    ['Tanggal / No', 'Pembeli / Catatan', 'Rincian Item', 'Status Bayar', 'Metode', 'Total', 'Aksi'],
    rows,
    t => {
      const namaPembeli = t.namaPembeliSnapshot || petaPemancing.get(t.pemancingId) || 'Pembeli Umum';
      const catatanHtml = t.catatan ? `<br><small style="color:var(--text-muted);">${esc(t.catatan)}</small>` : '';
      const st = normalisasiStatusBayarTransaksi(t);
      const isLunas = st === 'Lunas';
      const infoLunasHtml = isLunas && t.tanggalPelunasan && t.tanggalPelunasan !== t.tanggalTransaksi
        ? `<br><small style="color:var(--success);">Lunas: ${esc(formatTanggal(t.tanggalPelunasan))}</small>` : '';
      const labaTrx = hitungLabaTransaksiKantin(t, petaProduk);
      const infoLabaHtml = labaTrx > 0
        ? `<br><small style="color:var(--success);">Laba: ${esc(formatRupiah(labaTrx))}</small>` : '';
      const tombolAksi = [];
      if (!isLunas && bolehLunasi) {
        tombolAksi.push(`<button type="button" class="dnc-tombol dnc-tombol-sukses dnc-tombol-kecil" data-action="lunasi-trx-kantin" data-id="${esc(t.id)}">Lunasi</button>`);
      }
      if (apakahAdminOwner()) {
        tombolAksi.push(`<button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="hapus-trx" data-id="${esc(t.id)}">Hapus</button>`);
      }
      const aksiHtml = tombolAksi.length > 0
        ? `<div class="dnc-aksi-grup">${tombolAksi.join('')}</div>`
        : (isLunas ? htmlTagAksesAdmin() : `<span class="dnc-badge dnc-badge-netral">Menunggu Keuangan</span>`);
      return [
        `${esc(formatTanggal(t.tanggalTransaksi))}<br><small style="color:var(--text-muted);">${esc(t.nomorTransaksi)}</small>${infoLunasHtml}`,
        `<strong>${esc(namaPembeli)}</strong>${catatanHtml}`,
        esc(t.detailItem),
        `<span class="dnc-badge ${isLunas ? 'dnc-badge-sukses' : 'dnc-badge-peringatan'}">${esc(st)}</span>`,
        isLunas ? esc(t.metodeBayar || '-') : `<span class="dnc-bantuan-field">Belum dibayar</span>`,
        `<strong class="dnc-tabular" style="color:${isLunas ? 'var(--success)' : 'var(--warning)'};">${esc(formatRupiah(t.totalNominal))}</strong>${infoLabaHtml}`,
        aksiHtml
      ];
    },
    (q || fStatus) ? 'Tidak ada penjualan kantin yang cocok dengan filter.' : 'Belum ada penjualan kantin.'
  );
}

// --- Produk & Stok Kantin ---
function renderTabelProduk() {
  const q = teks($('dnc-cari-produk')?.value);
  const fKat = $('dnc-filter-kategori-produk')?.value || '';
  const filtered = stateMemori.produk.filter(p => {
    if (fKat && p.kategoriProduk !== fKat) return false;
    if (q && !teks(`${p.kodeProduk} ${p.namaProduk}`).includes(q)) return false;
    return true;
  });

  renderTabelDnc(
    'dnc-tabel-produk',
    ['Kode', 'Nama Produk', 'Kategori', 'Harga Jual', 'Keuntungan / Item', 'Stok', 'Status', 'Aksi'],
    filtered,
    p => {
      const labaItem = dapatkanKeuntunganPerItemProduk(p);
      return [
        `<span class="dnc-tabular">${esc(p.kodeProduk)}</span>`,
        `<strong>${esc(p.namaProduk)}</strong>`,
        esc(p.kategoriProduk),
        `<span class="dnc-tabular">${esc(formatRupiah(p.hargaJual))}</span>`,
        `<span class="dnc-kantin-laba-chip">${esc(formatRupiah(labaItem))}</span>`,
        `<span class="dnc-badge ${Number(p.stok) <= 5 ? 'dnc-badge-bahaya' : 'dnc-badge-netral'}">${p.stok}</span>`,
        `<span class="dnc-badge ${p.statusAktif !== false ? 'dnc-badge-sukses' : 'dnc-badge-netral'}">${p.statusAktif !== false ? 'Aktif' : 'Nonaktif'}</span>`,
        apakahAdminOwner()
          ? `<div class="dnc-aksi-tumpuk">
               <button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="edit-produk" data-id="${esc(p.id)}">Ubah</button>
               <button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="hapus-produk" data-id="${esc(p.id)}">Hapus</button>
             </div>`
          : htmlTagAksesAdmin()
      ];
    }
  );
}

function bukaFormProduk(existing = null) {
  if (existing && !wajibAdminOwner('mengubah data produk kantin')) return;
  const isEdit = Boolean(existing);
  const defaultKode = kodeOtomatis(stateMemori.produk, 'kodeProduk', 'KNT-');
  bukaModalFormDnc({
    judul: isEdit ? 'Ubah Produk Kantin' : 'Tambah Produk Kantin',
    fields: [
      { name: 'kodeProduk', label: 'Kode Produk', type: 'text', required: true, value: existing ? existing.kodeProduk : defaultKode },
      { name: 'namaProduk', label: 'Nama Produk', type: 'text', required: true, value: existing ? existing.namaProduk : '' },
      { name: 'kategoriProduk', label: 'Kategori Produk', type: 'select', required: true, value: existing ? existing.kategoriProduk : 'Minuman', options: ['Makanan', 'Minuman', 'Umpan & Aksesoris', 'Lainnya'] },
      { name: 'hargaJual', label: 'Harga Jual (Rp)', type: 'number', required: true, min: 0, value: existing ? existing.hargaJual : 5000 },
      { name: 'keuntunganPerItem', label: 'Keuntungan per Item (Rp)', type: 'number', required: true, min: 0, value: existing ? dapatkanKeuntunganPerItemProduk(existing) : 0, help: 'Laba bersih per 1 item terjual untuk menghitung Total Laba Penjualan Kantin & Saldo Kas Bersih.' },
      { name: 'stok', label: 'Stok Tersedia', type: 'number', required: true, min: 0, value: existing ? existing.stok : 0 },
      { name: 'statusAktif', label: 'Produk Aktif Dijual', type: 'checkbox', value: existing ? existing.statusAktif !== false : true }
    ],
    onSubmit: async val => {
      if (!val.kodeProduk || !val.namaProduk) throw new Error('Kode dan nama produk wajib diisi.');
      cekUnik(stateMemori.produk, 'kodeProduk', val.kodeProduk, existing?.id || null, 'Kode Produk');
      const hargaJual = Math.max(0, Number(val.hargaJual || 0));
      const keuntunganPerItem = Math.max(0, Number(val.keuntunganPerItem || 0));
      if (keuntunganPerItem > hargaJual) {
        throw new Error('Keuntungan per item tidak boleh melebihi Harga Jual.');
      }
      const payload = {
        kodeProduk: val.kodeProduk,
        namaProduk: val.namaProduk,
        kategoriProduk: val.kategoriProduk,
        hargaJual,
        keuntunganPerItem,
        stok: Math.max(0, Math.round(Number(val.stok || 0))),
        statusAktif: Boolean(val.statusAktif)
      };
      if (isEdit) {
        await dbUpdate(COLLECTIONS.PRODUK, existing.id, payload);
        tampilkanToast('Produk kantin berhasil diperbarui.');
      } else {
        await dbCreate(COLLECTIONS.PRODUK, payload);
        tampilkanToast('Produk kantin berhasil ditambahkan.');
      }
      tandaiSemuaKotor('DNC-M1');
      await muatDataM5(true);
    }
  });
}

function hapusProduk(id) {
  if (!wajibAdminOwner('menghapus produk kantin')) return;
  const target = stateMemori.produk.find(p => p.id === id);
  if (!target) return;
  bukaKonfirmasi(
    'Hapus Produk Kantin',
    `Hapus "${target.namaProduk}" dari katalog kantin?`,
    'Hapus',
    async () => {
      await dbDelete(COLLECTIONS.PRODUK, id);
      stateMemori.keranjangKantin = stateMemori.keranjangKantin.filter(k => k.produkId !== id);
      await muatDataM5(true);
      tampilkanToast('Produk kantin berhasil dihapus.');
    }
  );
}

// --- Pengeluaran & Rekap Arus Kas ---
function dapatkanTransaksiArusTersaring() {
  const mulai = $('dnc-filter-arus-mulai')?.value || '';
  const sampai = $('dnc-filter-arus-sampai')?.value || '';
  const jenis = $('dnc-filter-arus-jenis')?.value || '';
  const sumber = $('dnc-filter-arus-sumber')?.value || '';
  const q = teks($('dnc-cari-arus')?.value);

  return stateMemori.transaksi.filter(t => {
    if (!apakahTransaksiSudahLunas(t)) return false;
    const tgl = tanggalEfektifKas(t);
    if (mulai && tgl < mulai) return false;
    if (sampai && tgl > sampai) return false;
    if (jenis && t.jenisArus !== jenis) return false;
    if (sumber && t.sumberKas !== sumber) return false;
    if (q && !teks(`${t.nomorTransaksi} ${t.detailItem} ${t.catatan} ${t.sumberKas}`).includes(q)) return false;
    return true;
  });
}

function renderTabelArusKas() {
  const rows = dapatkanTransaksiArusTersaring();
  let masuk = 0;
  let keluar = 0;
  let distEmpang = 0;
  let distHadiah = 0;
  let distTahunan = 0;
  let cntEmpang = 0;
  let cntHadiah = 0;
  let cntTahunan = 0;

  for (const t of rows) {
    const nom = Number(t.totalNominal || 0);
    if (t.jenisArus === 'Pemasukan') {
      masuk += nom;
      if (t.sumberKas === 'Saldo Empang') { distEmpang += nom; cntEmpang += 1; }
      else if (t.sumberKas === 'Hadiah Sesi') { distHadiah += nom; cntHadiah += 1; }
      else if (t.sumberKas === 'Hadiah Tahunan (Event Khusus)') { distTahunan += nom; cntTahunan += 1; }
    } else {
      keluar += nom;
    }
  }
  $('dnc-arus-masuk').textContent = formatRupiah(masuk);
  $('dnc-arus-keluar').textContent = formatRupiah(keluar);
  $('dnc-arus-saldo').textContent = formatRupiah(masuk - keluar);
  if ($('dnc-arus-dist-empang')) $('dnc-arus-dist-empang').textContent = formatRupiah(distEmpang);
  if ($('dnc-arus-dist-empang-sub')) $('dnc-arus-dist-empang-sub').textContent = `${cntEmpang} transaksi Saldo Empang sesuai filter`;
  if ($('dnc-arus-dist-hadiah')) $('dnc-arus-dist-hadiah').textContent = formatRupiah(distHadiah);
  if ($('dnc-arus-dist-hadiah-sub')) $('dnc-arus-dist-hadiah-sub').textContent = `${cntHadiah} transaksi Hadiah Sesi sesuai filter`;
  if ($('dnc-arus-dist-tahunan')) $('dnc-arus-dist-tahunan').textContent = formatRupiah(distTahunan);
  if ($('dnc-arus-dist-tahunan-sub')) $('dnc-arus-dist-tahunan-sub').textContent = `${cntTahunan} setoran Hadiah Tahunan Event Khusus sesuai filter`;

  $('dnc-cetak-judul-arus').innerHTML = `<h2 style="margin:0;">Laporan Arus Kas &amp; Keuangan Kolam</h2><p style="margin:4px 0 0;">Pemasukan: ${esc(formatRupiah(masuk))} (Empang: ${esc(formatRupiah(distEmpang))} | Hadiah Sesi: ${esc(formatRupiah(distHadiah))} | Tahunan: ${esc(formatRupiah(distTahunan))}) | Pengeluaran: ${esc(formatRupiah(keluar))} | Saldo: ${esc(formatRupiah(masuk - keluar))}</p>`;

  const badgeSumberKasHtml = sumber => {
    if (sumber === 'Saldo Empang') return `<span class="dnc-distribusi-badge-empang">${esc(sumber)}</span>`;
    if (sumber === 'Hadiah Sesi') return `<span class="dnc-distribusi-badge-hadiah">${esc(sumber)}</span>`;
    if (sumber === 'Hadiah Tahunan (Event Khusus)') return `<span class="dnc-distribusi-badge-tahunan">${esc(sumber)}</span>`;
    return esc(sumber);
  };

  renderTabelDnc(
    'dnc-tabel-arus-kas',
    ['No. Transaksi', 'Tanggal', 'Arus', 'Sumber Kas', 'Rincian', 'Metode', 'Nominal', 'Aksi'],
    rows,
    t => {
      const isMasuk = t.jenisArus === 'Pemasukan';
      const tombolHapus = t.referensiId
        ? `<span class="dnc-bantuan-field">Sinkron lomba</span>`
        : (apakahAdminOwner()
            ? `<button type="button" class="dnc-tombol dnc-tombol-bahaya-halus dnc-tombol-kecil" data-action="hapus-trx" data-id="${esc(t.id)}">Hapus</button>`
            : htmlTagAksesAdmin());
      return [
        `<span class="dnc-tabular">${esc(t.nomorTransaksi)}</span>`,
        esc(formatTanggal(tanggalEfektifKas(t))),
        `<span class="dnc-badge ${isMasuk ? 'dnc-badge-sukses' : 'dnc-badge-bahaya'}">${esc(t.jenisArus)}</span>`,
        badgeSumberKasHtml(t.sumberKas),
        `${esc(t.detailItem)}${t.catatan ? `<br><small style="color:var(--text-muted);">${esc(t.catatan)}</small>` : ''}`,
        esc(t.metodeBayar),
        `<strong class="dnc-tabular" style="color:${isMasuk ? 'var(--success)' : 'var(--danger)'};">${esc(formatRupiah(t.totalNominal))}</strong>`,
        `<div class="dnc-aksi-grup">${tombolHapus}</div>`
      ];
    }
  );
}

function bukaFormPengeluaran() {
  bukaModalFormDnc({
    judul: 'Catat Pengeluaran Operasional',
    teksSimpan: 'Simpan Pengeluaran',
    fields: [
      { name: 'tanggalTransaksi', label: 'Tanggal Transaksi', type: 'date', required: true, value: hariIniIso() },
      { name: 'sumberKas', label: 'Sumber Kas', type: 'select', required: true, value: 'Operasional Kolam', options: ['Operasional Kolam', 'Operasional Kantin'] },
      { name: 'detailItem', label: 'Rincian Pengeluaran', type: 'text', required: true, placeholder: 'Contoh: Tebar ikan mas 50 kg / Belanja kopi' },
      { name: 'totalNominal', label: 'Nominal (Rp)', type: 'number', required: true, min: 1, value: '' },
      { name: 'metodeBayar', label: 'Metode Pembayaran', type: 'select', required: true, value: 'Tunai', options: ['Tunai', 'Transfer', 'QRIS'] },
      { name: 'catatan', label: 'Catatan', type: 'textarea', value: '' }
    ],
    onSubmit: async val => {
      if (!val.detailItem || Number(val.totalNominal) <= 0) {
        throw new Error('Rincian dan nominal pengeluaran lebih dari 0 wajib diisi.');
      }
      const no = buatNomorTransaksi(val.tanggalTransaksi, stateMemori.transaksi);
      await dbCreate(COLLECTIONS.TRANSAKSI, {
        nomorTransaksi: no,
        tanggalTransaksi: val.tanggalTransaksi,
        jenisArus: 'Pengeluaran',
        sumberKas: val.sumberKas,
        referensiId: '',
        pemancingId: '',
        detailItem: val.detailItem,
        totalNominal: Number(val.totalNominal),
        metodeBayar: val.metodeBayar,
        catatan: val.catatan
      });
      tandaiSemuaKotor('DNC-M1');
      await muatDataM5(true);
      tampilkanToast('Pengeluaran operasional berhasil dicatat.');
    }
  });
}

function hapusTransaksiManual(id) {
  if (!wajibAdminOwner('menghapus transaksi keuangan')) return;
  const target = stateMemori.transaksi.find(t => t.id === id);
  if (!target) return;
  if (target.referensiId) {
    tampilkanToast('Transaksi ini terhubung ke pendaftaran lomba. Ubah status bayar di tab Biaya Lomba.', 'info');
    return;
  }
  const adaItemsKantin = target.sumberKas === 'Penjualan Kantin' && Array.isArray(target.itemsKantin) && target.itemsKantin.length > 0;
  const pesanKonfirmasi = adaItemsKantin
    ? `Hapus transaksi ${target.nomorTransaksi} (${formatRupiah(target.totalNominal)})? Stok produk yang terjual akan dikembalikan otomatis.`
    : `Hapus transaksi ${target.nomorTransaksi} (${formatRupiah(target.totalNominal)})?`;

  bukaKonfirmasi(
    'Hapus Transaksi',
    pesanKonfirmasi,
    'Hapus',
    async () => {
      if (adaItemsKantin) {
        for (const item of target.itemsKantin) {
          if (!item?.produkId || !(Number(item.qty) > 0)) continue;
          const prod = await dbGetById(COLLECTIONS.PRODUK, item.produkId);
          if (prod) {
            const stokKembali = Math.max(0, Number(prod.stok || 0) + Number(item.qty || 0));
            await dbUpdate(COLLECTIONS.PRODUK, item.produkId, { stok: stokKembali });
          }
        }
      }
      await dbDelete(COLLECTIONS.TRANSAKSI, id);
      tandaiSemuaKotor('DNC-M1');
      await muatDataM5(true);
      tampilkanToast(adaItemsKantin ? 'Transaksi dihapus dan stok produk dikembalikan.' : 'Transaksi berhasil dihapus.');
    }
  );
}

// ===== BLOK: DNC_M6_PENGATURAN_ADMIN =====
async function muatDataM6(paksa = false) {
  if (sudahDimuat['DNC-M6'] && !paksa) return;
  const [cfg, users] = await Promise.all([
    dbGetById(COLLECTIONS.PENGATURAN, 'default_config'),
    dbList(COLLECTIONS.PENGGUNA, { limit: 100 })
  ]);
  if (cfg) stateMemori.pengaturan = cfg;
  stateMemori.pengguna = users;

  const c = dapatkanPengaturanDefault();
  $('dnc-set-nama-kolam').value = c.namaPemancingan || '';
  $('dnc-set-durasi-s1').value = c.defaultDurasiSesi1Menit ?? 180;
  $('dnc-set-durasi-s2').value = c.defaultDurasiSesi2Menit ?? 120;
  $('dnc-set-durasi-s3').value = c.defaultDurasiSesi3Menit ?? 120;
  if ($('dnc-set-durasi-s4')) $('dnc-set-durasi-s4').value = c.defaultDurasiSesi4Menit ?? 240;
  if ($('dnc-set-durasi-s5')) $('dnc-set-durasi-s5').value = c.defaultDurasiSesi5Menit ?? 180;
  if ($('dnc-set-poin-induk1')) $('dnc-set-poin-induk1').value = c.defaultPoinInduk1 ?? 5;
  if ($('dnc-set-poin-induk2')) $('dnc-set-poin-induk2').value = c.defaultPoinInduk2 ?? 4;
  if ($('dnc-set-poin-induk3')) $('dnc-set-poin-induk3').value = c.defaultPoinInduk3 ?? 3;
  if ($('dnc-set-poin-total-berat')) $('dnc-set-poin-total-berat').value = c.defaultPoinTotalBerat ?? 2;

  stateMemori.draftGambarLogin = c.gambarLogin || '';
  if ($('dnc-set-login-gambar-input')) $('dnc-set-login-gambar-input').value = '';
  renderPratinjauGambarLoginM6(stateMemori.draftGambarLogin);

  renderTabelPengguna();
  sudahDimuat['DNC-M6'] = true;
}

function renderTabelPengguna() {
  renderTabelDnc(
    'dnc-tabel-pengguna',
    ['Nama Lengkap', 'Email', 'Role', 'Status', 'Aksi'],
    stateMemori.pengguna,
    u => {
      const clsRole = u.role === 'Admin Keuangan'
        ? 'dnc-badge-sukses'
        : u.role === 'Panitia'
          ? 'dnc-badge-info'
          : u.role === 'Petugas Kantin'
            ? 'dnc-badge-peringatan'
            : 'dnc-badge-primer';
      return [
        `<strong>${esc(u.namaLengkap)}</strong>`,
        esc(u.email),
        `<span class="dnc-badge ${clsRole}">${esc(u.role)}</span>`,
        `<span class="dnc-badge ${u.statusAktif ? 'dnc-badge-sukses' : 'dnc-badge-netral'}">${u.statusAktif ? 'Aktif' : 'Nonaktif'}</span>`,
        `<div class="dnc-aksi-tumpuk">
           <button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="edit-pengguna" data-id="${esc(u.id)}">Ubah</button>
           <button type="button" class="dnc-tombol dnc-tombol-sekunder dnc-tombol-kecil" data-action="reset-pass-pengguna" data-id="${esc(u.id)}">Reset Pass</button>
         </div>`
      ];
    }
  );
}

function bukaFormPengguna(existing = null) {
  if (!wajibAdminOwner('mengelola akun pengguna')) return;
  const isEdit = Boolean(existing);
  const roleAwal = existing && ROLE_VALID_LIST.includes(existing.role) ? existing.role : 'Admin';
  const fields = isEdit
    ? [
        { name: 'namaLengkap', label: 'Nama Lengkap', type: 'text', required: true, value: existing.namaLengkap || '' },
        { name: 'email', label: 'Email Pengguna', type: 'email', required: true, readOnly: true, value: existing.email || '', help: 'Email akun login tidak dapat diubah dari sini. Gunakan tombol Reset Pass jika pengguna lupa password.' },
        { name: 'role', label: 'Role', type: 'select', required: true, value: roleAwal, options: ROLE_VALID_LIST, help: 'Admin: akses penuh. Admin Keuangan: Dashboard & Keuangan/Kantin. Panitia: Jadwal Lomba, Timbang & Juara, serta lihat Event & Poin Tahunan. Petugas Kantin: khusus Kasir Kantin & Produk/Stok.' },
        { name: 'statusAktif', label: 'Status Akun Aktif', type: 'checkbox', value: Boolean(existing.statusAktif) }
      ]
    : [
        { name: 'namaLengkap', label: 'Nama Lengkap', type: 'text', required: true, value: '', placeholder: 'Contoh: Petugas Kantin 1' },
        { name: 'email', label: 'Email Login', type: 'email', required: true, value: '', placeholder: 'nama@kolamanda.com' },
        { name: 'password', label: 'Password Login', type: 'password', required: true, value: '', placeholder: 'Minimal 6 karakter', help: 'Akun login Firebase Authentication akan dibuat otomatis tanpa perlu menyalin UID.' },
        { name: 'role', label: 'Role', type: 'select', required: true, value: roleAwal, options: ROLE_VALID_LIST, help: 'Admin: akses penuh. Admin Keuangan: Dashboard & Keuangan/Kantin. Panitia: Jadwal Lomba, Timbang & Juara, serta lihat Event & Poin Tahunan. Petugas Kantin: khusus Kasir Kantin & Produk/Stok.' },
        { name: 'statusAktif', label: 'Status Akun Aktif', type: 'checkbox', value: true }
      ];

  bukaModalFormDnc({
    judul: isEdit ? 'Ubah Profil Pengguna' : 'Tambah Akun Pengguna Baru',
    teksSimpan: isEdit ? 'Simpan Perubahan' : 'Buat Akun & Simpan',
    fields,
    onSubmit: async val => {
      if (!val.email || !val.namaLengkap) throw new Error('Nama lengkap dan email wajib diisi.');
      const roleFinal = ROLE_VALID_LIST.includes(val.role) ? val.role : 'Admin';
      const emailBersih = String(val.email).trim().toLowerCase();
      cekUnik(stateMemori.pengguna, 'email', emailBersih, existing?.id || null, 'Email');

      if (isEdit) {
        await dbUpdate(COLLECTIONS.PENGGUNA, existing.id, {
          namaLengkap: val.namaLengkap,
          role: roleFinal,
          statusAktif: Boolean(val.statusAktif)
        });
        tampilkanToast(`Profil pengguna (${roleFinal}) berhasil diperbarui.`);
      } else {
        if (!val.password || String(val.password).length < 6) {
          throw new Error('Password wajib diisi minimal 6 karakter.');
        }
        const uidOtomatis = await buatAkunFirebaseAuthBaru(emailBersih, val.password);
        await dbCreate(COLLECTIONS.PENGGUNA, {
          email: emailBersih,
          namaLengkap: val.namaLengkap,
          role: roleFinal,
          statusAktif: Boolean(val.statusAktif)
        }, uidOtomatis);
        tampilkanToast(`Akun ${roleFinal} (${emailBersih}) berhasil dibuat dan siap digunakan login.`);
      }
      await muatDataM6(true);
    }
  });
}

// ===== BLOK: DNC_BOOT =====
async function bukaMenuDnc(kodeMenu) {
  if (penggunaAktif) {
    const diizinkan = menuDiizinkanUntukRole(penggunaAktif.role);
    if (!diizinkan.includes(kodeMenu)) {
      tampilkanToast(`Menu tersebut tidak tersedia untuk peran ${penggunaAktif.role || 'Anda'}.`, 'info');
      kodeMenu = diizinkan[0] || 'DNC-M1';
    }
  }
  stateMemori.menuAktif = kodeMenu;
  document.querySelectorAll('.dnc-menu-section').forEach(s => {
    s.classList.toggle('aktif', s.dataset.menuSection === kodeMenu);
  });
  document.querySelectorAll('#dnc-nav-desktop .dnc-nav-item, #dnc-tabbar-hp .dnc-tabbar-btn[data-menu], #dnc-sheet-lainnya .dnc-sheet-item').forEach(btn => {
    btn.classList.toggle('aktif', btn.dataset.menu === kodeMenu);
  });
  $('dnc-sheet-lainnya')?.classList.add('dnc-disembunyikan');

  try {
    if (kodeMenu === 'DNC-M1') await muatDataM1();
    else if (kodeMenu === 'DNC-M2') await muatDataM2();
    else if (kodeMenu === 'DNC-M3') await muatDataM3();
    else if (kodeMenu === 'DNC-M4') await muatDataM4();
    else if (kodeMenu === 'DNC-M5') await muatDataM5();
    else if (kodeMenu === 'DNC-M6') await muatDataM6();
  } catch (e) {
    tampilkanToast(e?.message || 'Gagal memuat data menu.', 'error');
  }
}

function pasangEventListenerDnc() {
  // Login & Password toggle
  $('dnc-btn-toggle-pass').addEventListener('click', e => {
    togglePassword('dnc-login-password', e.currentTarget);
  });

  $('dnc-form-login').addEventListener('submit', async e => {
    e.preventDefault();
    const errEl = $('dnc-login-error');
    errEl.classList.add('dnc-disembunyikan');
    const btn = $('dnc-btn-login-submit');
    await denganLoading(btn, 'Memverifikasi...', async () => {
      try {
        const profil = await prosesLoginAdmin(
          $('dnc-login-email').value.trim(),
          $('dnc-login-password').value
        );
        await masukKeShellAplikasi(profil);
      } catch (err) {
        errEl.textContent = terjemahkanErrorFirebase(err);
        errEl.classList.remove('dnc-disembunyikan');
      }
    });
  });

  // Tombol Keluar & Install PWA
  $('dnc-btn-keluar-desktop').addEventListener('click', keluarAplikasi);
  $('dnc-btn-keluar-hp').addEventListener('click', keluarAplikasi);
  pasangHandlerInstallPwa();

  // Navigasi Menu Desktop, Bottom Tab HP, dan Bottom Sheet
  document.querySelectorAll('[data-menu]').forEach(btn => {
    btn.addEventListener('click', () => bukaMenuDnc(btn.dataset.menu));
  });
  $('dnc-btn-sheet-lainnya').addEventListener('click', () => {
    $('dnc-sheet-lainnya').classList.remove('dnc-disembunyikan');
  });
  $('dnc-sheet-lainnya').addEventListener('click', e => {
    if (e.target === $('dnc-sheet-lainnya')) $('dnc-sheet-lainnya').classList.add('dnc-disembunyikan');
  });

  // Sub-Tabs semua menu
  document.querySelectorAll('.dnc-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const grp = btn.closest('.dnc-tabs').dataset.tabGroup;
      if (grp === 'm5' && penggunaAktif && !tabM5DiizinkanUntukRole(penggunaAktif.role).includes(btn.dataset.tabTarget)) {
        tampilkanToast(`Sub-menu tersebut tidak tersedia untuk peran ${penggunaAktif.role}.`, 'info');
        return;
      }
      const targetId = `panel-${btn.dataset.tabTarget}`;
      document.querySelectorAll(`.dnc-tabs[data-tab-group="${grp}"] .dnc-tab-btn`).forEach(b => b.classList.remove('aktif'));
      document.querySelectorAll(`.dnc-tab-panel[data-tab-group="${grp}"]`).forEach(p => p.classList.remove('aktif'));
      btn.classList.add('aktif');
      $(targetId)?.classList.add('aktif');
    });
  });

  // Modal Dinamis & Konfirmasi
  $('dnc-btn-tutup-modal').addEventListener('click', tutupModalFormDnc);
  $('dnc-btn-batal-modal').addEventListener('click', tutupModalFormDnc);
  $('dnc-modal-form').addEventListener('click', e => {
    if (e.target === $('dnc-modal-form')) tutupModalFormDnc();
  });
  $('dnc-form-dinamis').addEventListener('submit', async e => {
    e.preventDefault();
    if (!_konfigModalAktif || typeof _konfigModalAktif.onSubmit !== 'function') return;
    const nilai = bacaNilaiModalForm();
    const btn = $('dnc-btn-simpan-modal');
    const handler = _konfigModalAktif.onSubmit;
    await denganLoading(btn, 'Menyimpan...', async () => {
      await handler(nilai);
      tutupModalFormDnc();
    });
  });

  $('dnc-btn-tutup-konfirmasi').addEventListener('click', tutupKonfirmasi);
  $('dnc-btn-batal-konfirmasi').addEventListener('click', tutupKonfirmasi);
  $('dnc-btn-ya-konfirmasi').addEventListener('click', async () => {
    const fn = _aksiKonfirmasi;
    if (!fn) return tutupKonfirmasi();
    await denganLoading($('dnc-btn-ya-konfirmasi'), 'Menghapus...', async () => {
      await fn();
      tutupKonfirmasi();
    });
  });

  // Delegasi tombol aksi di tabel & timer
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const act = btn.dataset.action;
    const id = btn.dataset.id;

    if (act === 'edit-jadwal') bukaFormJadwal(stateMemori.jadwal.find(j => j.id === id));
    else if (act === 'hapus-jadwal') hapusJadwalLomba(id);
    else if (act === 'mulai-sesi') {
      if (apakahBolehDataPesertaSesi()) bukaModalPesertaSesiM3(btn.dataset.sesi, { modeMulaiSesi: true });
      else denganLoading(btn, '...', () => aksiMulaiSesi(btn.dataset.sesi));
    }
    else if (act === 'jeda-sesi') denganLoading(btn, '...', () => aksiJedaSesi(btn.dataset.sesi));
    else if (act === 'lanjut-sesi') denganLoading(btn, '...', () => aksiLanjutSesi(btn.dataset.sesi));
    else if (act === 'reset-sesi') denganLoading(btn, '...', () => aksiResetSesi(btn.dataset.sesi));
    else if (act === 'selesai-sesi') denganLoading(btn, '...', () => aksiSelesaiSesi(btn.dataset.sesi));
    else if (act === 'hapus-timer-sesi') aksiHapusTimerSesi(btn.dataset.sesi);
    else if (act === 'set-durasi-sesi') bukaModalDurasiSesi(btn.dataset.sesi);
    else if (act === 'kelola-peserta-sesi') bukaModalPesertaSesiM3(btn.dataset.sesi);
    else if (act === 'mulai-timer') denganLoading(btn, '...', () => aksiMulaiTimer(id));
    else if (act === 'jeda-timer') denganLoading(btn, '...', () => aksiJedaTimer(id));
    else if (act === 'lanjut-timer') denganLoading(btn, '...', () => aksiLanjutTimer(id));
    else if (act === 'reset-timer') denganLoading(btn, '...', () => aksiResetTimer(id));
    else if (act === 'selesai-timer') denganLoading(btn, '...', () => aksiSelesaiTimer(id));
    else if (act === 'set-durasi-timer') bukaModalDurasiTimer(id);
    else if (act === 'reset-auto-sesi-form') {
      stateMemori.overrideManualSesiForm = false;
      stateMemori.overrideManualKategoriForm = false;
      sinkronFormTangkapanOtomatis();
      renderPreviewPoinTangkapan();
      renderBannerJendelaSesi1();
      tampilkanToast('Sesi & Kategori kembali mengikuti timer otomatis.', 'info');
    } else if (act === 'reset-auto-kat-form') {
      stateMemori.overrideManualKategoriForm = false;
      sinkronFormTangkapanOtomatis();
      renderPreviewPoinTangkapan();
      renderBannerJendelaSesi1();
      tampilkanToast('Kategori Ikan kembali mengikuti fase timer otomatis.', 'info');
    } else if (act === 'edit-tangkapan') {
      if (!wajibAdminOwner('mengubah catatan tangkapan')) return;
      const t = stateMemori.tangkapan.find(x => x.id === id);
      if (!t) return;
      stateMemori.overrideManualSesiForm = true;
      stateMemori.overrideManualKategoriForm = true;
      $('dnc-tangkapan-id').value = t.id;
      $('dnc-tangkapan-sesi').value = t.sesiKe;
      sinkronSelectKategori('dnc-tangkapan-sesi', 'dnc-tangkapan-kategori', { sertakanPolos: true });
      $('dnc-tangkapan-kategori').value = t.kategori;
      $('dnc-tangkapan-pemancing').value = t.pemancingId;
      if ($('dnc-tangkapan-jenis')) $('dnc-tangkapan-jenis').value = dapatkanJenisTimbang(t);
      if ($('dnc-tangkapan-blok-lapak')) $('dnc-tangkapan-blok-lapak').value = dapatkanBlokLapak(t) || 'Lapak A';
      $('dnc-tangkapan-lapak').value = t.nomorLapak;
      sinkronHighlightLapakPicker(t.nomorLapak);
      $('dnc-tangkapan-berat').value = t.beratKg;
      $('dnc-tangkapan-catatan').value = t.catatan || '';
      $('dnc-btn-batal-edit-tangkapan').classList.remove('dnc-disembunyikan');
      $('dnc-btn-simpan-tangkapan').innerHTML = `<svg class="dnc-ikon dnc-ikon-kecil"><use href="#icon-check"></use></svg><span>Perbarui Tangkapan</span>`;
      sinkronFormTangkapanOtomatis();
      renderPreviewPoinTangkapan();
      renderBannerJendelaSesi1();
      $('dnc-form-tangkapan').scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (act === 'hapus-tangkapan') {
      if (!wajibAdminOwner('menghapus catatan tangkapan')) return;
      const t = stateMemori.tangkapan.find(x => x.id === id);
      if (!t) return;
      bukaKonfirmasi('Hapus Tangkapan', `Hapus catatan tangkapan ${t.namaPemancingSnapshot} (${formatBerat(t.beratKg)})?`, 'Hapus', async () => {
        await dbDelete(COLLECTIONS.TANGKAPAN, id);
        stateMemori.terpilihTangkapan.delete(id);
        await sinkronkanPoinEventLomba(stateMemori.lombaAktifM3);
        tandaiSemuaKotor('DNC-M1', 'DNC-M4');
        await muatDetailLombaM3(stateMemori.lombaAktifM3);
        tampilkanToast('Catatan tangkapan berhasil dihapus.');
      });
    } else if (act === 'hapus-sesi-m3') {
      hapusDataSesiM3(btn.dataset.sesi);
    } else if (act === 'lunasi-daftar') bukaModalPelunasanPendaftaran(id);
    else if (act === 'edit-daftar') bukaFormPendaftaran(stateMemori.pendaftaran.find(r => r.id === id));
    else if (act === 'hapus-daftar') hapusPendaftaran(id);
    else if (act === 'hapus-item-keranjang') {
      const idx = Number(btn.dataset.idx);
      stateMemori.keranjangKantin.splice(idx, 1);
      renderKeranjangKantin();
    } else if (act === 'edit-produk') bukaFormProduk(stateMemori.produk.find(p => p.id === id));
    else if (act === 'hapus-produk') hapusProduk(id);
    else if (act === 'lunasi-tagihan-grup') lunasiTagihanGrupKantin(btn.dataset.grup);
    else if (act === 'lunasi-trx-kantin') lunasiSatuTransaksiKantin(id);
    else if (act === 'hapus-trx') hapusTransaksiManual(id);
    else if (act === 'pilih-series') {
      stateMemori.seriesAktifM4 = id;
      if ($('dnc-filter-series-klasemen')) $('dnc-filter-series-klasemen').value = id;
      renderKlasemenM4();
      document.querySelector('[data-tab-target="m4-klasemen"]')?.click();
    } else if (act === 'edit-series') bukaFormSeriesEvent(stateMemori.seriesEvent.find(s => s.id === id));
    else if (act === 'hapus-series') hapusSeriesEvent(id);
    else if (act === 'edit-pengguna') bukaFormPengguna(stateMemori.pengguna.find(u => u.id === id));
    else if (act === 'reset-pass-pengguna') {
      const u = stateMemori.pengguna.find(x => x.id === id);
      if (!u) return;
      bukaKonfirmasi(
        'Kirim Tautan Reset Password',
        `Kirim email reset password ke ${u.email} (${u.namaLengkap})?`,
        'Kirim Reset',
        () => kirimResetPasswordPengguna(u.email)
      );
    }
  });

  // Tombol & Filter Periode Menu M1
  $('dnc-btn-refresh-m1').addEventListener('click', () => denganLoading($('dnc-btn-refresh-m1'), 'Memuat...', () => muatDataM1(true)));
  $('dnc-m1-periode-preset')?.addEventListener('change', e => terapkanPeriodePresetM1(e.target.value));
  $('dnc-m1-tgl-mulai')?.addEventListener('change', () => {
    if ($('dnc-m1-periode-preset')) $('dnc-m1-periode-preset').value = 'kustom';
  });
  $('dnc-m1-tgl-selesai')?.addEventListener('change', () => {
    if ($('dnc-m1-periode-preset')) $('dnc-m1-periode-preset').value = 'kustom';
  });
  $('dnc-m1-btn-terapkan-periode')?.addEventListener('click', terapkanPeriodeKustomM1);
  $('dnc-m1-btn-reset-periode')?.addEventListener('click', resetPeriodeM1);

  // Tombol & Filter Menu M2 (Jadwal Lomba)
  $('dnc-btn-tambah-jadwal').addEventListener('click', () => bukaFormJadwal());
  $('dnc-btn-refresh-jadwal').addEventListener('click', () => denganLoading($('dnc-btn-refresh-jadwal'), 'Memuat...', () => muatDataM2(true)));
  $('dnc-cari-jadwal').addEventListener('input', debounce(renderTabelJadwal));
  $('dnc-filter-jenis-lomba').addEventListener('change', renderTabelJadwal);
  $('dnc-filter-sesi-lomba')?.addEventListener('change', renderTabelJadwal);
  $('dnc-filter-tahun-lomba').addEventListener('change', renderTabelJadwal);
  $('dnc-filter-status-lomba').addEventListener('change', renderTabelJadwal);

  // Multi-Select & Hapus Massal Jadwal (DNC-M2, khusus Admin)
  $('dnc-check-all-jadwal')?.addEventListener('change', e => {
    if (!apakahAdminOwner()) {
      e.target.checked = false;
      return;
    }
    const centang = e.target.checked;
    const tbody = $('dnc-tabel-jadwal');
    if (!tbody) return;
    tbody.querySelectorAll('input.dnc-check-pilih[data-bulk-tipe="jadwal"]').forEach(cb => {
      cb.checked = centang;
      const id = cb.dataset.id;
      if (centang) stateMemori.terpilihJadwal.add(id);
      else stateMemori.terpilihJadwal.delete(id);
      cb.closest('tr')?.classList.toggle('dnc-baris-terpilih', centang);
    });
    perbaruiBilahMassalM2('jadwal');
  });

  $('dnc-tabel-jadwal')?.addEventListener('change', e => {
    const cb = e.target.closest('input.dnc-check-pilih[data-bulk-tipe="jadwal"]');
    if (!cb) return;
    if (!apakahAdminOwner()) {
      cb.checked = false;
      return;
    }
    const id = cb.dataset.id;
    if (cb.checked) stateMemori.terpilihJadwal.add(id);
    else stateMemori.terpilihJadwal.delete(id);
    cb.closest('tr')?.classList.toggle('dnc-baris-terpilih', cb.checked);
    perbaruiBilahMassalM2('jadwal');
  });

  $('dnc-btn-batal-pilih-jadwal')?.addEventListener('click', () => {
    stateMemori.terpilihJadwal.clear();
    renderTabelJadwal();
  });

  $('dnc-btn-hapus-massal-jadwal')?.addEventListener('click', hapusMassalJadwalLomba);

  // Tombol, Form & Filter Menu M3
  $('dnc-btn-refresh-m3').addEventListener('click', () => denganLoading($('dnc-btn-refresh-m3'), 'Memuat...', () => muatDataM3(true)));
  $('dnc-btn-terapkan-aturan-s1')?.addEventListener('click', () => denganLoading($('dnc-btn-terapkan-aturan-s1'), 'Menerapkan...', terapkanJadwal3Sesi));
  $('dnc-btn-toggle-suara-timer')?.addEventListener('click', toggleSuaraTimer);
  $('dnc-btn-tes-suara-timer')?.addEventListener('click', ujiSuaraNotifikasiTimer);
  $('dnc-banner-notif-tutup')?.addEventListener('click', tutupBannerNotifKategori);
  perbaruiTombolSuaraTimer();
  $('dnc-btn-cetak-juara').addEventListener('click', () => {
    document.querySelector('[data-tab-target="m3-juara"]')?.click();
    setTimeout(() => window.print(), 150);
  });
  $('dnc-select-lomba-m3').addEventListener('change', e => muatDetailLombaM3(e.target.value));
  $('dnc-tangkapan-sesi').addEventListener('change', () => {
    stateMemori.overrideManualSesiForm = true;
    stateMemori.overrideManualKategoriForm = false;
    sinkronSelectKategori('dnc-tangkapan-sesi', 'dnc-tangkapan-kategori', { sertakanPolos: true });
    sinkronFormTangkapanOtomatis();
    isiSelectPemancingM3();
    terapkanLapakDariPemancingM3();
    renderPreviewPoinTangkapan();
    renderBannerJendelaSesi1();
  });
  $('dnc-tangkapan-pemancing')?.addEventListener('change', terapkanLapakDariPemancingM3);
  $('dnc-tangkapan-kategori').addEventListener('change', () => {
    stateMemori.overrideManualKategoriForm = true;
    sinkronFormTangkapanOtomatis();
    renderPreviewPoinTangkapan();
    renderBannerJendelaSesi1();
  });
  $('dnc-tangkapan-jenis')?.addEventListener('change', renderPreviewPoinTangkapan);
  $('dnc-tangkapan-lapak')?.addEventListener('input', e => {
    const auto = deteksiBlokLapak({ nomorLapak: e.target.value });
    if (auto && $('dnc-tangkapan-blok-lapak')) $('dnc-tangkapan-blok-lapak').value = auto;
    sinkronHighlightLapakPicker(e.target.value);
  });

  $('dnc-btn-toggle-lapak-picker')?.addEventListener('click', () => {
    const picker = $('dnc-lapak-picker');
    const btn = $('dnc-btn-toggle-lapak-picker');
    if (!picker || !btn) return;
    const tersembunyi = picker.classList.toggle('dnc-disembunyikan');
    btn.setAttribute('aria-expanded', tersembunyi ? 'false' : 'true');
    btn.textContent = tersembunyi ? 'Tampilkan Grid' : 'Sembunyikan Grid';
  });

  $('dnc-lapak-picker')?.addEventListener('click', e => {
    const btn = e.target.closest('.dnc-lapak-btn[data-lapak]');
    if (!btn) return;
    const lapak = btn.dataset.lapak || '';
    const blok = btn.dataset.blok || deteksiBlokLapak({ nomorLapak: lapak });
    if ($('dnc-tangkapan-lapak')) $('dnc-tangkapan-lapak').value = lapak;
    if (blok && $('dnc-tangkapan-blok-lapak')) $('dnc-tangkapan-blok-lapak').value = blok;
    sinkronHighlightLapakPicker(lapak);
  });
  $('dnc-tangkapan-berat').addEventListener('input', renderPreviewPoinTangkapan);
  $('dnc-btn-batal-edit-tangkapan').addEventListener('click', resetFormTangkapan);

  $('dnc-form-tangkapan').addEventListener('submit', async e => {
    e.preventDefault();
    if (!stateMemori.lombaAktifM3) {
      tampilkanToast('Pilih jadwal lomba terlebih dahulu.', 'info');
      return;
    }
    const lomba = stateMemori.jadwal.find(j => j.id === stateMemori.lombaAktifM3);
    const sesiKe = $('dnc-tangkapan-sesi').value;
    const kategori = $('dnc-tangkapan-kategori').value;
    const jenisTimbang = dapatkanJenisTimbang({ jenisTimbang: $('dnc-tangkapan-jenis')?.value });
    const pemancingId = $('dnc-tangkapan-pemancing').value;
    const lapak = $('dnc-tangkapan-lapak').value.trim();
    const blokLapak = deteksiBlokLapak({ blokLapak: $('dnc-tangkapan-blok-lapak')?.value, nomorLapak: lapak }) || 'Lapak A';
    const beratKg = Number($('dnc-tangkapan-berat').value);
    const catatan = $('dnc-tangkapan-catatan').value.trim();
    const editId = $('dnc-tangkapan-id').value;

    if (editId && !wajibAdminOwner('mengubah catatan tangkapan')) {
      resetFormTangkapan();
      return;
    }
    if (!lomba || !pemancingId || !blokLapak || !lapak || !(beratKg > 0)) {
      tampilkanToast('Lengkapi pemancing, blok lapak, nomor lapak, dan berat ikan (> 0).', 'error');
      return;
    }
    const pmc = stateMemori.pemancing.find(p => p.id === pemancingId);
    const sk = stateMemori.sesiKategori.find(x => x.sesiKe === sesiKe && x.kategori === kategori);
    const masterTimer = dapatkanMasterTimerSesi(sesiKe);
    const timerAktifSaatTimbang = masterTimer.statusKategori === 'Berjalan' || masterTimer.statusKategori === 'Dijeda';
    const sisaDetikSesiSaatTimbang = masterTimer.statusKategori === 'Berjalan'
      ? Math.floor(Number(masterTimer.sisaDetik || 0))
      : (masterTimer.statusKategori === 'Dijeda'
        ? Math.max(0, Math.floor(Number(masterTimer.sisaDetik || 0)))
        : null);
    const durasiSesiDetikSaatTimbang = Math.round(Number(masterTimer.durasiMenit || 0) * 60);
    const statusTimerSaatTimbang = masterTimer.statusKategori || 'Belum Mulai';

    await denganLoading($('dnc-btn-simpan-tangkapan'), 'Menyimpan...', async () => {
      if (editId) {
        const lamaDoc = stateMemori.tangkapan.find(x => x.id === editId);
        const updatePayload = {
          sesiKategoriId: sk ? sk.id : '',
          sesiKe,
          kategori,
          jenisTimbang,
          pemancingId,
          namaPemancingSnapshot: pmc?.namaPemancing || '-',
          blokLapak,
          nomorLapak: lapak,
          beratKg: Number(beratKg.toFixed(3)),
          tahunPeriode: lomba.tahunPeriode,
          catatan
        };
        if (lamaDoc && lamaDoc.sesiKe !== sesiKe) {
          updatePayload.sisaDetikSesiSaatTimbang = sisaDetikSesiSaatTimbang;
          updatePayload.durasiSesiDetikSaatTimbang = durasiSesiDetikSaatTimbang;
          updatePayload.statusTimerSaatTimbang = statusTimerSaatTimbang;
        }
        await dbUpdate(COLLECTIONS.TANGKAPAN, editId, updatePayload);
        if (lomba.jenisLomba === 'Event Khusus') {
          await sinkronkanPoinEventLomba(lomba.id);
        }
        tampilkanToast('Catatan tangkapan berhasil diperbarui.');
      } else {
        await dbCreate(COLLECTIONS.TANGKAPAN, {
          lombaId: lomba.id,
          sesiKategoriId: sk ? sk.id : '',
          sesiKe,
          kategori,
          jenisTimbang,
          pemancingId,
          namaPemancingSnapshot: pmc?.namaPemancing || '-',
          blokLapak,
          nomorLapak: lapak,
          beratKg: Number(beratKg.toFixed(3)),
          waktuTimbang: new Date().toISOString(),
          sisaDetikSesiSaatTimbang,
          durasiSesiDetikSaatTimbang,
          statusTimerSaatTimbang,
          poinEventDidapat: 0,
          tahunPeriode: lomba.tahunPeriode,
          catatan
        });
        if (lomba.jenisLomba === 'Event Khusus') {
          await sinkronkanPoinEventLomba(lomba.id);
        }
        tampilkanToast(`${jenisTimbang} ${formatBerat(beratKg)} (${blokLapak}) tercatat.`);
      }
      resetFormTangkapan();
      tandaiSemuaKotor('DNC-M1', 'DNC-M4');
      await muatDetailLombaM3(lomba.id);
    });
  });

  $('dnc-cari-tangkapan').addEventListener('input', debounce(renderTabelTangkapanM3));
  $('dnc-filter-tangkapan-sesi').addEventListener('change', renderTabelTangkapanM3);
  $('dnc-filter-tangkapan-kategori').addEventListener('change', renderTabelTangkapanM3);
  $('dnc-filter-tangkapan-jenis')?.addEventListener('change', renderTabelTangkapanM3);
  $('dnc-filter-tangkapan-blok')?.addEventListener('change', renderTabelTangkapanM3);
  $('dnc-juara-sesi').addEventListener('change', () => {
    sinkronSelectKategori('dnc-juara-sesi', 'dnc-juara-kategori');
    renderPapanJuaraM3();
  });
  $('dnc-juara-kategori').addEventListener('change', renderPapanJuaraM3);
  $('dnc-nominasi-filter-sesi')?.addEventListener('change', renderNominasiLapakM3);

  // Multi-Select & Hapus Data M3 (khusus Admin)
  $('dnc-btn-hapus-semua-m3')?.addEventListener('click', hapusSemuaPenimbanganLombaM3);
  $('dnc-btn-hapus-juara-kategori')?.addEventListener('click', hapusSemuaJuaraKategoriM3);
  $('dnc-btn-hapus-massal-tangkapan')?.addEventListener('click', hapusMassalTangkapanM3);
  $('dnc-btn-batal-pilih-tangkapan')?.addEventListener('click', () => {
    stateMemori.terpilihTangkapan.clear();
    renderTabelTangkapanM3();
  });
  $('dnc-wadah-riwayat-sesi')?.addEventListener('change', e => {
    const cbAll = e.target.closest('input.dnc-check-pilih[data-bulk-all-sesi]');
    if (cbAll) {
      if (!apakahAdminOwner()) {
        cbAll.checked = false;
        return;
      }
      const sesi = cbAll.dataset.bulkAllSesi;
      const centang = cbAll.checked;
      const wadah = $('dnc-wadah-riwayat-sesi');
      wadah?.querySelectorAll('input.dnc-check-pilih[data-bulk-tipe="tangkapan"]').forEach(cb => {
        if (cb.dataset.sesi !== sesi) return;
        cb.checked = centang;
        const tid = cb.dataset.id;
        if (centang) stateMemori.terpilihTangkapan.add(tid);
        else stateMemori.terpilihTangkapan.delete(tid);
        cb.closest('tr')?.classList.toggle('dnc-baris-terpilih', centang);
      });
      perbaruiBilahMassalTangkapan();
      return;
    }

    const cb = e.target.closest('input.dnc-check-pilih[data-bulk-tipe="tangkapan"]');
    if (!cb) return;
    if (!apakahAdminOwner()) {
      cb.checked = false;
      return;
    }
    const tid = cb.dataset.id;
    if (cb.checked) stateMemori.terpilihTangkapan.add(tid);
    else stateMemori.terpilihTangkapan.delete(tid);
    cb.closest('tr')?.classList.toggle('dnc-baris-terpilih', cb.checked);
    perbaruiBilahMassalTangkapan();
  });

  // Tombol & Filter Menu M4
  $('dnc-btn-refresh-m4').addEventListener('click', () => denganLoading($('dnc-btn-refresh-m4'), 'Memuat...', () => muatDataM4(true)));
  $('dnc-filter-series-klasemen')?.addEventListener('change', renderKlasemenM4);
  $('dnc-filter-tahun-klasemen').addEventListener('change', renderKlasemenM4);
  $('dnc-cari-klasemen').addEventListener('input', debounce(renderKlasemenM4));
  $('dnc-btn-kelola-series')?.addEventListener('click', () => {
    document.querySelector('[data-tab-target="m4-series"]')?.click();
  });
  $('dnc-btn-tambah-series')?.addEventListener('click', () => bukaFormSeriesEvent());
  $('dnc-select-event-m4').addEventListener('change', renderDetailEventM4);
  $('dnc-btn-ubah-bobot-event').addEventListener('click', bukaModalBobotEvent);
  $('dnc-btn-cetak-klasemen').addEventListener('click', () => {
    document.querySelector('[data-tab-target="m4-klasemen"]')?.click();
    setTimeout(() => window.print(), 150);
  });
  $('dnc-btn-ekspor-klasemen').addEventListener('click', () => {
    const seriesId = $('dnc-filter-series-klasemen')?.value || 'ALL_YEAR';
    const thn = $('dnc-filter-tahun-klasemen').value || tahunSekarang();
    const sr = seriesId !== 'ALL_YEAR' ? stateMemori.seriesEvent.find(s => s.id === seriesId) : null;
    const rows = hitungKlasemenSeries({ seriesId, tahun: thn });
    const slug = sr ? sr.namaSeries.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : `tahun-${thn}`;
    unduhCsv(
      `klasemen-poin-series-${slug}.csv`,
      ['Peringkat', 'Kode Pemancing', 'Nama Pemancing', 'Jumlah Event', 'Induk 1', 'Induk 2', 'Induk 3', 'Total Berat Terbanyak', 'Total Berat (kg)', 'Total Poin'],
      rows.map((r, i) => [i + 1, r.kodePemancing, r.namaPemancing, r.jumlahEvent, r.induk1Count, r.induk2Count, r.induk3Count, r.totalBeratCount || 0, r.totalBerat.toFixed(3), r.totalPoin])
    );
    tampilkanToast('File CSV klasemen series berhasil diunduh.');
  });

  // Sub-Tab Perhitungan Hadiah Tahunan (DNC-M4) — 14 Kategori & Persentase Terkunci Permanen
  ['dnc-hadiah-jumlah-event', 'dnc-hadiah-biaya-event', 'dnc-hadiah-total-lapak', 'dnc-hadiah-persen-panitia'].forEach(idInp => {
    $(idInp)?.addEventListener('input', perbaruiParameterHadiahDariForm);
  });
  $('dnc-hadiah-pembulatan')?.addEventListener('change', perbaruiParameterHadiahDariForm);
  $('dnc-btn-sinkron-event-hadiah')?.addEventListener('click', sinkronkanJumlahEventHadiahM4);
  $('dnc-btn-sinkron-lapak-hadiah')?.addEventListener('click', sinkronkanLapakRealitaHadiahM4);
  $('dnc-btn-terapkan-dana-realita')?.addEventListener('click', terapkanDanaRealitaHadiahM4);
  $('dnc-btn-reset-hadiah')?.addEventListener('click', resetPresetHadiahM4);
  $('dnc-btn-simpan-hadiah')?.addEventListener('click', simpanKonfigurasiHadiahM4);

  // Tombol, Form & Filter Menu M5
  $('dnc-btn-refresh-m5').addEventListener('click', () => denganLoading($('dnc-btn-refresh-m5'), 'Memuat...', () => muatDataM5(true)));
  $('dnc-btn-tambah-pendaftaran').addEventListener('click', () => bukaFormPendaftaran());
  $('dnc-cari-tagihan-pendaftaran')?.addEventListener('input', debounce(renderTabelTagihanPendaftaran));
  $('dnc-filter-rekap-hadiah-tanggal')?.addEventListener('change', renderRekapHadiahSesiM5);
  $('dnc-filter-rekap-hadiah-sesi')?.addEventListener('change', renderRekapHadiahSesiM5);
  $('dnc-btn-reset-rekap-hadiah')?.addEventListener('click', () => {
    if ($('dnc-filter-rekap-hadiah-tanggal')) $('dnc-filter-rekap-hadiah-tanggal').value = '';
    if ($('dnc-filter-rekap-hadiah-sesi')) $('dnc-filter-rekap-hadiah-sesi').value = '';
    renderRekapHadiahSesiM5();
  });
  $('dnc-cari-daftar').addEventListener('input', debounce(renderTabelPendaftaran));
  $('dnc-filter-daftar-lomba').addEventListener('change', renderTabelPendaftaran);
  $('dnc-filter-daftar-status').addEventListener('change', renderTabelPendaftaran);

  $('dnc-btn-pintas-katalog-produk')?.addEventListener('click', () => {
    document.querySelector('.dnc-tab-btn[data-tab-target="m5-produk"]')?.click();
    bukaFormProduk();
  });
  $('dnc-kasir-filter-kategori')?.addEventListener('change', renderDropdownProdukKasir);
  $('dnc-kasir-status-bayar')?.addEventListener('change', sinkronFormStatusBayarKasir);
  $('dnc-cari-tagihan-kantin')?.addEventListener('input', debounce(renderTabelTagihanKantin));
  $('dnc-filter-status-kantin')?.addEventListener('change', renderTabelRiwayatKantin);
  $('dnc-cari-riwayat-kantin')?.addEventListener('input', debounce(renderTabelRiwayatKantin));
  $('dnc-btn-tambah-item-keranjang').addEventListener('click', tambahItemKeKeranjang);
  $('dnc-btn-kosongkan-keranjang').addEventListener('click', () => {
    stateMemori.keranjangKantin = [];
    renderKeranjangKantin();
  });
  $('dnc-form-kasir-kantin').addEventListener('submit', async e => {
    e.preventDefault();
    if (!apakahBolehCatatKantin()) {
      tampilkanToast('Akses dibatasi: Admin Keuangan hanya memproses pelunasan tagihan kantin.', 'error');
      return;
    }
    if (stateMemori.keranjangKantin.length === 0) {
      tampilkanToast('Tambahkan minimal 1 produk ke keranjang.', 'info');
      return;
    }
    const roleAktif = penggunaAktif?.role || 'Admin';
    const statusBayar = roleAktif === 'Petugas Kantin'
      ? 'Belum Bayar'
      : ($('dnc-kasir-status-bayar')?.value === 'Lunas' ? 'Lunas' : 'Belum Bayar');
    const tanggal = $('dnc-kasir-tanggal').value || hariIniIso();
    const metode = statusBayar === 'Lunas' ? ($('dnc-kasir-metode')?.value || 'Tunai') : '-';
    const pemancingId = $('dnc-kasir-pemancing').value || '';
    const catatan = $('dnc-kasir-catatan').value.trim();

    await denganLoading($('dnc-btn-simpan-penjualan'), 'Menyimpan...', async () => {
      for (const item of stateMemori.keranjangKantin) {
        const prod = await dbGetById(COLLECTIONS.PRODUK, item.produkId);
        if (!prod || Number(prod.stok || 0) < item.qty) {
          throw new Error(`Stok ${item.namaProduk} tidak mencukupi. Sisa: ${prod?.stok || 0}.`);
        }
      }
      let total = 0;
      const rincian = [];
      for (const item of stateMemori.keranjangKantin) {
        total += item.subtotal;
        rincian.push(`${item.namaProduk} x${item.qty}`);
        const prodLokal = stateMemori.produk.find(p => p.id === item.produkId);
        const stokBaru = Math.max(0, Number(prodLokal?.stok || 0) - item.qty);
        await dbUpdate(COLLECTIONS.PRODUK, item.produkId, { stok: stokBaru });
      }
      const pmcPembeli = pemancingId ? stateMemori.pemancing.find(p => p.id === pemancingId) : null;
      const namaPembeliSnapshot = pmcPembeli ? pmcPembeli.namaPemancing : 'Pembeli Umum';
      const itemsKantin = stateMemori.keranjangKantin.map(item => {
        const prodLokal = stateMemori.produk.find(p => p.id === item.produkId);
        const labaUnit = Number.isFinite(Number(item.keuntunganPerItem))
          ? Math.max(0, Number(item.keuntunganPerItem))
          : dapatkanKeuntunganPerItemProduk(prodLokal);
        return {
          produkId: item.produkId,
          namaProduk: item.namaProduk,
          qty: item.qty,
          hargaJual: Number(item.hargaJual || prodLokal?.hargaJual || 0),
          keuntunganPerItem: labaUnit,
          subtotalKeuntungan: item.qty * labaUnit
        };
      });
      const totalKeuntungan = itemsKantin.reduce((acc, it) => acc + Number(it.subtotalKeuntungan || 0), 0);
      const pencatat = penggunaAktif?.namaLengkap || roleAktif;
      const no = buatNomorTransaksi(tanggal, stateMemori.transaksi);
      await dbCreate(COLLECTIONS.TRANSAKSI, {
        nomorTransaksi: no,
        tanggalTransaksi: tanggal,
        jenisArus: 'Pemasukan',
        sumberKas: 'Penjualan Kantin',
        referensiId: '',
        pemancingId,
        namaPembeliSnapshot,
        itemsKantin,
        detailItem: rincian.join(', '),
        totalNominal: total,
        totalKeuntungan,
        statusBayar,
        metodeBayar: metode,
        dicatatOleh: pencatat,
        tanggalPelunasan: statusBayar === 'Lunas' ? tanggal : '',
        dilunasiOleh: statusBayar === 'Lunas' ? pencatat : '',
        catatan
      });
      stateMemori.keranjangKantin = [];
      $('dnc-kasir-catatan').value = '';
      tandaiSemuaKotor('DNC-M1');
      await muatDataM5(true);
      tampilkanToast(
        statusBayar === 'Lunas'
          ? `Penjualan kantin ${formatRupiah(total)} (Lunas) berhasil disimpan.`
          : `Pembelian kantin ${formatRupiah(total)} dicatat ke Tagihan Akumulasi (Belum Bayar).`
      );
    });
  });

  $('dnc-btn-tambah-produk').addEventListener('click', () => bukaFormProduk());
  $('dnc-cari-produk').addEventListener('input', debounce(renderTabelProduk));
  $('dnc-filter-kategori-produk').addEventListener('change', renderTabelProduk);

  $('dnc-btn-tambah-pengeluaran').addEventListener('click', bukaFormPengeluaran);
  $('dnc-filter-arus-mulai').addEventListener('change', renderTabelArusKas);
  $('dnc-filter-arus-sampai').addEventListener('change', renderTabelArusKas);
  $('dnc-filter-arus-jenis').addEventListener('change', renderTabelArusKas);
  $('dnc-filter-arus-sumber').addEventListener('change', renderTabelArusKas);
  $('dnc-cari-arus').addEventListener('input', debounce(renderTabelArusKas));
  $('dnc-btn-cetak-arus').addEventListener('click', () => window.print());
  $('dnc-btn-ekspor-arus').addEventListener('click', () => {
    const rows = dapatkanTransaksiArusTersaring();
    unduhCsv(
      `arus-kas-kolam-${hariIniIso()}.csv`,
      ['No Transaksi', 'Tanggal', 'Jenis Arus', 'Sumber Kas', 'Rincian', 'Metode', 'Nominal', 'Catatan'],
      rows.map(t => [t.nomorTransaksi, tanggalEfektifKas(t), t.jenisArus, t.sumberKas, t.detailItem, t.metodeBayar, t.totalNominal, t.catatan || ''])
    );
    tampilkanToast('File CSV arus kas berhasil diunduh.');
  });

  // Tombol & Form Menu M6
  $('dnc-set-login-gambar-input')?.addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      renderPratinjauGambarLoginM6(stateMemori.draftGambarLogin, 'Mengompresi gambar halaman login...');
      const hasil = await kompresGambarLogin(file);
      stateMemori.draftGambarLogin = hasil;
      const kb = Math.max(1, Math.round((hasil.length * 0.75) / 1024));
      renderPratinjauGambarLoginM6(hasil, `Gambar siap disimpan (~${kb} KB). Klik "Simpan Pengaturan" untuk menerapkan ke layar login.`);
      tampilkanToast('Gambar halaman login berhasil diproses. Klik Simpan Pengaturan untuk menyimpan.', 'info');
    } catch (err) {
      e.target.value = '';
      renderPratinjauGambarLoginM6(stateMemori.draftGambarLogin);
      tampilkanToast(err?.message || 'Gagal memproses gambar halaman login.', 'error');
    }
  });

  $('dnc-btn-hapus-login-gambar')?.addEventListener('click', () => {
    stateMemori.draftGambarLogin = '';
    if ($('dnc-set-login-gambar-input')) $('dnc-set-login-gambar-input').value = '';
    renderPratinjauGambarLoginM6('', 'Gambar halaman login akan dihapus setelah Anda menekan "Simpan Pengaturan".');
  });

  $('dnc-form-pengaturan').addEventListener('submit', async e => {
    e.preventDefault();
    if (!wajibAdminOwner('mengubah pengaturan sistem')) return;
    const nama = $('dnc-set-nama-kolam').value.trim();
    if (!nama) {
      tampilkanToast('Nama kolam pemancingan wajib diisi.', 'error');
      return;
    }
    const payload = {
      namaPemancingan: nama,
      gambarLogin: apakahUrlGambarLoginValid(stateMemori.draftGambarLogin) ? stateMemori.draftGambarLogin : '',
      defaultDurasiSesi1Menit: Math.max(1, Math.round(Number($('dnc-set-durasi-s1').value || 180))),
      defaultDurasiSesi2Menit: Math.max(1, Math.round(Number($('dnc-set-durasi-s2').value || 120))),
      defaultDurasiSesi3Menit: Math.max(1, Math.round(Number($('dnc-set-durasi-s3').value || 120))),
      defaultDurasiSesi4Menit: Math.max(1, Math.round(Number($('dnc-set-durasi-s4')?.value || 240))),
      defaultDurasiSesi5Menit: Math.max(1, Math.round(Number($('dnc-set-durasi-s5')?.value || 180))),
      defaultPoinInduk1: Math.max(0, Math.round(Number($('dnc-set-poin-induk1')?.value ?? 5))),
      defaultPoinInduk2: Math.max(0, Math.round(Number($('dnc-set-poin-induk2')?.value ?? 4))),
      defaultPoinInduk3: Math.max(0, Math.round(Number($('dnc-set-poin-induk3')?.value ?? 3))),
      defaultPoinTotalBerat: Math.max(0, Math.round(Number($('dnc-set-poin-total-berat')?.value ?? 2)))
    };
    await denganLoading($('dnc-btn-simpan-pengaturan'), 'Menyimpan...', async () => {
      const saved = await dbCreate(COLLECTIONS.PENGATURAN, payload, 'default_config');
      stateMemori.pengaturan = saved;
      stateMemori.draftGambarLogin = saved.gambarLogin || '';
      if ($('dnc-set-login-gambar-input')) $('dnc-set-login-gambar-input').value = '';
      renderPratinjauGambarLoginM6(stateMemori.draftGambarLogin);
      terapkanNamaKolamUI();
      tampilkanToast('Pengaturan kolam & gambar login berhasil disimpan.');
    });
  });

  $('dnc-btn-tambah-pengguna').addEventListener('click', () => bukaFormPengguna());
}

async function bootAplikasiDnc() {
  pasangEventListenerDnc();

  if (IS_PREVIEW) {
    $('dnc-preview-login-slot').innerHTML = `
      <div class="dnc-preview-banner">
        <strong>Mode Preview Aktif:</strong> Uji aplikasi tanpa setup Firebase.<br>
        Email: <code>${esc(PREVIEW_ADMIN_EMAIL)}</code> | Password: <code>${esc(PREVIEW_ADMIN_PASS)}</code>
      </div>`;
    await muatPengaturanPublikLogin();
    tampilkanLayarLogin();
    return;
  }

  // Mode Produksi: zero dummy & zero preview UI
  $('dnc-preview-login-slot').innerHTML = '';
  try {
    const { auth, authMod } = await initFirebaseJikaProduksi();
    muatPengaturanPublikLogin();
    authMod.onAuthStateChanged(auth, async user => {
      if (!user) {
        muatPengaturanPublikLogin();
        tampilkanLayarLogin();
        return;
      }
      try {
        const profil = await dbGetById(COLLECTIONS.PENGGUNA, user.uid);
        if (apakahRoleDiizinkan(profil)) {
          await masukKeShellAplikasi(profil);
        } else {
          await authMod.signOut(auth);
          tampilkanLayarLogin('Akun ini belum terdaftar aktif sebagai Admin, Admin Keuangan, Panitia, atau Petugas Kantin.');
        }
      } catch (err) {
        tampilkanLayarLogin(terjemahkanErrorFirebase(err));
      }
    });
  } catch (err) {
    tampilkanLayarLogin(terjemahkanErrorFirebase(err));
  }
}

bootAplikasiDnc();
// ===== AKHIR BLOK: DNC_BOOT =====
