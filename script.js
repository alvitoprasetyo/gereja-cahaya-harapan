const KOMSEL = [
  { nama: 'Light of Love, Menteng', wilayah: 'Jakarta Pusat', hari: 'Rabu', jam: '19.30', pemimpin: 'Bpk. Daniel & Ibu Rina', telepon: '0812-0001-2233' },
  { nama: 'Light of Grace, Kemayoran', wilayah: 'Jakarta Pusat', hari: 'Jumat', jam: '19.30', pemimpin: 'Bpk. Hendri & Ibu Grace', telepon: '0812-0001-8899' },
  { nama: 'Light of Hope, Puri Indah', wilayah: 'Jakarta Barat', hari: 'Kamis', jam: '19.30', pemimpin: 'Bpk. Hendra & Ibu Lisa', telepon: '0812-0002-3344' },
  { nama: 'Light of Joy, Tanjung Duren', wilayah: 'Jakarta Barat', hari: 'Jumat', jam: '19.00', pemimpin: 'Kak Kevin Pratama', telepon: '0812-0003-4455' },
  { nama: 'Light of Faith, Senayan', wilayah: 'Jakarta Selatan', hari: 'Kamis', jam: '19.30', pemimpin: 'Kak Sarah Wijaya', telepon: '0812-0004-5566' },
  { nama: 'Light of Peace, Pondok Indah', wilayah: 'Jakarta Selatan', hari: 'Rabu', jam: '19.30', pemimpin: 'Bpk. David & Ibu Nadia', telepon: '0812-0004-7788' },
  { nama: 'Light of Truth, BSD', wilayah: 'Tangerang/BSD', hari: 'Jumat', jam: '19.30', pemimpin: 'Bpk. Yohanes & Ibu Mey', telepon: '0812-0005-6677' },
  { nama: 'Light of Life, Gading Serpong', wilayah: 'Tangerang/BSD', hari: 'Kamis', jam: '19.30', pemimpin: 'Bpk. Samuel & Ibu Tina', telepon: '0812-0005-9900' },
  { nama: 'Light of Mercy, Summarecon', wilayah: 'Bekasi', hari: 'Kamis', jam: '19.30', pemimpin: 'Bpk. Antonius & Ibu Dewi', telepon: '0812-0006-7788' },
  { nama: 'Light of Glory, Harapan Indah', wilayah: 'Bekasi', hari: 'Jumat', jam: '19.30', pemimpin: 'Kak Jonathan & Kak Maria', telepon: '0812-0006-1122' },
];

const HARI_EN = { Rabu: 'Wednesday', Kamis: 'Thursday', Jumat: 'Friday' };

function pesanGabung(komsel, nama, telepon) {
  return `Halo ${komsel.pemimpin}, saya ${nama.trim()} (WhatsApp ${telepon.trim()}). Saya ingin bergabung dengan komsel ${komsel.nama}.`;
}

if (typeof module !== 'undefined') module.exports = { KOMSEL, HARI_EN, pesanGabung };

