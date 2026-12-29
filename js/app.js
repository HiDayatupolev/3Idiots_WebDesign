// Logika tampilan: navigasi berbasis hash (tombol Back browser berfungsi) dan pencarian.
const KATEGORI = {
  pembuka: 'Pembuka',
  utama: 'Hidangan Utama',
  dessert: 'Dessert',
  minuman: 'Minuman',
  camilan: 'Camilan',
  vegan: 'Vegan'
};
const SPESIAL = ['canape', 'rendang', 'chocolate-cake', 'mojito', 'tofu-stir-fry'];
const TERBARU = ['beef-steak', 'soto-ayam', 'choco-lava-cake', 'granola-bar', 'gado-gado'];

const content = document.getElementById('content');
const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const suggestions = document.getElementById('suggestions');

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}

const cari = query => {
  const q = query.trim().toLowerCase();
  return q ? RESEP.filter(r => r.nama.toLowerCase().includes(q)) : [];
};

function kartu(resep) {
  return el('a', { class: 'card', href: `#/resep/${resep.id}` },
    el('img', { src: resep.gambar, alt: resep.nama, loading: 'lazy' }),
    el('span', {}, resep.nama));
}

const grid = daftar => el('div', { class: 'grid' }, ...daftar.map(kartu));
const pilih = ids => ids.map(id => RESEP.find(r => r.id === id));

function beranda() {
  return [
    el('img', { class: 'banner', src: 'assets/images/promo/cocido.webp', alt: 'Semangkuk sup daging dan kacang' }),
    el('h2', {}, 'Resep Spesial Hari Ini'), grid(pilih(SPESIAL)),
    el('h2', {}, 'Resep Terbaru Kami'), grid(pilih(TERBARU))
  ];
}

function halamanResep(resep) {
  const hasil = [
    el('a', { class: 'back', href: `#/kategori/${resep.kategori}` }, `← ${KATEGORI[resep.kategori]}`),
    el('h1', {}, resep.nama),
    el('img', { class: 'banner', src: resep.foto || resep.gambar, alt: resep.nama })
  ];
  if (!resep.detail) {
    hasil.push(el('p', { class: 'panel' }, 'Bahan dan langkah resep ini segera hadir.'));
    return hasil;
  }
  for (const bagian of resep.detail) {
    const panel = el('section', { class: 'panel' }, el('h2', {}, bagian.judul));
    for (const grup of bagian.grup) {
      if (grup.sub) panel.append(el('h3', {}, grup.sub));
      panel.append(el('ul', {}, ...grup.items.map(i => el('li', {}, i))));
    }
    hasil.push(panel);
  }
  return hasil;
}

function halaman(judul, daftar) {
  return [
    el('h1', {}, judul),
    daftar.length ? grid(daftar) : el('p', { class: 'panel' }, 'Tidak ada resep yang cocok. Coba kata kunci lain.')
  ];
}

function render() {
  const [, jenis = '', nilai = ''] = location.hash.split('/');
  let isi, aktif = '', judul = 'Resep Masakan';

  if (jenis === 'semua') {
    aktif = 'semua';
    judul = 'Semua Resep';
    isi = halaman(judul, RESEP);
  } else if (jenis === 'kategori' && Object.hasOwn(KATEGORI, nilai)) {
    aktif = nilai;
    judul = KATEGORI[nilai];
    isi = halaman(judul, RESEP.filter(r => r.kategori === nilai));
  } else if (jenis === 'resep' && RESEP.some(r => r.id === nilai)) {
    const resep = RESEP.find(r => r.id === nilai);
    aktif = resep.kategori;
    judul = resep.nama;
    isi = halamanResep(resep);
  } else if (jenis === 'cari') {
    let q = nilai;
    try { q = decodeURIComponent(nilai); } catch { /* biarkan apa adanya */ }
    aktif = null;
    judul = `Hasil pencarian "${q}"`;
    isi = halaman(judul, cari(q));
  } else {
    isi = beranda();
  }

  content.replaceChildren(...isi);
  document.title = `Recette - ${judul}`;
  document.querySelectorAll('[data-nav]').forEach(a => {
    if (a.dataset.nav === aktif) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  suggestions.hidden = true;
  window.scrollTo(0, 0);
}

input.addEventListener('input', () => {
  const hasil = cari(input.value).slice(0, 6);
  suggestions.replaceChildren(...hasil.map(r =>
    el('li', {}, el('a', { href: `#/resep/${r.id}` }, r.nama))));
  suggestions.hidden = hasil.length === 0;
});

suggestions.addEventListener('click', () => {
  suggestions.hidden = true;
  input.value = '';
});

document.addEventListener('click', e => {
  if (!form.contains(e.target)) suggestions.hidden = true;
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') suggestions.hidden = true;
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const q = input.value.trim();
  if (!q) return;
  location.hash = `#/cari/${encodeURIComponent(q)}`;
  suggestions.hidden = true;
});

window.addEventListener('hashchange', render);
render();
