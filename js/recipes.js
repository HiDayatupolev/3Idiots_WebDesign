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
    "gambar": "assets/images/pembuka/dimsum.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan Isi",
            "items": [
              "Daging ayam giling: 300 gram",
              "Udang kupas, cincang: 150 gram",
              "Tepung tapioka: 3 sendok makan",
              "Bawang putih, haluskan: 3 siung",
              "Daun bawang, iris halus: 2 batang",
              "Putih telur: 1 butir",
              "Minyak wijen: 1 sendok makan",
              "Saus tiram: 1 sendok makan",
              "Garam: 1 sendok teh",
              "Gula pasir: 1 sendok teh",
              "Merica: 1/2 sendok teh"
            ]
          },
          {
            "sub": "Pelengkap",
            "items": [
              "Kulit pangsit: 20 lembar",
              "Wortel, parut halus: 1/2 buah",
              "Saus sambal: secukupnya"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 20 buah",
              "Waktu: 60 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Membuat Isi",
            "items": [
              "Campur ayam, udang, bawang putih, putih telur, dan semua bumbu. Aduk hingga lengket.",
              "Masukkan tapioka dan daun bawang, aduk rata, lalu dinginkan di kulkas 30 menit."
            ]
          },
          {
            "sub": "2. Membentuk Dimsum",
            "items": [
              "Letakkan 1 sendok makan isian di tengah kulit pangsit.",
              "Kumpulkan tepi kulit ke atas, biarkan bagian atasnya terbuka, lalu beri parutan wortel."
            ]
          },
          {
            "sub": "3. Mengukus",
            "items": [
              "Panaskan kukusan dan olesi alasnya dengan sedikit minyak.",
              "Kukus selama 20 menit hingga matang. Sajikan hangat dengan saus sambal."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "bruschetta",
    "nama": "Bruschetta",
    "kategori": "pembuka",
    "gambar": "assets/images/pembuka/bruschetta.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan",
            "items": [
              "Roti baguette: 8 iris tebal",
              "Tomat merah, potong dadu kecil: 3 buah",
              "Keju lembut (ricotta atau feta): 100 gram",
              "Bawang putih: 1 siung, belah dua",
              "Daun basil, iris: 8 lembar",
              "Minyak zaitun: 3 sendok makan",
              "Saus balsamik: 1 sendok makan",
              "Garam dan merica: secukupnya"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 8 potong",
              "Waktu: 20 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Siapkan Topping",
            "items": [
              "Campur tomat, basil, 2 sendok makan minyak zaitun, garam, dan merica. Diamkan 10 menit."
            ]
          },
          {
            "sub": "2. Panggang Roti",
            "items": [
              "Olesi roti dengan sisa minyak zaitun, lalu panggang hingga renyah kecokelatan.",
              "Gosok permukaan roti yang masih hangat dengan bawang putih."
            ]
          },
          {
            "sub": "3. Sajikan",
            "items": [
              "Oleskan keju, beri campuran tomat tanpa airnya, lalu siram saus balsamik. Sajikan segera."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "salad-buah",
    "nama": "Salad Buah",
    "kategori": "pembuka",
    "gambar": "assets/images/pembuka/salad-buah.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Buah",
            "items": [
              "Apel: 1 buah",
              "Melon: 200 gram",
              "Stroberi: 8 buah",
              "Kiwi: 2 buah",
              "Jeruk: 2 buah",
              "Pisang: 1 buah",
              "Biji delima (opsional): 3 sendok makan"
            ]
          },
          {
            "sub": "Saus",
            "items": [
              "Yogurt tawar: 150 ml",
              "Mayones: 3 sendok makan",
              "Susu kental manis: 3 sendok makan",
              "Air jeruk lemon: 1 sendok teh"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 4 porsi",
              "Waktu: 20 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Potong Buah",
            "items": [
              "Cuci semua buah, lalu potong dadu atau iris sesuai selera."
            ]
          },
          {
            "sub": "2. Buat Saus",
            "items": [
              "Aduk yogurt, mayones, susu kental manis, dan air lemon hingga licin."
            ]
          },
          {
            "sub": "3. Sajikan",
            "items": [
              "Tata buah dalam mangkuk, siram dengan saus, dan hias dengan biji delima serta daun mint.",
              "Dinginkan 30 menit di kulkas jika ingin lebih segar."
            ]
          }
        ]
      }
    ]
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
    "gambar": "assets/images/utama/nasi-goreng.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan Utama",
            "items": [
              "Nasi putih dingin: 2 piring",
              "Daging sapi atau ayam, potong kecil: 100 gram",
              "Telur: 2 butir",
              "Kecap manis: 2 sendok makan",
              "Minyak goreng: 3 sendok makan",
              "Garam dan merica: secukupnya"
            ]
          },
          {
            "sub": "Bumbu Halus",
            "items": [
              "Bawang merah: 5 butir",
              "Bawang putih: 2 siung",
              "Cabai merah: 3 buah",
              "Terasi bakar (opsional): 1/2 sendok teh"
            ]
          },
          {
            "sub": "Pelengkap",
            "items": [
              "Selada, tomat, mentimun, dan bawang goreng"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 2 porsi",
              "Waktu: 20 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Masak Telur",
            "items": [
              "Goreng telur mata sapi, sisihkan."
            ]
          },
          {
            "sub": "2. Tumis Bumbu",
            "items": [
              "Panaskan minyak, tumis bumbu halus hingga harum.",
              "Masukkan daging, masak hingga benar-benar matang."
            ]
          },
          {
            "sub": "3. Masak Nasi",
            "items": [
              "Masukkan nasi, kecap manis, garam, dan merica.",
              "Aduk dengan api besar 3-5 menit hingga bumbu rata."
            ]
          },
          {
            "sub": "4. Sajikan",
            "items": [
              "Sajikan dengan telur di atasnya beserta selada, tomat, mentimun, dan bawang goreng."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ayam-bakar",
    "nama": "Ayam Bakar",
    "kategori": "utama",
    "gambar": "assets/images/utama/ayam-bakar.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan Utama",
            "items": [
              "Ayam, potong 4: 1 ekor (sekitar 1 kg)",
              "Air kelapa atau air: 500 ml",
              "Serai, memarkan: 2 batang",
              "Daun salam: 3 lembar",
              "Kecap manis: 4 sendok makan",
              "Gula merah: 2 sendok makan",
              "Air asam jawa: 1 sendok makan",
              "Minyak goreng: 2 sendok makan"
            ]
          },
          {
            "sub": "Bumbu Halus",
            "items": [
              "Bawang merah: 8 butir",
              "Bawang putih: 4 siung",
              "Kemiri sangrai: 4 butir",
              "Ketumbar: 1 sendok makan",
              "Kunyit: 2 cm",
              "Jahe: 2 cm",
              "Garam: 2 sendok teh"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 4 porsi",
              "Waktu: 75 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Ungkep Ayam",
            "items": [
              "Tumis bumbu halus, serai, dan daun salam hingga harum.",
              "Masukkan ayam, air kelapa, gula merah, air asam, dan 2 sendok makan kecap.",
              "Masak dengan api kecil 40 menit hingga ayam matang dan kuah menyusut."
            ]
          },
          {
            "sub": "2. Bakar",
            "items": [
              "Campur sisa bumbu ungkep dengan sisa kecap manis sebagai olesan.",
              "Bakar ayam 10-15 menit sambil dibalik dan diolesi hingga kecokelatan."
            ]
          },
          {
            "sub": "3. Sajikan",
            "items": [
              "Sajikan dengan sambal, lalapan, dan jeruk limau."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "carbonara",
    "nama": "Spaghetti Carbonara",
    "kategori": "utama",
    "gambar": "assets/images/utama/carbonara.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan",
            "items": [
              "Spaghetti: 200 gram",
              "Daging asap sapi, potong kecil: 100 gram",
              "Kuning telur: 3 butir",
              "Telur utuh: 1 butir",
              "Keju parmesan parut: 60 gram",
              "Bawang putih, cincang: 2 siung",
              "Minyak zaitun: 1 sendok makan",
              "Merica hitam tumbuk: 1 sendok teh",
              "Garam: secukupnya"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 2 porsi",
              "Waktu: 25 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Rebus Pasta",
            "items": [
              "Rebus spaghetti dalam air bergaram hingga al dente. Sisihkan 100 ml air rebusannya."
            ]
          },
          {
            "sub": "2. Siapkan Saus",
            "items": [
              "Kocok kuning telur, telur utuh, parmesan, dan merica hingga rata."
            ]
          },
          {
            "sub": "3. Tumis",
            "items": [
              "Tumis daging asap dan bawang putih dengan minyak zaitun hingga harum."
            ]
          },
          {
            "sub": "4. Campurkan",
            "items": [
              "Masukkan spaghetti, aduk, lalu matikan api dan tunggu 1 menit.",
              "Tuang saus telur sambil diaduk cepat, tambahkan air rebusan sedikit-sedikit hingga creamy. Jangan nyalakan api lagi agar telur tidak menggumpal."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "soto-ayam",
    "nama": "Soto Ayam",
    "kategori": "utama",
    "gambar": "assets/images/utama/soto-ayam.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Kuah dan Ayam",
            "items": [
              "Ayam: 500 gram",
              "Air: 2 liter",
              "Serai, memarkan: 2 batang",
              "Daun jeruk: 4 lembar",
              "Daun salam: 2 lembar",
              "Lengkuas, memarkan: 3 cm",
              "Garam, gula, dan merica: secukupnya"
            ]
          },
          {
            "sub": "Bumbu Halus",
            "items": [
              "Bawang merah: 8 butir",
              "Bawang putih: 5 siung",
              "Kunyit: 4 cm",
              "Jahe: 2 cm",
              "Kemiri sangrai: 4 butir"
            ]
          },
          {
            "sub": "Pelengkap",
            "items": [
              "Bihun seduh, kol iris, tauge",
              "Telur rebus: 4 butir",
              "Tomat, daun bawang, seledri, bawang goreng",
              "Jeruk nipis dan sambal"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 4 porsi",
              "Waktu: 60 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Rebus Ayam",
            "items": [
              "Rebus ayam hingga mendidih, lalu buang busa di permukaannya."
            ]
          },
          {
            "sub": "2. Bumbui Kuah",
            "items": [
              "Tumis bumbu halus bersama serai, daun jeruk, daun salam, dan lengkuas hingga matang.",
              "Masukkan tumisan ke panci, masak 40 menit dengan api kecil. Beri garam, gula, dan merica."
            ]
          },
          {
            "sub": "3. Suwir Ayam",
            "items": [
              "Angkat ayam, goreng sebentar, lalu suwir-suwir."
            ]
          },
          {
            "sub": "4. Sajikan",
            "items": [
              "Susun bihun, kol, tauge, ayam, dan telur di mangkuk, lalu siram kuah panas.",
              "Taburi daun bawang, seledri, dan bawang goreng. Beri perasan jeruk nipis."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "gado-gado",
    "nama": "Gado-Gado",
    "kategori": "utama",
    "gambar": "assets/images/utama/gado-gado.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Isian",
            "items": [
              "Kol, bayam, tauge, dan kacang panjang: masing-masing 100 gram",
              "Kentang rebus: 2 buah",
              "Tahu dan tempe goreng: masing-masing 200 gram",
              "Telur rebus: 4 butir",
              "Mentimun: 1 buah",
              "Lontong: secukupnya"
            ]
          },
          {
            "sub": "Saus Kacang",
            "items": [
              "Kacang tanah goreng: 250 gram",
              "Bawang putih goreng: 3 siung",
              "Cabai rawit dan cabai merah: sesuai selera",
              "Kencur: 2 cm",
              "Gula merah: 50 gram",
              "Air asam jawa: 2 sendok makan",
              "Garam: 1 sendok teh",
              "Air hangat: 300 ml"
            ]
          },
          {
            "sub": "Pelengkap",
            "items": [
              "Kerupuk dan bawang goreng"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 4 porsi",
              "Waktu: 45 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Rebus Sayuran",
            "items": [
              "Rebus sayuran satu per satu sebentar saja, lalu tiriskan."
            ]
          },
          {
            "sub": "2. Buat Saus",
            "items": [
              "Haluskan kacang bersama bawang putih, cabai, kencur, gula merah, dan garam.",
              "Tambahkan air asam dan air hangat, masak dengan api kecil hingga mengental."
            ]
          },
          {
            "sub": "3. Sajikan",
            "items": [
              "Tata lontong, sayuran, kentang, tahu, tempe, mentimun, dan telur di piring.",
              "Siram saus kacang, lalu beri kerupuk dan bawang goreng."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "beef-steak",
    "nama": "Beef Steak",
    "kategori": "utama",
    "gambar": "assets/images/utama/beef-steak.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Steak",
            "items": [
              "Daging sapi has dalam atau sirloin (tebal 2 cm): 2 potong @200 gram",
              "Minyak zaitun: 2 sendok makan",
              "Mentega: 20 gram",
              "Bawang putih, memarkan: 2 siung",
              "Garam dan merica hitam: secukupnya"
            ]
          },
          {
            "sub": "Saus Jamur",
            "items": [
              "Jamur kancing, iris: 100 gram",
              "Bawang bombay, cincang: 1/2 buah",
              "Krim masak: 100 ml",
              "Kaldu sapi: 100 ml"
            ]
          },
          {
            "sub": "Pelengkap",
            "items": [
              "Kentang goreng, brokoli rebus, dan wortel rebus"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 2 porsi",
              "Waktu: 40 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Siapkan Daging",
            "items": [
              "Diamkan daging di suhu ruang 20 menit, keringkan, lalu lumuri minyak, garam, dan merica."
            ]
          },
          {
            "sub": "2. Panggang",
            "items": [
              "Panaskan wajan datar hingga sangat panas, masak daging 3-4 menit per sisi untuk tingkat medium.",
              "Tambahkan mentega dan bawang putih, siramkan ke daging. Masak lebih lama jika ingin well done.",
              "Istirahatkan daging 5 menit."
            ]
          },
          {
            "sub": "3. Buat Saus",
            "items": [
              "Di wajan yang sama, tumis bawang bombay dan jamur.",
              "Tuang kaldu dan krim, masak hingga mengental, lalu beri garam dan merica."
            ]
          },
          {
            "sub": "4. Sajikan",
            "items": [
              "Sajikan steak dengan saus jamur, kentang goreng, dan sayuran."
            ]
          }
        ]
      }
    ]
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
    "gambar": "assets/images/dessert/cheesecake.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Alas",
            "items": [
              "Biskuit marie, hancurkan: 150 gram",
              "Mentega cair: 75 gram"
            ]
          },
          {
            "sub": "Isian (tanpa oven)",
            "items": [
              "Krim keju, suhu ruang: 400 gram",
              "Gula halus: 80 gram",
              "Dark chocolate, lelehkan: 100 gram",
              "Krim kocok cair dingin: 200 ml",
              "Gelatin bubuk: 10 gram",
              "Air panas: 50 ml"
            ]
          },
          {
            "sub": "Topping",
            "items": [
              "Krim kocok: secukupnya",
              "Kacang kenari: 50 gram"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 8 potong",
              "Waktu: 30 menit + 6 jam pendinginan"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Buat Alas",
            "items": [
              "Campur biskuit dan mentega, padatkan di dasar loyang bongkar pasang 20 cm. Simpan di kulkas."
            ]
          },
          {
            "sub": "2. Buat Isian",
            "items": [
              "Larutkan gelatin dalam air panas, biarkan hangat.",
              "Kocok krim keju dan gula halus hingga lembut, masukkan cokelat leleh dan gelatin.",
              "Kocok krim hingga kaku, lalu aduk lipat ke adonan."
            ]
          },
          {
            "sub": "3. Dinginkan",
            "items": [
              "Tuang ke atas alas, ratakan, dan dinginkan minimal 6 jam."
            ]
          },
          {
            "sub": "4. Hias",
            "items": [
              "Lepaskan dari loyang, semprotkan krim kocok, dan tata kacang kenari."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "macaron",
    "nama": "Macaron",
    "kategori": "dessert",
    "gambar": "assets/images/dessert/macaron.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Kulit",
            "items": [
              "Tepung almond: 100 gram",
              "Gula halus: 100 gram",
              "Putih telur, suhu ruang: 75 gram (dibagi dua, 35 dan 40 gram)",
              "Gula pasir: 90 gram",
              "Air: 25 ml",
              "Pewarna makanan: secukupnya"
            ]
          },
          {
            "sub": "Isian (ganache)",
            "items": [
              "Dark chocolate: 100 gram",
              "Krim cair: 60 ml"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: sekitar 20 buah",
              "Waktu: 2 jam"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Campur Bahan Kering",
            "items": [
              "Ayak tepung almond dan gula halus, lalu campur dengan 35 gram putih telur dan pewarna."
            ]
          },
          {
            "sub": "2. Buat Meringue",
            "items": [
              "Masak gula pasir dan air hingga 115°C.",
              "Kocok 40 gram putih telur, tuang sirup panas perlahan, kocok hingga kaku dan mengilap."
            ]
          },
          {
            "sub": "3. Aduk Adonan",
            "items": [
              "Aduk lipat meringue ke adonan almond hingga adonan mengalir seperti pita."
            ]
          },
          {
            "sub": "4. Cetak dan Panggang",
            "items": [
              "Semprotkan bulatan 4 cm, ketuk loyang, lalu diamkan 30-60 menit hingga permukaannya tidak lengket.",
              "Panggang di suhu 150°C selama 14-16 menit. Dinginkan."
            ]
          },
          {
            "sub": "5. Isi",
            "items": [
              "Panaskan krim, tuang ke cokelat, aduk hingga licin, dan dinginkan.",
              "Oleskan ke satu keping, lalu tangkupkan dengan keping lain."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "puding",
    "nama": "Puding",
    "kategori": "dessert",
    "gambar": "assets/images/dessert/puding.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan",
            "items": [
              "Agar-agar bubuk cokelat: 1 bungkus",
              "Jelly bubuk: 1 sendok teh",
              "Susu cair: 700 ml",
              "Gula pasir: 120 gram",
              "Cokelat bubuk: 3 sendok makan",
              "Dark chocolate: 75 gram",
              "Garam: sejumput",
              "Stroberi dan daun mint untuk hiasan"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 8 potong",
              "Waktu: 20 menit + 3 jam pendinginan"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Masak Puding",
            "items": [
              "Campur agar-agar, jelly, gula, cokelat bubuk, garam, dan susu dalam panci.",
              "Masak sambil terus diaduk hingga mendidih.",
              "Matikan api, masukkan dark chocolate, aduk hingga leleh."
            ]
          },
          {
            "sub": "2. Cetak",
            "items": [
              "Tunggu uap panas berkurang, tuang ke cetakan yang sudah dibasahi air.",
              "Dinginkan di kulkas minimal 3 jam."
            ]
          },
          {
            "sub": "3. Sajikan",
            "items": [
              "Keluarkan dari cetakan, hias dengan stroberi dan daun mint."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "choco-lava-cake",
    "nama": "Choco Lava Cake",
    "kategori": "dessert",
    "gambar": "assets/images/dessert/choco-lava-cake.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan",
            "items": [
              "Dark chocolate: 150 gram",
              "Mentega: 100 gram",
              "Telur: 2 butir",
              "Kuning telur: 2 butir",
              "Gula halus: 60 gram",
              "Tepung terigu: 30 gram",
              "Garam: sejumput",
              "Mentega dan cokelat bubuk untuk olesan cetakan",
              "Raspberry atau stroberi (opsional)"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 4 buah",
              "Waktu: 30 menit"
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
              "Panaskan oven 220°C. Olesi 4 cetakan ramekin dengan mentega dan taburi cokelat bubuk."
            ]
          },
          {
            "sub": "2. Buat Adonan",
            "items": [
              "Lelehkan cokelat dan mentega dengan cara ditim.",
              "Kocok telur, kuning telur, dan gula hingga pucat.",
              "Masukkan cokelat leleh, tepung, dan garam. Aduk lipat."
            ]
          },
          {
            "sub": "3. Panggang",
            "items": [
              "Tuang ke cetakan, panggang 10-12 menit hingga tepinya kokoh tetapi tengahnya masih goyang."
            ]
          },
          {
            "sub": "4. Sajikan",
            "items": [
              "Diamkan 1 menit, balik ke piring, dan sajikan segera dengan buah."
            ]
          }
        ]
      }
    ]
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
    "gambar": "assets/images/minuman/cappuccino.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan",
            "items": [
              "Kopi espresso: 30 ml (atau kopi tubruk pekat yang disaring)",
              "Susu cair full cream dingin: 150 ml",
              "Gula: sesuai selera",
              "Cokelat bubuk (opsional): sedikit"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 1 cangkir",
              "Waktu: 10 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Seduh Kopi",
            "items": [
              "Buat espresso atau kopi pekat, lalu tuang ke cangkir yang sudah dihangatkan."
            ]
          },
          {
            "sub": "2. Buat Busa Susu",
            "items": [
              "Panaskan susu hingga sekitar 65°C, jangan sampai mendidih.",
              "Kocok dengan milk frother atau french press hingga berbusa halus."
            ]
          },
          {
            "sub": "3. Sajikan",
            "items": [
              "Tuang susu perlahan ke kopi, akhiri dengan busanya di atas.",
              "Taburi cokelat bubuk jika suka."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "jus-alpukat",
    "nama": "Jus Alpukat",
    "kategori": "minuman",
    "gambar": "assets/images/minuman/jus-alpukat.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan",
            "items": [
              "Alpukat matang: 2 buah",
              "Susu cair dingin: 200 ml",
              "Gula cair: 3 sendok makan",
              "Es batu: secukupnya",
              "Susu kental manis cokelat: 3 sendok makan",
              "Krim kocok (opsional): secukupnya"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 2 gelas",
              "Waktu: 10 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Siapkan Alpukat",
            "items": [
              "Belah alpukat, buang bijinya, dan keruk dagingnya."
            ]
          },
          {
            "sub": "2. Blender",
            "items": [
              "Blender alpukat, susu, gula cair, dan es batu hingga lembut."
            ]
          },
          {
            "sub": "3. Sajikan",
            "items": [
              "Lukis dinding gelas dengan susu cokelat, tuang jus, lalu beri krim kocok dan sisa susu cokelat."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "es-teh",
    "nama": "Es Teh Manis",
    "kategori": "minuman",
    "gambar": "assets/images/minuman/es-teh.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan",
            "items": [
              "Teh celup: 2 kantong",
              "Air panas: 200 ml",
              "Gula pasir: 3 sendok makan",
              "Air matang dingin: 200 ml",
              "Es batu: secukupnya",
              "Irisan persik atau lemon dan daun mint (opsional)"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 2 gelas",
              "Waktu: 10 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Seduh Teh",
            "items": [
              "Seduh teh dengan air panas 3-5 menit, lalu angkat kantongnya."
            ]
          },
          {
            "sub": "2. Larutkan Gula",
            "items": [
              "Masukkan gula selagi teh masih panas, aduk hingga larut."
            ]
          },
          {
            "sub": "3. Sajikan",
            "items": [
              "Tambahkan air dingin, tuang ke gelas berisi es batu.",
              "Hias dengan irisan buah dan daun mint jika suka."
            ]
          }
        ]
      }
    ]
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
    "gambar": "assets/images/camilan/martabak-mini.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Adonan",
            "items": [
              "Tepung terigu: 250 gram",
              "Gula pasir: 3 sendok makan",
              "Telur: 1 butir",
              "Air: 350 ml",
              "Ragi instan: 1/2 sendok teh",
              "Garam: 1/2 sendok teh",
              "Baking soda: 1/2 sendok teh"
            ]
          },
          {
            "sub": "Olesan dan Topping",
            "items": [
              "Margarin: secukupnya",
              "Meses, keju parut, kacang, selai, sprinkle: sesuai selera",
              "Susu kental manis: secukupnya"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 12 buah",
              "Waktu: 60 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Buat Adonan",
            "items": [
              "Campur tepung, gula, ragi, dan garam. Tambahkan telur dan air, kocok hingga halus.",
              "Diamkan 45 menit hingga berbuih.",
              "Masukkan baking soda yang dilarutkan dengan 1 sendok makan air, aduk rata."
            ]
          },
          {
            "sub": "2. Masak",
            "items": [
              "Panaskan cetakan martabak mini dengan api kecil.",
              "Tuang 1 sendok sayur adonan, lebarkan ke tepi agar terbentuk pinggiran tipis.",
              "Setelah muncul banyak lubang, taburi sedikit gula, tutup, dan masak hingga matang."
            ]
          },
          {
            "sub": "3. Beri Topping",
            "items": [
              "Angkat, olesi margarin selagi panas, lalu beri topping dan susu kental manis."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "pastel",
    "nama": "Pastel",
    "kategori": "camilan",
    "gambar": "assets/images/camilan/pastel.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Kulit",
            "items": [
              "Tepung terigu: 300 gram",
              "Margarin, lelehkan: 75 gram",
              "Kuning telur: 1 butir",
              "Air hangat: 100 ml",
              "Garam: 1/2 sendok teh"
            ]
          },
          {
            "sub": "Isian",
            "items": [
              "Wortel, potong dadu kecil: 2 buah",
              "Kentang, potong dadu kecil: 2 buah",
              "Ayam rebus, suwir: 150 gram",
              "Telur rebus, potong: 2 butir",
              "Bawang merah: 5 butir, bawang putih: 3 siung (haluskan)",
              "Daun bawang dan seledri: 2 batang",
              "Garam, gula, dan merica: secukupnya",
              "Minyak goreng: secukupnya"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 15 buah",
              "Waktu: 90 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Buat Isian",
            "items": [
              "Tumis bumbu halus, masukkan wortel, kentang, dan sedikit air. Masak hingga empuk.",
              "Masukkan ayam, daun bawang, seledri, garam, gula, dan merica. Masak hingga kering, dinginkan."
            ]
          },
          {
            "sub": "2. Buat Kulit",
            "items": [
              "Campur tepung, margarin, kuning telur, dan garam. Tambahkan air sedikit demi sedikit, uleni hingga kalis.",
              "Diamkan 20 menit."
            ]
          },
          {
            "sub": "3. Bentuk",
            "items": [
              "Giling tipis, cetak bulat diameter 10 cm, beri isian dan potongan telur.",
              "Lipat dua, tekan tepinya, lalu pilin."
            ]
          },
          {
            "sub": "4. Goreng",
            "items": [
              "Goreng dengan api sedang hingga kuning keemasan."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "bolu-kukus",
    "nama": "Bolu Kukus",
    "kategori": "camilan",
    "gambar": "assets/images/camilan/bolu-kukus.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan",
            "items": [
              "Tepung terigu protein rendah: 250 gram",
              "Gula pasir: 200 gram",
              "Telur: 2 butir",
              "Air soda tawar atau susu: 200 ml",
              "Emulsifier (SP): 1 sendok teh",
              "Vanili: 1/2 sendok teh",
              "Pewarna makanan: secukupnya",
              "Meses (opsional)"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 12 buah",
              "Waktu: 45 menit"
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
              "Panaskan kukusan dengan air yang banyak hingga mendidih. Alasi cetakan dengan kertas roti."
            ]
          },
          {
            "sub": "2. Buat Adonan",
            "items": [
              "Kocok telur, gula, emulsifier, dan vanili hingga putih kental.",
              "Masukkan tepung dan air soda bergantian, kocok dengan kecepatan rendah.",
              "Bagi adonan dan beri warna."
            ]
          },
          {
            "sub": "3. Kukus",
            "items": [
              "Isi cetakan hingga penuh.",
              "Kukus dengan api besar selama 15-20 menit. Jangan buka tutupnya selama mengukus agar bolu mekar."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "granola-bar",
    "nama": "Granola Bar",
    "kategori": "camilan",
    "gambar": "assets/images/camilan/granola-bar.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan",
            "items": [
              "Oat utuh (rolled oat): 250 gram",
              "Kacang almond atau kacang tanah, cincang: 75 gram",
              "Madu: 100 ml",
              "Selai kacang: 100 gram",
              "Gula merah: 40 gram",
              "Minyak kelapa atau mentega: 40 gram",
              "Choco chips: 60 gram",
              "Garam: 1/4 sendok teh"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 10 batang",
              "Waktu: 40 menit + pendinginan"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Sangrai",
            "items": [
              "Panggang oat dan kacang di suhu 170°C selama 10 menit hingga harum."
            ]
          },
          {
            "sub": "2. Masak Sirup",
            "items": [
              "Panaskan madu, selai kacang, gula merah, minyak, dan garam hingga larut."
            ]
          },
          {
            "sub": "3. Campur",
            "items": [
              "Aduk oat dan kacang dengan sirup hingga rata. Tunggu hangat, lalu masukkan choco chips."
            ]
          },
          {
            "sub": "4. Cetak",
            "items": [
              "Padatkan kuat-kuat di loyang 20x20 cm beralas kertas roti.",
              "Dinginkan di kulkas 2 jam, lalu potong menjadi batang."
            ]
          }
        ]
      }
    ]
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
    "gambar": "assets/images/vegan/vegan-burger.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Patty",
            "items": [
              "Kacang merah matang (rebus tuntas atau kalengan): 240 gram",
              "Jamur, cincang dan tumis: 100 gram",
              "Bawang bombay, cincang: 1/2 buah",
              "Bawang putih: 2 siung",
              "Tepung roti tanpa susu dan telur: 60 gram",
              "Kecap asin: 1 sendok makan",
              "Ketumbar dan paprika bubuk: masing-masing 1 sendok teh",
              "Garam dan merica: secukupnya"
            ]
          },
          {
            "sub": "Penyajian",
            "items": [
              "Roti burger vegan: 4 buah",
              "Alpukat: 1 buah",
              "Selada dan tomat",
              "Saus tomat, mustard, atau mayones vegan"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 4 porsi",
              "Waktu: 45 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Buat Patty",
            "items": [
              "Haluskan kasar kacang merah dengan garpu.",
              "Campur dengan jamur, bawang, tepung roti, kecap asin, dan bumbu. Bentuk 4 patty.",
              "Dinginkan 15 menit agar tidak mudah hancur."
            ]
          },
          {
            "sub": "2. Masak",
            "items": [
              "Panggang di wajan berminyak 4-5 menit per sisi hingga kecokelatan."
            ]
          },
          {
            "sub": "3. Susun",
            "items": [
              "Hangatkan roti, lalu susun saus, selada, tomat, patty, dan irisan alpukat."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "salad-quinoa",
    "nama": "Salad Quinoa",
    "kategori": "vegan",
    "gambar": "assets/images/vegan/salad-quinoa.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan",
            "items": [
              "Quinoa: 180 gram",
              "Air: 360 ml",
              "Mentimun, potong dadu: 1 buah",
              "Paprika merah, potong dadu: 1 buah",
              "Tomat: 2 buah",
              "Jagung manis pipil, rebus: 100 gram",
              "Kacang merah matang: 100 gram",
              "Bawang bombay merah: 1/2 buah",
              "Peterseli atau seledri, cincang: secukupnya"
            ]
          },
          {
            "sub": "Saus",
            "items": [
              "Minyak zaitun: 3 sendok makan",
              "Air lemon: 2 sendok makan",
              "Garam dan merica: secukupnya"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 4 porsi",
              "Waktu: 30 menit"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Masak Quinoa",
            "items": [
              "Cuci quinoa hingga bersih agar tidak pahit.",
              "Rebus dengan air, tutup, masak api kecil 15 menit hingga air terserap. Dinginkan."
            ]
          },
          {
            "sub": "2. Campur",
            "items": [
              "Masukkan semua sayuran dan kacang ke mangkuk bersama quinoa."
            ]
          },
          {
            "sub": "3. Beri Saus",
            "items": [
              "Kocok minyak zaitun, air lemon, garam, dan merica, lalu tuang dan aduk rata."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sup-kacang-merah",
    "nama": "Sup Kacang Merah",
    "kategori": "vegan",
    "gambar": "assets/images/vegan/sup-kacang-merah.webp",
    "detail": [
      {
        "judul": "Bahan-bahan",
        "grup": [
          {
            "sub": "Bahan",
            "items": [
              "Kacang merah kering: 250 gram",
              "Wortel, potong dadu: 2 buah",
              "Kentang, potong dadu: 2 buah",
              "Tomat: 2 buah",
              "Bawang bombay: 1 buah",
              "Bawang putih, cincang: 3 siung",
              "Kaldu sayur atau air: 1,5 liter",
              "Daun bawang dan seledri: 2 batang",
              "Minyak sayur: 2 sendok makan",
              "Pala, garam, gula, dan merica: secukupnya"
            ]
          },
          {
            "sub": "Porsi dan Waktu",
            "items": [
              "Hasil: 4 porsi",
              "Waktu: 90 menit + perendaman"
            ]
          }
        ]
      },
      {
        "judul": "Langkah-langkah",
        "grup": [
          {
            "sub": "1. Rendam dan Rebus Kacang",
            "items": [
              "Rendam kacang merah 8 jam, lalu buang air rendamannya.",
              "Rebus dengan air baru, didihkan kuat minimal 10 menit, lalu lanjutkan hingga empuk. Kacang merah yang kurang matang tidak aman dimakan."
            ]
          },
          {
            "sub": "2. Tumis Bumbu",
            "items": [
              "Tumis bawang bombay dan bawang putih hingga harum."
            ]
          },
          {
            "sub": "3. Masak Sup",
            "items": [
              "Masukkan tumisan, kacang, wortel, dan kentang ke dalam kaldu. Masak hingga empuk.",
              "Tambahkan tomat, daun bawang, seledri, dan bumbu. Masak 5 menit lagi."
            ]
          }
        ]
      }
    ]
  }
];
