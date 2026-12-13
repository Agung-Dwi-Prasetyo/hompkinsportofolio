const player = document.getElementById('player');
const map = document.getElementById('map');
const zones = document.querySelectorAll('.interactable-zone');
const quickNavButtons = document.querySelectorAll('#quick-nav button');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modal-content');
const closeModalBtn = document.getElementById('close-modal');

// Posisi awal karakter dalam persen (%)
const playerPos = { x: 28, y: 52 };
const speed = 0.45;
let currentDir = 'front';
let activeZone = null;
let isModalOpen = false;
const keys = {};

// ==========================================
// DATA KONTEN PORTOFOLIO (TINGGAL EDIT DI SINI)
// ==========================================
const contentData = {
  about: `
    <h2>About Me</h2>
    <p>Halo! Gua <strong>[Nama Lo]</strong>, mahasiswa yang fokus di bidang UI/UX, pengembangan web interaktif, dan produksi media digital (AR/VR).</p>
    <p>Web portofolio ini gua bikin dengan konsep desa 2D biar eksplorasi karya kerasa lebih seru. Jalan ke tiap gedung untuk lihat project, atau mampir ke patung di tengah buat terhubung di media sosial.</p>
    <div class="modal-tags">
      <span>UI/UX Design</span>
      <span>HTML / CSS / JS</span>
      <span>WebAR</span>
      <span>Graphic Design</span>
    </div>
  `,

  project1: `
    <h2>Kenal Lebih — WebAR Portfolio</h2>
    <video class="modal-media" autoplay loop muted playsinline controls>
      <source src="assets/demo-kenal-lebih.mp4" type="video/mp4">
      Browser tidak mendukung pemutaran video.
    </video>
    <p>Platform profil dan portofolio digital berbasis WebAR yang menampilkan slider karya interaktif serta tautan media sosial langsung dari browser tanpa perlu install aplikasi.</p>
    <div class="modal-tags">
      <span>A-Frame</span>
      <span>MindAR</span>
      <span>Supabase</span>
      <span>WebAR</span>
    </div>
    <div class="modal-actions">
      <a class="modal-btn" href="https://link-kenal-lebih-lo.com" target="_blank" rel="noopener">Coba WebAR ↗</a>
      <a class="modal-btn secondary" href="https://link-marker-lo.com" target="_blank" rel="noopener">Lihat Marker</a>
    </div>
  `,

  project2: `
    <h2>Lab Promed</h2>
    <img class="modal-media" src="assets/preview-lab-promed.jpg" alt="Preview Project Lab Promed">
    <p>Deskripsi singkat tentang project Lab Promed, tujuan pembuatannya, dan peran spesifik yang lo pegang di project ini.</p>
    <div class="modal-tags">
      <span>Web Development</span>
      <span>UI/UX</span>
    </div>
    <div class="modal-actions">
      <a class="modal-btn" href="https://link-lab-promed-lo.com" target="_blank" rel="noopener">Kunjungi Website ↗</a>
    </div>
  `,

  project3: `
    <h2>Project 3 — [Judul Karya]</h2>
    <p>Tulis deskripsi singkat karya ketiga lo di sini (misalnya web prototype, desain grafis, film pendek, atau seri fotografi).</p>
    <div class="modal-tags">
      <span>Tag 1</span>
      <span>Tag 2</span>
    </div>
    <div class="modal-actions">
      <a class="modal-btn" href="https://link-project-3-lo.com" target="_blank" rel="noopener">Lihat Detail ↗</a>
    </div>
  `,

  activity: `
    <h2>Aktivitas & Pengalaman</h2>
    <ul class="modal-list">
      <li><strong>[Jabatan / Organisasi]</strong> — Deskripsi singkat kegiatan dan kontribusi lo.</li>
      <li><strong>[Kepanitiaan / Lab / Magang]</strong> — Fokus pengerjaan dan capaian utama.</li>
      <li><strong>[Kompetisi / Pengabdian]</strong> — Ringkasan pengalaman relevan lainnya.</li>
    </ul>
  `,

  contact: `
    <h2>Kontak & Kolaborasi</h2>
    <p>Tertarik ngobrol soal project web, UI/UX, AR, atau kolaborasi kreatif lainnya? Langsung hubungi lewat email di bawah:</p>
    <p><strong>emailkamu@gmail.com</strong></p>
    <div class="modal-actions">
      <a class="modal-btn" href="mailto:emailkamu@gmail.com">Kirim Email ↗</a>
    </div>
  `,

  github: `
    <h2>GitHub</h2>
    <p>Kumpulan kode project web, eksperimen WebAR, dan repositori lainnya.</p>
    <div class="modal-actions">
      <a class="modal-btn" href="https://github.com/username" target="_blank" rel="noopener">Buka GitHub ↗</a>
    </div>
  `,

  linkedin: `
    <h2>LinkedIn</h2>
    <p>Profil profesional, riwayat organisasi, dan pengalaman kerja.</p>
    <div class="modal-actions">
      <a class="modal-btn" href="https://linkedin.com/in/username" target="_blank" rel="noopener">Buka LinkedIn ↗</a>
    </div>
  `,

  instagram: `
    <h2>Instagram</h2>
    <p>Dokumentasi visual, desain, fotografi, dan keseharian.</p>
    <div class="modal-actions">
      <a class="modal-btn" href="https://instagram.com/username" target="_blank" rel="noopener">Buka Instagram ↗</a>
    </div>
  `,

  behance: `
    <h2>Portofolio Lainnya</h2>
    <p>Arsip karya desain grafis, fotografi, atau tautan sosial media lainnya.</p>
    <div class="modal-actions">
      <a class="modal-btn" href="https://behance.net/username" target="_blank" rel="noopener">Kunjungi Tautan ↗</a>
    </div>
  `
};

