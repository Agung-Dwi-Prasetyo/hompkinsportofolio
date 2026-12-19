const introScreen = document.getElementById('marvel-intro');
const marvelFlip = document.getElementById('marvel-flip');
const marvelLogo = document.getElementById('marvel-logo');
const skipIntroBtn = document.getElementById('skip-intro');
const replayIntroBtn = document.getElementById('btn-replay-intro');

const dashboard = document.getElementById('ps4-dashboard');
const ps4Bg = document.getElementById('ps4-bg');
const carousel = document.getElementById('project-carousel');
const detailTitle = document.getElementById('detail-title');
const detailSubtitle = document.getElementById('detail-subtitle');
const btnStart = document.getElementById('btn-start-project');
const btnSfx = document.getElementById('btn-sfx');
const clockEl = document.getElementById('ps4-clock');

const modal = document.getElementById('ps4-modal');
const modalContent = document.getElementById('modal-content');
const closeModalBtn = document.getElementById('close-modal');

// ==========================================
// DATA 7 KOTAK UTAMA ALA PS4
// ==========================================
const projects = [
  {
    id: 'about',
    tag: 'Profile',
    title: 'About Me',
    subtitle: 'Agung Dwi Prasetyo — Produksi Media, UI/UX & WebAR',
    tileBg: 'linear-gradient(135deg, #1d3557, #457b9d)',
    screenBg: 'linear-gradient(135deg, #091526 0%, #1d3557 60%, #050c17 100%)',
    description: 'Mahasiswa Program Pendidikan Vokasi Universitas Indonesia, jurusan Produksi Media (SPICE Human-Computer Interaction). Fokus pada desain UI/UX, pengembangan web interaktif, WebAR, desain grafis, dan fotografi dokumenter.',
    tags: ['UI/UX', 'WebAR', 'HTML / CSS / JS', 'Photography']
  },
  {
    id: 'kenal-lebih',
    tag: 'WebAR',
    title: 'Kenal Lebih',
    subtitle: 'Platform Profil Digital & Kartu Nama Interaktif Berbasis WebAR',
    tileBg: 'linear-gradient(135deg, #0072ff, #00c6ff)',
    screenBg: 'linear-gradient(135deg, #001c4d 0%, #00449e 60%, #001433 100%)',
    description: 'Platform profil & portofolio digital berbasis WebAR menggunakan A-Frame, MindAR, dan Supabase. Dilengkapi admin dashboard, pointer 3D interaktif, dan galeri karya yang bisa digeser langsung dari browser.',
    tags: ['A-Frame', 'MindAR', 'Supabase', 'JavaScript'],
    link: 'https://link-kenal-lebih.com'
  },
  {
    id: 'lab-promed',
    tag: 'Web Dev',
    title: 'Lab Promed',
    subtitle: 'Pengembangan Website & UI/UX Produksi Media',
    tileBg: 'linear-gradient(135deg, #6a11cb, #2575fc)',
    screenBg: 'linear-gradient(135deg, #1b0a3d 0%, #3b1c7a 60%, #0b041c 100%)',
    description: 'Tulis ringkasan fitur utama, peran lo, dan hasil pengerjaan di project Lab Promed di sini.',
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
    link: 'https://link-lab-promed.com'
  },
  {
    id: 'janji-esok',
    tag: 'PKM-PM',
    title: 'Janji Esok Hari',
    subtitle: 'Program Kreativitas Mahasiswa — Lolos PIMNAS',
    tileBg: 'linear-gradient(135deg, #009688, #26a69a)',
    screenBg: 'linear-gradient(135deg, #042b27 0%, #0a5c53 60%, #021412 100%)',
    description: 'Program pengabdian masyarakat pendanaan Dikti yang lolos ke PIMNAS, mencakup buku panduan mitra ber-HKI, buku saku, lembar journaling, policy brief, dan website pendukung.',
    tags: ['PIMNAS', 'Website', 'Content Design'],
    link: '#'
  },
  {
    id: 'jeda-riuh',
    tag: 'Fotografi',
    title: 'Jeda di Tengah Riuh',
    subtitle: 'Seri Street Documentary Glodok (15 Foto · 3 Babak)',
    tileBg: 'linear-gradient(135deg, #d84315, #ff8f00)',
    screenBg: 'linear-gradient(135deg, #2e1204 0%, #752f0c 60%, #170801 100%)',
    description: 'Seri dokumenter jalanan di kawasan Glodok, Jakarta dalam 15 foto yang dibagi menjadi tiga babak cerita:',
    chapters: [
      { title: '1. Gerbang Kota', desc: 'Transisi dari hiruk-pikuk stasiun menuju lorong dan wajah awal kawasan Glodok.' },
      { title: '2. Denyut & Luka', desc: 'Aktivitas pasar, pekerja, dan jejak sejarah bangunan tua yang bertahan di tengah kota.' },
      { title: '3. Titik Tenang', desc: 'Momen jeda dan ruang sunyi yang tersisa di sela keramaian.' }
    ],
    tags: ['Street Photography', 'Fujifilm X-T20', 'Storytelling']
  },
  {
    id: 'activity',
    tag: 'Experience',
    title: 'Aktivitas',
    subtitle: 'Organisasi, Lab & Kolaborasi',
    tileBg: 'linear-gradient(135deg, #4e342e, #8d6e63)',
    screenBg: 'linear-gradient(135deg, #211512 0%, #4e342e 60%, #120b09 100%)',
    description: '• Departemen Kajian dan Aksi Strategis (KASTRAT) BEM Vokasi UI 2026<br>• Anggota Lab POLAR Universitas Indonesia<br>• Tim PKM-PM Janji Esok Hari (Lolos PIMNAS)<br>• Pengalaman magang Graphic Designer di PT Pilar Edukasi Utama',
    tags: ['BEM Vokasi UI', 'Lab POLAR', 'Graphic Design']
  },
  {
    id: 'sosmed',
    tag: 'Connect',
    title: 'Sosmed & Kontak',
    subtitle: 'GitHub, LinkedIn, Instagram & Email',
    tileBg: 'linear-gradient(135deg, #37474f, #607d8b)',
    screenBg: 'linear-gradient(135deg, #10171b 0%, #263238 60%, #070a0c 100%)',
    description: 'Terhubung untuk diskusi project web, UI/UX, WebAR, desain grafis, atau kolaborasi kreatif lainnya.',
    tags: ['GitHub', 'LinkedIn', 'Instagram', 'Email'],
    links: [
      { label: 'GitHub ↗', url: 'https://github.com/username' },
      { label: 'LinkedIn ↗', url: 'https://linkedin.com/in/username' },
      { label: 'Instagram ↗', url: 'https://instagram.com/username' },
      { label: 'Email ↗', url: 'mailto:emailkamu@gmail.com' }
    ]
  }
];

