const introScreen = document.getElementById('marvel-intro');
const marvelFlip = document.getElementById('marvel-flip');
const marvelLogo = document.getElementById('marvel-logo');
const skipIntroBtn = document.getElementById('skip-intro');
const replayIntroBtn = document.getElementById('btn-replay-intro');

const dashboard = document.getElementById('ps4-dashboard');
const ps4Bg = document.getElementById('ps4-bg');
const carousel = document.getElementById('project-carousel');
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
    title: 'Jurnal Pras',
    subtitle: 'Agung Dwi Prasetyo — Produksi Media, UI/UX & WebAR',
    screenBg: 'linear-gradient(135deg, #091526 0%, #1d3557 60%, #050c17 100%)',
    description: 'Aku Pras, mahasiswa Produksi Media di Vokasi UI, jalur SPICE Human-Computer Interaction. Di sini aku menyimpan cerita dari organisasi, proyek bareng tim, dan waktu yang kuhabiskan di balik kamera.',
    tags: ['UI/UX', 'WebAR', 'HTML / CSS / JS', 'Photography']
  },
  {
    id: 'kenal-lebih',
    tag: 'WebAR',
    title: 'Kenal Lebih',
    subtitle: 'Platform Profil Digital & Kartu Nama Interaktif Berbasis WebAR',
    screenBg: 'linear-gradient(135deg, #001c4d 0%, #00449e 60%, #001433 100%)',
    description: 'Platform profil & portofolio digital berbasis WebAR menggunakan A-Frame, MindAR, dan Supabase. Dilengkapi admin dashboard, pointer 3D interaktif, dan galeri karya yang bisa digeser langsung dari browser.',
    tags: ['A-Frame', 'MindAR', 'Supabase', 'JavaScript'],
    video: 'kenal-lebih.mp4', cover: 'kenal', mark: 'KL'
  },
  {
    id: 'kala', tag: 'Web App', title: 'Kala Tenang',
    subtitle: 'Ruang refleksi dan latihan regulasi emosi',
    description: 'Pilih suasana hati, tulis jurnal dengan panduan, atau ikuti latihan pernapasan dan Butterfly Hug. Kala Tenang bisa digunakan tanpa akun dan menyimpan catatan di perangkat pengguna.',
    tags: ['Journaling', 'UI/UX', 'JavaScript'],
    screenBg: 'linear-gradient(135deg,#092624,#185548,#041918)',
    video: 'kala-tenang.mp4', cover: 'kala', link: 'https://kalatenang.vercel.app/'
  },
  {
    id: 'janji-esok',
    tag: 'PKM-PM',
    title: 'Janji Esok Hari',
    subtitle: 'Program Kreativitas Mahasiswa — Lolos PIMNAS',
    screenBg: 'linear-gradient(135deg, #042b27 0%, #0a5c53 60%, #021412 100%)',
    description: 'Program pengabdian masyarakat pendanaan Dikti yang lolos ke PIMNAS, mencakup buku panduan mitra ber-HKI, buku saku, lembar journaling, policy brief, dan website pendukung.',
    tags: ['PIMNAS', 'Website', 'Content Design'],
    link: 'https://web-janji-esok-hari.vercel.app/index.html', cover: 'janji', video: 'janji-esok-hari.mp4'
  },
  {
    id: 'jeda-riuh', tag: 'Glodok', title: 'Jeda di Tengah Riuh', cover: 'glodok-09',
    subtitle: 'Glodok, Jakarta · 15 foto dalam tiga babak',
    description: 'Dari peron stasiun, langkah membawa kita melewati pasar dan deretan bangunan tua. Di balik gerbang kelenteng, riuh jalanan perlahan mereda.',
    tags: ['Fotografi dokumenter', 'Fujifilm X-T20'],
    screenBg: 'linear-gradient(135deg,#23160f,#753618,#1d0b06)',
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
    screenBg: 'linear-gradient(135deg,#221c1b,#62402b,#180f0a)',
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
    id: 'lab-promed', tag: 'Web Dev', title: 'Lab Promed',
    subtitle: 'Pengembangan Website & UI/UX Produksi Media',
    description: 'Proyek desain antarmuka dan pengembangan website untuk Lab Produksi Media.',
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
    screenBg: 'linear-gradient(135deg,#1b0a3d,#3b1c7a,#0b041c)'
  },
  {
    id: 'sosmed', mark: '@',
    tag: 'Connect',
    title: 'Sosmed & Kontak',
    subtitle: 'GitHub, LinkedIn, dan Instagram',
    screenBg: 'linear-gradient(135deg, #10171b 0%, #263238 60%, #070a0c 100%)',
    description: 'Terhubung untuk diskusi project web, UI/UX, WebAR, desain grafis, atau kolaborasi kreatif lainnya.',
    tags: ['GitHub', 'LinkedIn', 'Instagram'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Agung-Dwi-Prasetyo' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/agung-prasetyoo' },
      { label: 'Instagram', url: 'https://instagram.com/agdpras' }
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
  try { sessionStorage.setItem('intro','seen'); } catch { /* Private browsing */ }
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
  if (!sfxEnabled || !AudioCtx) return;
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
  btnSfx.textContent = sfxEnabled ? 'SFX ON' : 'SFX OFF';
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
// Jurnal dan catatan foto
const journal = [
  ['KASTRAT · BEM Vokasi UI 2026','Membaca isu dari dekat','Aku bergabung dengan Departemen Kajian dan Aksi Strategis BEM Vokasi UI pada 2026. Di luar kegiatan kampus, aku juga merekam cara orang menyuarakan pendapat di jalan. Dalam foto CFD ini, aku memilih mendekat ke tulisan tangan di atas kain.','0-06','Tulisan tangan pada kain saat aksi CFD','foto','Lihat seri dokumenter'],
  ['Lab POLAR · Universitas Indonesia','Di balik layar','Aku juga jadi anggota Lab POLAR UI. Saat merancang antarmuka, aku mencoba melihatnya dari sisi pengunjung baru. Begitu halaman terbuka, apa yang pertama kali terlihat? Ke mana mereka akan mengetuk?',null,null,'kenal-lebih','Lihat eksperimen WebAR'],
  ['PKM-PM · PIMNAS','Janji Esok Hari','Bersama tim Janji Esok Hari, aku ikut dalam program pengabdian masyarakat yang lolos ke PIMNAS. Di balik dua foto ini ada buku panduan, lembar jurnal, dan website yang merangkum perjalanan program kami.',null,null,'janji-esok','Jelajahi Janji Esok Hari'],
  ['Magang · PT Pilar Edukasi Utama','Ruang kerja desain','Saat magang sebagai desainer grafis, aku berhadapan dengan pilihan yang juga kutemui waktu membuat website. Mana yang harus terlihat dulu, seberapa besar judulnya, dan di mana mata bisa beristirahat?',null,null,null,null],
  ['Fotografi · Glodok','Mencari jeda','Di Glodok, aku membawa kamera dari peron sampai ke kelenteng. Dari lima belas bingkai, aku memilih siluet naga di ujung atap untuk menutup cerita.','glodok-09','Cahaya di tepi atap kelenteng','jeda-riuh','Baca Jeda di Tengah Riuh']
];
const teamPhotos = [
  ['tim-janji-studio','Potret studio lima anggota tim Janji Esok Hari'],
  ['tim-janji-luar','Tim Janji Esok Hari berfoto bersama di depan gedung']
];
const notes = {
  'Aksi CFD':'Satu orang mengangkat megafon, lalu bingkai melebar ke kerumunan. Dari dekat, suara itu bisa dibaca pada kain yang dipenuhi tulisan tangan.',
  'Reformasi Polri':'Di antara spanduk dan barisan massa, kamera berhenti pada satu wajah. Sesudahnya, papan tuntutan membawa kita kembali ke alasan orang-orang berkumpul.',
  'Kelas Jurnalis Cilik':'Kapal melintasi pelabuhan. Di darat, tangan-tangan kecil belajar mengarahkan kamera. Saat cahaya turun, orang-orang di tepi air tinggal siluet.',
  'Rumcit':'Kelas dimulai dari depan ruangan. Di atas meja, garis demi garis memenuhi kertas, lalu permainan mempertemukan anak-anak dan relawan.',
  'PIMNAS':'Dari meja di dekat jendela ke halaman kampus, jarak kamera perlahan menjauh. Satu orang yang bersiap berganti dengan satu barisan jaket kuning.',
  'Study Tour':'Perjalanan ini kuingat lewat tiga tempat berhenti. Di antara stupa Borobudur dan papan Malioboro yang menyala, ada satu bangku untuk duduk sebentar.',
  '01 · Gerbang Kota':'Dari peron, pandangan berpindah ke wajah seorang pejalan lalu naik ke sepotong langit di antara gedung.',
  '02 · Denyut & Luka':'Selepas kios yang penuh warna, jalan memperlihatkan sisi lain Glodok. Jendela gelap, kawat, dan dinding tua masih menyimpan jejak waktu.',
  '03 · Titik Tenang':'Melewati gerbang, mata mulai menangkap detail kecil pada altar. Di luar, cahaya terakhir tersangkut di ujung atap.'
};
const about = document.getElementById('about');
const works = projects.slice(1,-1);
let visible = works;
let activeIndex = 0;
let returnTo;
const icons = {
  'kenal-lebih':'<span class="kl">KL</span>',
  'kala':'<svg viewBox="0 0 160 100" width="134" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M80 84Q16 85 10 28Q74 25 80 84Q145 85 150 28Q85 25 80 84M80 84Q41 44 80 4Q119 44 80 84Z"/><path d="M27 91H133M46 98H114"/></g></svg>',
  'lab-promed':'<span class="code">&lt;/&gt;</span>'
};
function renderTiles() {
  carousel.innerHTML = visible.map((item, i) => `
    <button class="tile ${item.id}" data-index="${i}">
      <span class="art" aria-hidden="true">${icons[item.id] || `<img alt="" src="assets/${item.id === 'janji-esok' ? 'space' : item.cover}.webp">`}</span>
      <span class="kind">${item.video ? '<i class="play-icon"></i> '+(item.id==='kenal-lebih'?'0:48':'0:40') : item.series ? (item.id==='foto'?'18':'15')+' FOTO' : 'UI/UX'}</span>
      <span class="label"><small>${item.series ? 'Fotografi' : item.tag}</small>${item.title}</span>
      <span class="open" aria-hidden="true"><i class="arrow"></i></span>
    </button>`).join('');
  document.getElementById('total').textContent = '0'+visible.length+' KARYA';
  [...carousel.children].forEach((tile,i) => {
    tile.onfocus = () => setActiveIndex(i);
    tile.onpointerenter = e => { if(e.pointerType==='mouse' && !carousel.contains(document.activeElement)) setActiveIndex(i); };
    tile.onclick = () => openProjectModal(visible[i],tile);
  });
  setActiveIndex(0);
}
function setActiveIndex(i) {
  if (!visible[i]) return;
  activeIndex = i;
  [...carousel.children].forEach((tile,j)=>tile.classList.toggle('active',i===j));
  ps4Bg.style.background = visible[i].screenBg;
}
document.querySelectorAll('[data-filter]').forEach(btn=>btn.onclick=()=>{
  document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===btn));
  visible = works.filter(w=>btn.dataset.filter==='all'||(w.series?'photo':'web')===btn.dataset.filter);
  renderTiles();
  playSfx('move');
});
about.onclick = () => openProjectModal(projects[0],about);
const contact = document.querySelector('[data-modal]');
contact.onclick = () => openProjectModal(projects.at(-1),contact);

