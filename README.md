# Recette - Website Resep Masakan

Website resep masakan dengan kategori Pembuka, Hidangan Utama, Dessert, Minuman, Camilan, dan Vegan.

## Fitur
- Pencarian resep dengan saran otomatis
- Halaman per kategori dan per resep (tombol Back browser berfungsi)
- Tampilan responsif untuk desktop dan HP

## Struktur Proyek
```
.
├── index.html
├── css/style.css
├── js/
│   ├── app.js         # navigasi dan pencarian
│   └── recipes.js     # data semua resep
└── assets/
    ├── logo/
    └── images/        # per kategori + promo
```

## Menjalankan
Buka `index.html` di browser. Tidak perlu instalasi.

## Menambah Resep
1. Simpan foto di `assets/images/<kategori>/nama-resep.webp`.
2. Tambahkan satu entri di `js/recipes.js`. Field `detail` berisi bahan dan langkah; kalau belum ada, halaman menampilkan "segera hadir".

## Teknologi
HTML, CSS, JavaScript (tanpa library).