// ==========================================
// INTRO ALA MARVEL (FLIP PANEL -> BADGE MERAH)
// ==========================================
const flipFrames = [
  { word: 'UI/UX', bg: '#7a0c0c' },
  { word: 'WEBAR', bg: '#102a5c' },
  { word: 'CODE', bg: '#1f4d3a' },
  { word: 'PHOTO', bg: '#6e3410' },
  { word: 'DESIGN', bg: '#4a154b' },
  { word: 'PRAS', bg: '#9e1318' }
];

let introTimer = null;
let flipInterval = null;
let introClosed = false;

function startMarvelIntro() {
  if (!introScreen || !dashboard || !marvelLogo || !marvelFlip) return;
  clearTimeout(introTimer);
  clearInterval(flipInterval);

  introClosed = false;
  introScreen.classList.remove('fade-out');
  dashboard.classList.add('hidden');
  marvelLogo.classList.remove('show', 'locked');

  let frameIdx = 0;
  setTimeout(() => marvelLogo.classList.add('show'), 120);

  flipInterval = setInterval(() => {
    const f = flipFrames[frameIdx % flipFrames.length];
    marvelFlip.textContent = f.word;
    marvelFlip.style.background = f.bg;
    frameIdx++;
  }, 95);

  setTimeout(() => {
    clearInterval(flipInterval);
    marvelFlip.textContent = '';
    marvelFlip.style.background = 'radial-gradient(circle, #c81d25 0%, #3d0406 85%)';
    marvelLogo.classList.add('locked');
  }, 1900);

  introTimer = setTimeout(finishIntro, 3300);
}