function openProjectModal(project, trigger) {
  if (trigger) returnTo = trigger;
  modal.classList.toggle('journal',project.id==='about');
  playSfx('select');

  let media = '';
  if (project.id==='about') {
    media = journal.map(([where,title,story,pic,alt,target,label],i)=>`
      <article class="entry">
        <small>0${i+1} &nbsp; / &nbsp; ${where}</small>
        <h3>${title}</h3><p>${story}</p>
        ${pic?`<img src="assets/${pic}.webp" alt="${alt}" loading="lazy">`:''}
        ${target==='janji-esok' ? `<div class="photos team" data-series="Janji Esok Hari">
          ${teamPhotos.map(([file, caption]) => `<button type="button"><img src="assets/${file}.webp" alt="${caption}" loading="lazy"></button>`).join('')}
        </div>` : ''}
        ${target?`<button class="related" data-target="${target}">${label}</button>`:''}
      </article>`).join('');
  } else if (project.video) {
    media = `<video controls playsinline preload="none" poster="assets/${project.cover}.webp" src="assets/${project.video}" aria-label="Tutorial ${project.title}"></video>
      <p>${project.id==='kenal-lebih'?'Simulasi admin · 48':'Tur website · 40'} detik · Panduan teks tanpa suara</p>`;
  } else if (project.series) {
    media = project.series.map(([name, ...photos]) => `
      <h3>${name}</h3><p>${notes[name]}</p>
      <div data-series="${name}" class="photos ${project.id === 'jeda-riuh' ? 'story' : ''}">${photos.map(([file, alt]) =>
        `<button type="button"><img loading="lazy" src="assets/${file}.webp" alt="${alt}"></button>`
      ).join('')}</div>`).join('');
  }

  let actionsHtml = '';
  if (project.links && project.links.length) {
    actionsHtml = project.links
      .map((l) => `<a class="modal-btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`)
      .join('');
  } else if (project.link && project.link !== '#') {
    actionsHtml = `<a class="modal-btn" href="${project.link}" target="_blank" rel="noopener">Kunjungi Project</a>`;
  }

  modalContent.innerHTML = `
    <h2 id="project-heading">${project.title}</h2>
    <p>${project.description}</p>
    ${media}
    <div class="modal-tags">
      ${project.tags.map((t) => `<span>${t}</span>`).join('')}
    </div>
    <div>${actionsHtml}</div>
  `;
  if (returnTo===about && project.id!=='about') {
    const back=document.createElement('button');
    back.className='related';
    back.textContent='← Kembali ke jurnal';
    back.onclick=()=>about.onclick();
    modalContent.prepend(back);
  }
  modalContent.querySelectorAll('[data-target]').forEach(btn=>btn.onclick=()=>openProjectModal(works.find(w=>w.id===btn.dataset.target)));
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
  returnTo?.focus({preventScroll:true});
}

closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

// Keyboard Arrow Keys + Enter + Esc
window.addEventListener('keydown', (e) => {
  if (!introClosed) {
    e.preventDefault();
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
  const cols=getComputedStyle(carousel).gridTemplateColumns.split(' ').length;
  const change={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[e.key];
  if(change){
    e.preventDefault();
    const tile=carousel.children[activeIndex+change];
    if(tile){tile.focus();playSfx('move');}
  }
  if(e.key==='Enter' && !e.target.closest('button')){
    e.preventDefault();
    carousel.children[activeIndex].click();
  }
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
    const series = photo.closest('.photos').dataset.series;
    viewer.querySelector('output').textContent = `${series} · ${index + 1} / ${photos.length}`;
  }
  viewer.querySelector('.prev').onclick = () => update(-1);
  viewer.querySelector('.next').onclick = () => update(1);
  viewer.querySelector('.exit').onclick = () => viewer.close();
  update(0);
  viewer.showModal();
}
renderTiles();
let viewed = false;
try { viewed = !!sessionStorage.getItem('intro'); } catch { /* Storage disabled */ }
if (matchMedia('(prefers-reduced-motion: reduce)').matches || viewed) finishIntro();
else startMarvelIntro();