// ==========================================
// INPUT KEYBOARD & KLIK
// ==========================================
window.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();

  if (key === 'escape' && isModalOpen) {
    closeModal();
    return;
  }

  if (isModalOpen) return;

  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
    e.preventDefault();
  }

  keys[key] = true;

  if ((key === ' ' || key === 'e') && activeZone) {
    openModal(activeZone.dataset.target);
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.key.toLowerCase()] = false;
});

// Klik langsung gedung/patung
zones.forEach((zone) => {
  zone.addEventListener('click', () => {
    openModal(zone.dataset.target);
  });
});

// Klik tombol navigasi cepat
quickNavButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    openModal(btn.dataset.target);
  });
});

// Tutup modal
closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// ==========================================
// GAME LOOP & DETEKSI ZONA
// ==========================================
function update() {
  if (!isModalOpen) {
    let moving = false;

    if (keys['w'] || keys['arrowup']) {
      playerPos.y = Math.max(6, playerPos.y - speed);
      currentDir = 'back';
      moving = true;
    } else if (keys['s'] || keys['arrowdown']) {
      playerPos.y = Math.min(94, playerPos.y + speed);
      currentDir = 'front';
      moving = true;
    }

    if (keys['a'] || keys['arrowleft']) {
      playerPos.x = Math.max(3, playerPos.x - speed);
      currentDir = 'left';
      moving = true;
    } else if (keys['d'] || keys['arrowright']) {
      playerPos.x = Math.min(97, playerPos.x + speed);
      currentDir = 'right';
      moving = true;
    }

    player.className = moving ? `${currentDir} walking` : currentDir;

    if (moving) {
      player.style.left = `${playerPos.x}%`;
      player.style.top = `${playerPos.y}%`;
      checkProximity();
    }
  }

  requestAnimationFrame(update);
}

function checkProximity() {
  const mapRect = map.getBoundingClientRect();
  const playerRect = player.getBoundingClientRect();
  const playerCenterX = playerRect.left + playerRect.width / 2;
  const playerCenterY = playerRect.top + playerRect.height / 2;
  const triggerRadius = mapRect.width * 0.075; // Skala otomatis sesuai ukuran layar

  let nearestZone = null;
  let nearestDist = Infinity;

  zones.forEach((zone) => {
    const zoneRect = zone.getBoundingClientRect();
    const zoneCenterX = zoneRect.left + zoneRect.width / 2;
    const zoneCenterY = zoneRect.top + zoneRect.height / 2;

    const dist = Math.hypot(playerCenterX - zoneCenterX, playerCenterY - zoneCenterY);

    if (dist < triggerRadius && dist < nearestDist) {
      nearestDist = dist;
      nearestZone = zone;
    }
  });

  if (nearestZone !== activeZone) {
    if (activeZone) activeZone.classList.remove('active');
    activeZone = nearestZone;
    if (activeZone) activeZone.classList.add('active');
  }
}

function openModal(id) {
  modalContent.innerHTML = contentData[id] || '<p>Konten belum diisi.</p>';
  modal.classList.remove('hidden');
  isModalOpen = true;
  Object.keys(keys).forEach((k) => { keys[k] = false; });
  player.className = currentDir;
}

function closeModal() {
  modal.classList.add('hidden');
  modalContent.innerHTML = ''; // Otomatis stop video saat modal ditutup
  isModalOpen = false;
}

checkProximity();
update();