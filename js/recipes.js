// Data semua resep. Tambah resep baru cukup di file ini.
// Resep tanpa "detail" otomatis tampil sebagai "segera hadir".
const RESEP = [
  {
    "id": "canape",
    "nama": "Canape",
    "kategori": "pembuka",
    "gambar": "assets/images/pembuka/canape.webp",
    "foto": "assets/images/pembuka/canape-detail.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": null,
            "items": [
              "Roti Tawar: 6 lembar, potong kotak kecil",
              "Keju Cheddar: 100 gram, parut",
              "Selai Stroberi: 2 sendok makan",
              "Tomat Cherry: 10 buah, potong dua",
              "Bayam: 5 lembar, cuci bersih",
              "Garam dan Merica: secukupnya"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Persiapan Roti",
            "items": [
              "Panggang roti tawar di oven hingga kering dan renyah. Angkat dan dinginkan."
            ]
          },
          {
            "sub": "2. Membuat Isi",
            "items": [
              "Campurkan keju cheddar dengan selai stroberi. Aduk rata.",
              "Tata tomat cherry di atas roti panggang.",
              "Oleskan campuran keju dan selai di atas tomat cherry.",
              "Hias dengan bayam dan tambahkan garam serta merica secukupnya."
            ]
          },
          {
            "sub": "3. Sajikan",
            "items": [
              "Sajikan canape selagi segar dan nikmati."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "dimsum",
    "nama": "Dimsum",
    "kategori": "pembuka",
    "gambar": "assets/images/pembuka/dimsum.webp"
  },
  {
    "id": "bruschetta",
    "nama": "Bruschetta",
    "kategori": "pembuka",
    "gambar": "assets/images/pembuka/bruschetta.webp"
  },
  {
    "id": "salad-buah",
    "nama": "Salad Buah",
    "kategori": "pembuka",
    "gambar": "assets/images/pembuka/salad-buah.webp"
  },
  {
    "id": "rendang",
    "nama": "Rendang Daging Sapi",
    "kategori": "utama",
    "gambar": "assets/images/utama/rendang.webp",
    "foto": "assets/images/utama/rendang-detail.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan Utama",
            "items": [
              "Daging Sapi: 1 kg (bagian yang cocok untuk direbus, seperti bagian sandung lamur atau bagian daging sengkel)",
              "Catatan: Pilih daging dengan sedikit lemak untuk hasil yang lebih empuk dan rasa yang lebih kaya."
            ]
          },
          {
            "sub": "Bumbu Halus",
            "items": [
              "Bawang Merah: 8 butir (sekitar 100 gram)",
              "Bawang Putih: 4 siung (sekitar 20 gram)",
              "Cabai Merah Besar: 6 buah (sesuaikan dengan selera pedas)",
              "Catatan: Jika suka lebih pedas, tambahkan cabai rawit sesuai selera.",
              "Jahe: 2 cm",
              "Lengkuas: 2 cm",
              "Kunyit: 2 cm (atau 1 sendok teh kunyit bubuk)",
              "Serai: 2 batang (memarkan bagian putihnya)"
            ]
          },
          {
            "sub": "Bahan Tambahan",
            "items": [
              "Daun Salam: 2 lembar",
              "Daun Jeruk: 4 lembar",
              "Santan Kental: 400 ml (1 kaleng atau dari 1 buah kelapa)",
              "Garam: 1-2 sendok teh (sesuaikan dengan selera)",
              "Gula Merah: 1-2 sendok makan (serut halus)",
              "Minyak Goreng: 2-3 sendok makan (untuk menumis)"
            ]
          },
          {
            "sub": "Alat yang Diperlukan",
            "items": [
              "Mangkuk untuk mencampur bumbu",
              "Blender atau cobek (untuk menghaluskan bumbu)",
              "Pisau tajam",
              "Talenan",
              "Panci besar atau wajan dengan tutup",
              "Sendok kayu",
              "Mangkuk untuk menyajikan"
            ]
          },
          {
            "sub": "Waktu Persiapan",
            "items": [
              "Persiapan: 20 menit",
              "Memasak: 2-3 jam",
              "Total: 2 jam 20 menit - 3 jam 20 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Persiapan Bahan",
            "items": [
              "Mencuci Daging: Cuci daging sapi di bawah air mengalir hingga bersih. Tiriskan dan potong daging menjadi dadu besar (sekitar 3-4 cm).",
              "Menyiapkan Bumbu Halus: Kupas dan cuci bawang merah, bawang putih, jahe, lengkuas, dan kunyit. Buang biji cabai merah besar dan potong-potong menjadi bagian lebih kecil untuk memudahkan saat dihaluskan."
            ]
          },
          {
            "sub": "2. Menghaluskan Bumbu",
            "items": [
              "Masukkan bawang merah, bawang putih, cabai merah, jahe, lengkuas, dan kunyit ke dalam blender. Tambahkan sedikit air jika perlu untuk memudahkan proses penghalusan.",
              "Haluskan hingga menjadi pasta yang halus. Jika menggunakan cobek, tumbuk hingga halus."
            ]
          },
          {
            "sub": "3. Menumis Bumbu",
            "items": [
              "Panaskan 2-3 sendok makan minyak goreng dalam panci besar atau wajan di atas api sedang.",
              "Setelah minyak panas, masukkan bumbu halus yang sudah dihaluskan. Tumis bumbu selama 5-7 menit hingga harum dan bumbu berubah warna menjadi agak gelap."
            ]
          },
          {
            "sub": "4. Memasak Daging",
            "items": [
              "Masukkan potongan daging sapi ke dalam panci, aduk rata hingga daging terbalut bumbu.",
              "Tuang santan kental dan tambahkan daun salam, daun jeruk, dan serai. Aduk rata dan masak dengan api kecil hingga mendidih.",
              "Setelah mendidih, kecilkan api dan masak daging selama 2-3 jam sambil sesekali diaduk. Pastikan daging empuk dan bumbu meresap.",
              "Jika kuah terlalu banyak, Anda bisa mengangkat tutup panci untuk mengurangi kuah sambil terus memasak hingga daging menjadi empuk dan bumbu mengental."
            ]
          },
          {
            "sub": "5. Penyelesaian",
            "items": [
              "Setelah daging empuk dan kuah mengental, bumbui dengan garam dan gula merah sesuai selera.",
              "Masak selama 5-10 menit lagi untuk mencampur rasa.",
              "Angkat dan sajikan rendang daging sapi dalam mangkuk. Cocok disajikan dengan nasi hangat dan lalapan."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "nasi-goreng",
    "nama": "Nasi Goreng",
    "kategori": "utama",
    "gambar": "assets/images/utama/nasi-goreng.webp"
  },
  {
    "id": "ayam-bakar",
    "nama": "Ayam Bakar",
    "kategori": "utama",
    "gambar": "assets/images/utama/ayam-bakar.webp"
  },
  {
    "id": "carbonara",
    "nama": "Spaghetti Carbonara",
    "kategori": "utama",
    "gambar": "assets/images/utama/carbonara.webp"
  },
  {
    "id": "soto-ayam",
    "nama": "Soto Ayam",
    "kategori": "utama",
    "gambar": "assets/images/utama/soto-ayam.webp"
  },
  {
    "id": "gado-gado",
    "nama": "Gado-Gado",
    "kategori": "utama",
    "gambar": "assets/images/utama/gado-gado.webp"
  },
  {
    "id": "beef-steak",
    "nama": "Beef Steak",
    "kategori": "utama",
    "gambar": "assets/images/utama/beef-steak.webp"
  },
  {
    "id": "chocolate-cake",
    "nama": "Chocolate Cake",
    "kategori": "dessert",
    "gambar": "assets/images/dessert/chocolate-cake.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan Utama",
            "items": [
              "Dark Chocolate: 200 gram",
              "Mentega: 100 gram",
              "Gula Pasir: 150 gram",
              "Telur: 3 butir",
              "Tepung Terigu: 100 gram",
              "Vanili: 1 sendok teh",
              "Garam: sejumput"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Lelehkan Coklat",
            "items": [
              "Lelehkan dark chocolate dan mentega dengan cara ditim atau menggunakan microwave."
            ]
          },
          {
            "sub": "2. Campur Bahan",
            "items": [
              "Dalam wadah, kocok telur dan gula pasir hingga mengembang.",
              "Tambahkan campuran coklat leleh, vanili, dan garam. Aduk rata."
            ]
          },
          {
            "sub": "3. Tambahkan Tepung",
            "items": [
              "Masukkan tepung terigu sedikit-sedikit sambil diaduk hingga rata."
            ]
          },
          {
            "sub": "4. Panggang",
            "items": [
              "Tuang adonan ke dalam loyang yang telah dioles mentega dan dialasi kertas roti. Panggang dalam oven pada suhu 180°C selama 25-30 menit."
            ]
          },
          {
            "sub": "5. Sajikan",
            "items": [
              "Setelah matang, dinginkan, potong sesuai selera, dan sajikan."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cheesecake",
    "nama": "Cheesecake",
    "kategori": "dessert",
    "gambar": "assets/images/dessert/cheesecake.webp"
  },
  {
    "id": "macaron",
    "nama": "Macaron",
    "kategori": "dessert",
    "gambar": "assets/images/dessert/macaron.webp"
  },
  {
    "id": "puding",
    "nama": "Puding",
    "kategori": "dessert",
    "gambar": "assets/images/dessert/puding.webp"
  },
  {
    "id": "choco-lava-cake",
    "nama": "Choco Lava Cake",
    "kategori": "dessert",
    "gambar": "assets/images/dessert/choco-lava-cake.webp"
  },
  {
    "id": "mojito",
    "nama": "Mojito",
    "kategori": "minuman",
    "gambar": "assets/images/minuman/mojito.webp",
    "foto": "assets/images/minuman/mojito-detail.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": null,
            "items": [
              "Daun Mint: 10 lembar",
              "Gula Pasir: 2 sendok makan",
              "Air Jeruk Nipis: 30 ml",
              "Air Soda: 150 ml",
              "Es Batu: secukupnya",
              "Rum Putih: 50 ml"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Persiapan",
            "items": [
              "Siapkan gelas, hancurkan daun mint dan gula pasir hingga tercampur."
            ]
          },
          {
            "sub": "2. Campurkan Bahan",
            "items": [
              "Tambahkan air jeruk nipis dan rum, aduk hingga gula larut."
            ]
          },
          {
            "sub": "3. Tambahkan Es",
            "items": [
              "Isi gelas dengan es batu, lalu tuang air soda ke atasnya."
            ]
          },
          {
            "sub": "4. Hias dan Sajikan",
            "items": [
              "Hias dengan daun mint dan irisan jeruk nipis, sajikan segera."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cappuccino",
    "nama": "Cappuccino",
    "kategori": "minuman",
    "gambar": "assets/images/minuman/cappuccino.webp"
  },
  {
    "id": "jus-alpukat",
    "nama": "Jus Alpukat",
    "kategori": "minuman",
    "gambar": "assets/images/minuman/jus-alpukat.webp"
  },
  {
    "id": "es-teh",
    "nama": "Es Teh Manis",
    "kategori": "minuman",
    "gambar": "assets/images/minuman/es-teh.webp"
  },
  {
    "id": "keripik-singkong",
    "nama": "Keripik Singkong",
    "kategori": "camilan",
    "gambar": "assets/images/camilan/keripik-singkong.webp",
    "foto": "assets/images/camilan/keripik-singkong-detail.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan Utama",
            "items": [
              "Singkong: 500 gram",
              "Minyak Goreng: secukupnya",
              "Garam: secukupnya",
              "Air: secukupnya",
              "Rempah-rempah (opsional): sesuai selera"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Siapkan Singkong",
            "items": [
              "Kupas dan cuci singkong, lalu potong tipis-tipis."
            ]
          },
          {
            "sub": "2. Rendam",
            "items": [
              "Rendam potongan singkong dalam air dan tambahkan sedikit garam selama 30 menit."
            ]
          },
          {
            "sub": "3. Goreng",
            "items": [
              "Panaskan minyak goreng, lalu goreng singkong hingga berwarna keemasan dan renyah."
            ]
          },
          {
            "sub": "4. Tiriskan dan Sajikan",
            "items": [
              "Tiriskan keripik di atas tisu dapur, taburi garam atau rempah sesuai selera, sajikan hangat."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "martabak-mini",
    "nama": "Martabak Mini",
    "kategori": "camilan",
    "gambar": "assets/images/camilan/martabak-mini.webp"
  },
  {
    "id": "pastel",
    "nama": "Pastel",
    "kategori": "camilan",
    "gambar": "assets/images/camilan/pastel.webp"
  },
  {
    "id": "bolu-kukus",
    "nama": "Bolu Kukus",
    "kategori": "camilan",
    "gambar": "assets/images/camilan/bolu-kukus.webp"
  },
  {
    "id": "granola-bar",
    "nama": "Granola Bar",
    "kategori": "camilan",
    "gambar": "assets/images/camilan/granola-bar.webp"
  },
  {
    "id": "tofu-stir-fry",
    "nama": "Tofu Stir-Fry",
    "kategori": "vegan",
    "gambar": "assets/images/vegan/tofu-stir-fry.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": null,
            "items": [
              "Tofu: 200 gram",
              "Sayuran Campur (brokoli, paprika, wortel): 200 gram",
              "Kecap Manis: 2 sendok makan",
              "Minyak Sayur: 2 sendok makan",
              "Bawang Putih: 2 siung, cincang halus",
              "Jahe: 1 cm, cincang halus",
              "Garam dan Merica: secukupnya"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Persiapan Tofu",
            "items": [
              "Potong tofu menjadi dadu, lalu goreng hingga kecokelatan. Angkat dan tiriskan."
            ]
          },
          {
            "sub": "2. Tumis Sayuran",
            "items": [
              "Panaskan minyak sayur, tumis bawang putih dan jahe hingga harum.",
              "Tambahkan sayuran campur, tumis selama 3-5 menit hingga setengah matang."
            ]
          },
          {
            "sub": "3. Campurkan Tofu",
            "items": [
              "Masukkan tofu yang sudah digoreng, tambahkan kecap manis, garam, dan merica. Aduk rata dan masak hingga semua bahan tercampur."
            ]
          },
          {
            "sub": "4. Sajikan",
            "items": [
              "Angkat dan sajikan dalam piring. Nikmati selagi hangat."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vegan-burger",
    "nama": "Vegan Burger",
    "kategori": "vegan",
    "gambar": "assets/images/vegan/vegan-burger.webp"
  },
  {
    "id": "salad-quinoa",
    "nama": "Salad Quinoa",
    "kategori": "vegan",
    "gambar": "assets/images/vegan/salad-quinoa.webp"
  },
  {
    "id": "sup-kacang-merah",
    "nama": "Sup Kacang Merah",
    "kategori": "vegan",
    "gambar": "assets/images/vegan/sup-kacang-merah.webp"
  }
];