function finishIntro() {
  if (introClosed) return;
  introClosed = true;
  clearTimeout(introTimer);
  clearInterval(flipInterval);
  if (introScreen) introScreen.classList.add('fade-out');
  if (dashboard) dashboard.classList.remove('hidden');
}

if (skipIntroBtn) skipIntroBtn.addEventListener('click', finishIntro);
if (replayIntroBtn) replayIntroBtn.addEventListener('click', startMarvelIntro);

// ==========================================
// SFX RETRO ALA PS4 (WEB AUDIO API)
// ==========================================
let sfxEnabled = true;
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playSfx(type) {
  if (!sfxEnabled) return;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  const now = audioCtx.currentTime;

  if (type === 'move') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.04);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.start(now);
    osc.stop(now + 0.05);
  } else if (type === 'select') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(1040, now + 0.09);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.start(now);
    osc.stop(now + 0.12);
  }
}

btnSfx.addEventListener('click', () => {
  sfxEnabled = !sfxEnabled;
  btnSfx.textContent = sfxEnabled ? 'SFX: ON' : 'SFX: OFF';
});

// ==========================================
// JAM REAL-TIME TOP BAR
// ==========================================
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  clockEl.textContent = `${h}:${m}`;
}
updateClock();
setInterval(updateClock, 10000);

// ==========================================
// RENDER & NAVIGASI CAROUSEL PS4
// ==========================================
let activeIndex = 0;

function renderTiles() {
  carousel.innerHTML = projects.map((p, idx) => `
    <div class="ps4-tile ${idx === activeIndex ? 'active' : ''}" data-index="${idx}" style="background:${p.tileBg}">
      <span class="tile-tag">${p.tag}</span>
      <span class="tile-title">${p.title}</span>
    </div>
  `).join('');

  document.querySelectorAll('.ps4-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      const idx = Number(tile.dataset.index);
      if (idx === activeIndex) {
        openProjectModal(projects[idx]);
      } else {
        setActiveIndex(idx);
      }
    });
  });
}

function setActiveIndex(idx) {
  if (idx < 0 || idx >= projects.length) return;
  activeIndex = idx;
  playSfx('move');

  const tiles = document.querySelectorAll('.ps4-tile');
  tiles.forEach((t, i) => t.classList.toggle('active', i === activeIndex));

  const current = projects[activeIndex];
  detailTitle.textContent = current.title;
  detailSubtitle.textContent = current.subtitle;
  ps4Bg.style.background = current.screenBg;

  tiles[activeIndex].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function openProjectModal(project) {
  playSfx('select');

  const chaptersHtml = project.chapters
    ? `<div class="modal-chapters">
        ${project.chapters.map((c) => `
          <div class="chapter-card">
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
          </div>
        `).join('')}
      </div>`
    : '';

  let actionsHtml = '';
  if (project.links && project.links.length) {
    actionsHtml = project.links
      .map((l) => `<a class="modal-btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`)
      .join('');
  } else if (project.link && project.link !== '#') {
    actionsHtml = `<a class="modal-btn" href="${project.link}" target="_blank" rel="noopener">Kunjungi Project ↗</a>`;
  }

  modalContent.innerHTML = `
    <h2>${project.title}</h2>
    <p>${project.description}</p>
    ${chaptersHtml}
    <div class="modal-tags">
      ${project.tags.map((t) => `<span>${t}</span>`).join('')}
    </div>
    <div>${actionsHtml}</div>
  `;
  modal.classList.remove('hidden');
}

function closeModal() {
  modal.classList.add('hidden');
}

btnStart.addEventListener('click', () => openProjectModal(projects[activeIndex]));
closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

document.querySelectorAll('.top-btn[data-modal="contact"]').forEach((btn) => {
  btn.addEventListener('click', () => openProjectModal(projects[projects.length - 1]));
});

// Keyboard Arrow Keys + Enter + Esc
window.addEventListener('keydown', (e) => {
  if (!introClosed) {
    finishIntro();
    return;
  }
  if (!modal.classList.contains('hidden')) {
    if (e.key === 'Escape') closeModal();
    return;
  }
  if (e.key === 'ArrowRight') setActiveIndex(activeIndex + 1);
  if (e.key === 'ArrowLeft') setActiveIndex(activeIndex - 1);
  if (e.key === 'Enter') openProjectModal(projects[activeIndex]);
});

renderTiles();
setActiveIndex(0);
startMarvelIntro();