function hidupkan() {
  const ambil = (id) => document.getElementById(id);
  let bahasa = 'id';
  let wilayah = '';

  ambil('tutup-label').addEventListener('click', () => { ambil('label').hidden = true; });

  // Menu ponsel
  const tombolMenu = ambil('tombol-menu');
  const menu = ambil('menu');
  function aturMenu(buka) {
    menu.classList.toggle('terbuka', buka);
    tombolMenu.setAttribute('aria-expanded', buka);
  }
  tombolMenu.addEventListener('click', () => aturMenu(!menu.classList.contains('terbuka')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) aturMenu(false); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !menu.classList.contains('terbuka')) return;
    aturMenu(false);
    tombolMenu.focus();
  });

  // Muncul saat digulir (AOS). Tanpa JavaScript, kelas aos tidak dipasang sehingga semua isi tetap terlihat.
  const pengamat = new IntersectionObserver((masukan) => {
    for (const { isIntersecting, target } of masukan) {
      if (!isIntersecting) continue;
      target.classList.add('tampil');
      pengamat.unobserve(target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  function pasangAos(pemilih, arah = 'naik') {
    for (const el of document.querySelectorAll(pemilih)) {
      const urutan = [...el.parentElement.children].indexOf(el);
      el.style.setProperty('--tunda', `${(urutan % 5) * 90}ms`);
      el.classList.add('aos', arah);
      pengamat.observe(el);
    }
  }
  pasangAos('.pengantar > *, .komunitas > li, .saringan, .kaki-isi > div');
  pasangAos('.gembala-senior, .minggu, .utama, .sesi li', 'membesar');
  pasangAos('.pendamping > :first-child, .rutin > :first-child, .pelayanan > :first-child', 'dari-kiri');
  pasangAos('.pendamping > :last-child, .rutin > :last-child, .pelayanan > :last-child', 'dari-kanan');

  // Direktori komsel
  const daftar = ambil('daftar-komsel');
  function gambarKomsel() {
    const en = bahasa === 'en';
    daftar.innerHTML = KOMSEL.map((k, i) => (wilayah && k.wilayah !== wilayah ? '' : `
      <li class="kartu komsel">
        <p class="wilayah"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${k.wilayah}</p>
        <h3>${k.nama.replace(', ', ',<br>')}</h3>
        <ul class="rincian">
          <li><i class="fa-regular fa-clock" aria-hidden="true"></i>${en ? HARI_EN[k.hari] : k.hari}, ${k.jam} WIB</li>
          <li><i class="fa-regular fa-user" aria-hidden="true"></i>${k.pemimpin.replace('&', '&amp;')}</li>
          <li><i class="fa-brands fa-whatsapp" aria-hidden="true"></i>${k.telepon}</li>
        </ul>
        <button type="button" class="tombol tombol-navy" data-komsel="${i}" aria-label="${en ? 'Join' : 'Gabung'} ${k.nama}">${en ? 'Join this group' : 'Gabung komsel ini'}</button>
      </li>`)).join('');
    pasangAos('.komsel');
  }
  const saringan = document.querySelectorAll('[data-wilayah]');
  for (const tombol of saringan) {
    tombol.addEventListener('click', () => {
      wilayah = tombol.dataset.wilayah;
      for (const lain of saringan) lain.setAttribute('aria-pressed', lain === tombol);
      gambarKomsel();
    });
  }
  gambarKomsel();

  // Formulir gabung: nomor pemimpin hanya data contoh, jadi pesannya ditampilkan dan tidak dikirim.
  const dialog = ambil('dialog-gabung');
  const formulir = ambil('formulir-gabung');
  const selesai = ambil('gabung-selesai');
  let dipilih;
  daftar.addEventListener('click', (e) => {
    const tombol = e.target.closest('[data-komsel]');
    if (!tombol) return;
    dipilih = KOMSEL[tombol.dataset.komsel];
    ambil('gabung-nama-komsel').textContent = dipilih.nama;
    formulir.reset();
    formulir.hidden = false;
    selesai.hidden = true;
    dialog.showModal();
  });
  formulir.addEventListener('submit', (e) => {
    e.preventDefault();
    const { nama, telepon } = formulir.elements;
    ambil('gabung-pesan').textContent = pesanGabung(dipilih, nama.value, telepon.value);
    formulir.hidden = true;
    selesai.hidden = false;
    selesai.querySelector('button').focus();
  });
  for (const tombol of document.querySelectorAll('[data-konsep]')) {
    tombol.addEventListener('click', () => ambil('dialog-konsep').showModal());
  }
  for (const d of document.querySelectorAll('dialog')) {
    d.addEventListener('click', (e) => {
      if (e.target === d || e.target.closest('[data-tutup]')) d.close();
    });
  }

  // Bahasa: teks Indonesia ada di halaman, pasangan Inggrisnya di data-en.
  const teks = [...document.querySelectorAll('[data-en]')].map((el) => ({ el, id: el.innerHTML, en: el.dataset.en }));
  const label = [...document.querySelectorAll('[data-en-label]')]
    .map((el) => ({ el, id: el.getAttribute('aria-label'), en: el.dataset.enLabel }));
  const judul = { id: document.title, en: 'Gereja Cahaya Harapan | Welcome Home' };
  ambil('tombol-bahasa').addEventListener('click', () => {
    bahasa = bahasa === 'id' ? 'en' : 'id';
    document.documentElement.lang = bahasa;
    document.title = judul[bahasa];
    for (const t of teks) t.el.innerHTML = t[bahasa];
    for (const l of label) l.el.setAttribute('aria-label', l[bahasa]);
    gambarKomsel();
  });
}

if (typeof document !== 'undefined') hidupkan();
