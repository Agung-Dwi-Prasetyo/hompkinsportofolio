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
// DATA KOTAK UTAMA ALA PS4
// ==========================================
const projects = [
  {
    id: 'about', cover: 'pras',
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
    video: 'kenal-lebih.mp4', mark: 'KL'
  },
  {
    id: 'kala', tag: 'Web App', title: 'Kala Tenang', mark: '❧',
    subtitle: 'Ruang refleksi dan latihan regulasi emosi',
    description: 'Pilih suasana hati, tulis jurnal dengan panduan, atau ikuti latihan pernapasan dan Butterfly Hug. Kala Tenang bisa digunakan tanpa akun dan menyimpan catatan di perangkat pengguna.',
    tags: ['Journaling', 'UI/UX', 'JavaScript'],
    tileBg: 'linear-gradient(140deg,#6fb99a,#164b43)',
    screenBg: 'linear-gradient(135deg,#092624,#185548,#041918)',
    preview: true, cover: 'kala', link: 'https://kalatenang.vercel.app/'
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
    link: 'https://web-janji-esok-hari.vercel.app/index.html', cover: 'janji', preview: true
  },
  {
    id: 'jeda-riuh', tag: 'Glodok', title: 'Jeda di Tengah Riuh', cover: 'glodok-09',
    subtitle: 'Glodok, Jakarta · 15 foto dalam tiga babak',
    description: 'Dari peron stasiun, langkah membawa kita melewati pasar dan deretan bangunan tua. Di balik gerbang kelenteng, riuh jalanan perlahan mereda.',
    tags: ['Fotografi dokumenter', 'Fujifilm X-T20'],
    tileBg: '#884115', screenBg: 'linear-gradient(135deg,#23160f,#753618,#1d0b06)',
    series: [
      ['01 · Gerbang Kota',
        ['glodok-01','Dua penumpang di tepi peron'],
        ['glodok-00','Seorang pemuda berkacamata menoleh ke kanan'],
        ['glodok-13','Gedung tinggi terlihat dari celah dua bangunan']],
      ['02 · Denyut & Luka',
        ['glodok-14','Kerumunan pejalan kaki di antara lapak pasar'],
        ['glodok-02','Kios dengan barang dagangan berwarna merah'],
        ['glodok-10','Sudut bangunan tua dengan jendela gelap'],
        ['glodok-11','Gulungan kawat di atas tembok'],
        ['glodok-12','Bayangan jatuh melintasi dinding dan jendela berkisi']],
      ['03 · Titik Tenang',
        ['glodok-03','Gerbang kelenteng dengan dua lampion merah'],
        ['glodok-08','Pintu masuk berbingkai aksara emas'],
        ['glodok-07','Deretan altar di balik wadah dupa'],
        ['glodok-06','Ukiran keemasan membingkai altar'],
        ['glodok-05','Patung di antara ornamen merah dan emas'],
        ['glodok-04','Detail patung dalam cahaya hangat'],
        ['glodok-09','Siluet naga di bubungan atap saat matahari rendah']]
    ]
  },
  {
    id: 'foto', tag: 'Fotografi', title: 'Cerita dalam Foto', cover: '0-04',
    subtitle: '18 foto pilihan dari 6 seri dokumenter',
    tileBg: '#723a19', screenBg: 'linear-gradient(135deg,#221c1b,#62402b,#180f0a)',
    description: 'Dari jalanan Jakarta sampai malam di Malioboro. Pilih foto untuk melihat bingkai utuhnya.',
    tags: ['Dokumenter', 'Fotografi jalanan'],
    series: [
      ['Aksi CFD', ['0-04','Seruan lewat megafon'], ['0-17','Kerumunan di jalan raya'], ['0-06','Pesan di atas kain']],
      ['Reformasi Polri', ['3-04','Barisan massa dan spanduk'], ['3-08','Potret peserta aksi'], ['3-10','Papan tuntutan di bawah pepohonan']],
      ['Kelas Jurnalis Cilik', ['2-17','Kapal melintas di pelabuhan'], ['2-10','Belajar memotret bersama'], ['2-04','Siluet di tepi air saat senja']],
      ['Rumcit', ['4-02','Relawan di depan kelas'], ['4-06','Tangan kecil menggambar di kertas'], ['4-35','Bermain bersama relawan']],
      ['PIMNAS', ['1-42','Persiapan di dekat jendela'], ['1-26','Foto bersama di kampus'], ['1-35','Kontingen berjaket kuning']],
      ['Study Tour', ['6-12','Stupa Borobudur'], ['7-26','Duduk di bangku kota'], ['7-42','Papan Jalan Malioboro di malam hari']]
    ]
  },
  {
    id: 'lab-promed', tag: 'Web Dev', title: 'Lab Promed', mark: '&lt;/&gt;',
    subtitle: 'Pengembangan Website & UI/UX Produksi Media',
    description: 'Proyek desain antarmuka dan pengembangan website untuk Lab Produksi Media.',
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
    tileBg: 'linear-gradient(135deg,#6a11cb,#2575fc)',
    screenBg: 'linear-gradient(135deg,#1b0a3d,#3b1c7a,#0b041c)'
  },
  {
    id: 'activity', cover: '1-35',
    tag: 'Experience',
    title: 'Aktivitas',
    subtitle: 'Organisasi, Lab & Kolaborasi',
    tileBg: 'linear-gradient(135deg, #4e342e, #8d6e63)',
    screenBg: 'linear-gradient(135deg, #211512 0%, #4e342e 60%, #120b09 100%)',
    description: '• Departemen Kajian dan Aksi Strategis (KASTRAT) BEM Vokasi UI 2026<br>• Anggota Lab POLAR Universitas Indonesia<br>• Tim PKM-PM Janji Esok Hari (Lolos PIMNAS)<br>• Pengalaman magang Graphic Designer di PT Pilar Edukasi Utama',
    tags: ['BEM Vokasi UI', 'Lab POLAR', 'Graphic Design']
  },
  {
    id: 'sosmed', mark: '@',
    tag: 'Connect',
    title: 'Sosmed & Kontak',
    subtitle: 'GitHub, LinkedIn, dan Instagram',
    tileBg: 'linear-gradient(135deg, #37474f, #607d8b)',
    screenBg: 'linear-gradient(135deg, #10171b 0%, #263238 60%, #070a0c 100%)',
    description: 'Terhubung untuk diskusi project web, UI/UX, WebAR, desain grafis, atau kolaborasi kreatif lainnya.',
    tags: ['GitHub', 'LinkedIn', 'Instagram'],
    links: [
      { label: 'GitHub ↗', url: 'https://github.com/Agung-Dwi-Prasetyo' },
      { label: 'LinkedIn ↗', url: 'https://linkedin.com/in/agung-prasetyoo' },
      { label: 'Instagram ↗', url: 'https://instagram.com/agdpras' }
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
  introScreen.inert = false;
  dashboard.inert = true;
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
  introScreen.inert = true;
  dashboard.inert = false;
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
    <button type="button" class="ps4-tile ${idx === activeIndex ? 'active' : ''}" data-index="${idx}" style="background:${p.tileBg}">
      ${p.mark ? `<span aria-hidden="true" class="mark">${p.mark}</span>` : `<img alt="" src="assets/${p.cover}.webp">`}
      <span class="tile-tag">${p.tag}</span>
      <span class="tile-title">${p.title}</span>
    </button>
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

  if (document.activeElement.closest('.ps4-tile')) tiles[idx].focus({preventScroll:true});
  const current = projects[activeIndex];
  detailTitle.textContent = current.title;
  detailSubtitle.textContent = current.subtitle;
  ps4Bg.style.background = current.screenBg;

  tiles[activeIndex].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function openProjectModal(project) {
  playSfx('select');

  let media = '';
  if (project.video) {
    media = `<video controls playsinline preload="none" poster="assets/kenal.webp" src="assets/${project.video}" aria-label="Tutorial admin Kenal Lebih"></video>
      <p>Simulasi admin · 48 detik · Panduan teks tanpa suara</p>`;
  } else if (project.series) {
    media = project.series.map(([name, ...photos]) => `
      <h3>${name}</h3><div class="photos ${project.id === 'jeda-riuh' ? 'story' : ''}">${photos.map(([file, alt]) =>
        `<button type="button"><img loading="lazy" src="assets/${file}.webp" alt="${alt}"></button>`
      ).join('')}</div>`).join('');
  } else if (project.cover) {
    media = `<img class="preview" src="assets/${project.cover}.webp" alt="${project.preview ? 'Tampilan ' + project.title : project.id === 'about' ? 'Agung Dwi Prasetyo' : 'Kontingen PIMNAS'}">`;
  }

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
    ${media}
    <div class="modal-tags">
      ${project.tags.map((t) => `<span>${t}</span>`).join('')}
    </div>
    <div>${actionsHtml}</div>
  `;
  modal.classList.remove('hidden');
  dashboard.inert = true;
  closeModalBtn.focus();
  modalContent.parentElement.scrollTop = 0;
  const photos = [...modalContent.querySelectorAll('.photos img')];
  photos.forEach((img, index) => {
    img.parentElement.onclick = () => showPhoto(photos, index);
  });
}

function closeModal() {
  modalContent.replaceChildren();
  modal.classList.add('hidden');
  dashboard.inert = false;
  carousel.children[activeIndex].focus({preventScroll: true});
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
  if (viewer.open) {
    if (e.key === 'ArrowLeft') viewer.querySelector('.prev').click();
    if (e.key === 'ArrowRight') viewer.querySelector('.next').click();
    return;
  }
  if (!modal.classList.contains('hidden')) {
    if (e.key === 'Escape') closeModal();
    return;
  }
  if (e.key === 'ArrowRight') setActiveIndex(activeIndex + 1);
  if (e.key === 'ArrowLeft') setActiveIndex(activeIndex - 1);
  if (e.key === 'Enter' && !e.target.closest('button')) { e.preventDefault(); openProjectModal(projects[activeIndex]); }
});

const viewer = document.querySelector('#viewer');
function showPhoto(photos, index) {
  function update(delta) {
    index = (index + delta + photos.length) % photos.length;
    const photo = photos[index];
    const full = viewer.querySelector('img');
    full.src = photo.src;
    full.alt = photo.alt;
    viewer.querySelector('figcaption').textContent = photo.alt;
    const series = photo.closest('.photos').previousElementSibling.textContent;
    viewer.querySelector('output').textContent = `${series} · ${index + 1} / ${photos.length}`;
  }
  viewer.querySelector('.prev').onclick = () => update(-1);
  viewer.querySelector('.next').onclick = () => update(1);
  viewer.querySelector('.exit').onclick = () => viewer.close();
  update(0);
  viewer.showModal();
}
renderTiles();
setActiveIndex(0);
startMarvelIntro();