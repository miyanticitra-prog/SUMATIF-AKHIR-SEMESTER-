import { Question } from '../types';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================
  // BAGIAN 1: PILIHAN GANDA (15 SOAL)
  // =========================================================
  {
    id: 1,
    type: 'pg',
    topic: 'Penjumlahan Susun (Nilai Tempat)',
    difficulty: 'Mudah',
    imageUrl: '/images/soal_01_balok_satuan.svg',
    imageCaption: 'Ilustrasi balok nilai tempat (ratusan, puluhan, dan satuan)',
    text: 'Perhatikan gambar balok nilai tempat di atas! Kelompok balok kiri bernilai 234 dan kelompok balok kanan bernilai 125. Jika kedua kelompok balok tersebut digabungkan dengan penjumlahan bersusun, jumlah seluruh balok adalah...',
    options: [
      { id: 'A', text: '349' },
      { id: 'B', text: '359' },
      { id: 'C', text: '369' },
      { id: 'D', text: '358' },
    ],
    correctAnswer: 'B',
    explanation:
      'Penjumlahan bersusun tanpa menyimpan:\nSatuan: 4 + 5 = 9\nPuluhan: 3 + 2 = 5\nRatusan: 2 + 1 = 3\nJadi, jumlah seluruh balok adalah 359.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Penjumlahan Susun Tanpa Menyimpan',
    difficulty: 'Mudah',
    text: 'Hasil dari penjumlahan bersusun tanpa menyimpan 42 + 35 adalah...',
    options: [
      { id: 'A', text: '67' },
      { id: 'B', text: '76' },
      { id: 'C', text: '77' },
      { id: 'D', text: '87' },
    ],
    correctAnswer: 'C',
    explanation:
      'Susun angka sesuai nilai tempatnya:\nSatuan: 2 + 5 = 7\nPuluhan: 4 + 3 = 7\nJadi, 42 + 35 = 77.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Penjumlahan Susun Teknik Menyimpan',
    difficulty: 'Mudah',
    imageUrl: '/images/soal_03_susun_pendek_tambah.svg',
    imageCaption: 'Papan penjumlahan bersusun 147 + 128',
    text: 'Perhatikan papan penjumlahan bersusun di atas! Hasil penjumlahan 147 + 128 dengan cara bersusun pendek (teknik menyimpan) adalah...',
    options: [
      { id: 'A', text: '265' },
      { id: 'B', text: '275' },
      { id: 'C', text: '285' },
      { id: 'D', text: '375' },
    ],
    correctAnswer: 'B',
    explanation:
      'Langkah penjumlahan bersusun:\nSatuan: 7 + 8 = 15 (tulis 5, simpan 1 ke puluhan)\nPuluhan: 1 (simpanan) + 4 + 2 = 7\nRatusan: 1 + 1 = 2\nJadi, 147 + 128 = 275.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Soal Cerita Penjumlahan Susun',
    difficulty: 'Mudah',
    text: 'Di halaman SD Negeri 1 Airkuning ada 36 siswa laki-laki dan 28 siswa perempuan yang sedang berbaris. Banyak seluruh siswa yang berbaris adalah...',
    options: [
      { id: 'A', text: '54 siswa' },
      { id: 'B', text: '62 siswa' },
      { id: 'C', text: '64 siswa' },
      { id: 'D', text: '74 siswa' },
    ],
    correctAnswer: 'C',
    explanation:
      'Penjumlahan bersusun 36 + 28:\nSatuan: 6 + 8 = 14 (tulis 4, simpan 1)\nPuluhan: 1 + 3 + 2 = 6\nJadi, jumlah seluruh siswa adalah 64 siswa.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Penjumlahan Susun 2 Kali Menyimpan',
    difficulty: 'Sedang',
    text: 'Sebuah toko roti membuat 168 kue bolu di pagi hari dan 145 kue bolu lagi di siang hari. Berapa jumlah seluruh kue bolu yang dibuat toko tersebut?',
    options: [
      { id: 'A', text: '303 kue' },
      { id: 'B', text: '313 kue' },
      { id: 'C', text: '323 kue' },
      { id: 'D', text: '213 kue' },
    ],
    correctAnswer: 'B',
    explanation:
      'Penjumlahan bersusun 168 + 145:\nSatuan: 8 + 5 = 13 (tulis 3, simpan 1 ke puluhan)\nPuluhan: 1 + 6 + 4 = 11 (tulis 1, simpan 1 ke ratusan)\nRatusan: 1 + 1 + 1 = 3\nJadi, total kue bolu adalah 313 kue.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Penjumlahan Susun Bergambar',
    difficulty: 'Mudah',
    imageUrl: '/images/soal_06_keranjang_apel.svg',
    imageCaption: 'Dua keranjang berisi 48 apel merah dan 35 apel hijau',
    text: 'Perhatikan gambar dua keranjang buah di atas! Keranjang merah berisi 48 buah apel dan keranjang hijau berisi 35 buah apel. Jika semua apel digabungkan ke dalam satu peti besar, jumlah apel seluruhnya adalah...',
    options: [
      { id: 'A', text: '73 buah' },
      { id: 'B', text: '82 buah' },
      { id: 'C', text: '83 buah' },
      { id: 'D', text: '93 buah' },
    ],
    correctAnswer: 'C',
    explanation:
      'Penjumlahan bersusun 48 + 35:\nSatuan: 8 + 5 = 13 (tulis 3, simpan 1)\nPuluhan: 1 + 4 + 3 = 8\nJadi, jumlah apel seluruhnya adalah 83 buah.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Pengurangan Susun Tanpa Meminjam',
    difficulty: 'Mudah',
    text: 'Hasil dari pengurangan bersusun tanpa meminjam 89 - 34 adalah...',
    options: [
      { id: 'A', text: '45' },
      { id: 'B', text: '54' },
      { id: 'C', text: '55' },
      { id: 'D', text: '65' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pengurangan bersusun 89 - 34:\nSatuan: 9 - 4 = 5\nPuluhan: 8 - 3 = 5\nJadi, 89 - 34 = 55.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Pengurangan Susun Teknik Meminjam',
    difficulty: 'Sedang',
    text: 'Ibu membeli 72 buah jeruk di pasar. Sebanyak 27 buah jeruk dibagikan kepada tetangga. Sisa buah jeruk Ibu sekarang adalah...',
    options: [
      { id: 'A', text: '45 buah' },
      { id: 'B', text: '55 buah' },
      { id: 'C', text: '44 buah' },
      { id: 'D', text: '54 buah' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pengurangan bersusun 72 - 27:\nSatuan: 2 tidak bisa dikurangi 7, pinjam 1 puluhan dari 7 (menjadi 6) sehingga satuan menjadi 12. 12 - 7 = 5.\nPuluhan: 6 - 2 = 4.\nJadi, sisa jeruk adalah 45 buah.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Pengurangan Susun Ratusan (Meminjam)',
    difficulty: 'Sedang',
    imageUrl: '/images/soal_09_susun_kurang_pinjam.svg',
    imageCaption: 'Papan pengurangan bersusun 352 - 127',
    text: 'Perhatikan papan pengurangan bersusun di atas! Hasil dari 352 - 127 dengan cara bersusun pendek (teknik meminjam) adalah...',
    options: [
      { id: 'A', text: '215' },
      { id: 'B', text: '225' },
      { id: 'C', text: '235' },
      { id: 'D', text: '229' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pengurangan bersusun 352 - 127:\nSatuan: 2 pinjam 1 puluhan dari 5 menjadi 12 -> 12 - 7 = 5.\nPuluhan: 5 sudah dipinjam 1 menjadi 4 -> 4 - 2 = 2.\nRatusan: 3 - 1 = 2.\nJadi, 352 - 127 = 225.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Soal Cerita Pengurangan Susun',
    difficulty: 'Sedang',
    text: 'Pak Made memanen 284 buah mangga dari kebunnya. Sebanyak 139 buah mangga sudah terjual di pasar. Berapa sisa mangga Pak Made yang belum terjual?',
    options: [
      { id: 'A', text: '145 buah' },
      { id: 'B', text: '155 buah' },
      { id: 'C', text: '135 buah' },
      { id: 'D', text: '154 buah' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pengurangan bersusun 284 - 139:\nSatuan: 14 - 9 = 5 (pinjam 1 puluhan dari 8, sisa 7)\nPuluhan: 7 - 3 = 4\nRatusan: 2 - 1 = 1\nJadi, sisa mangga adalah 145 buah.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Pengurangan Susun Nol di Tengah',
    difficulty: 'Sukar',
    text: 'Pada pengurangan bersusun 403 - 158, berapakah hasil akhirnya?',
    options: [
      { id: 'A', text: '245' },
      { id: 'B', text: '255' },
      { id: 'C', text: '345' },
      { id: 'D', text: '355' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pengurangan bersusun 403 - 158:\nKarena puluhan bernilai 0, pinjam 1 ratusan dari 4 (sisa 3 ratusan) menjadi 10 puluhan, lalu pinjam 1 puluhan (sisa 9 puluhan) sehingga satuan menjadi 13.\nSatuan: 13 - 8 = 5\nPuluhan: 9 - 5 = 4\nRatusan: 3 - 1 = 2\nJadi, hasilnya 245.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Menentukan Angka Hilang Operasi Susun',
    difficulty: 'Sedang',
    imageUrl: '/images/soal_12_angka_hilang_susun.svg',
    imageCaption: 'Operasi susun dengan kotak tanda tanya pada nilai puluhan',
    text: 'Perhatikan operasi penjumlahan bersusun di atas! Pada bilangan pertama terdapat angka puluhan yang tertutup kotak tanda tanya (2[?]4 + 135 = 389). Angka yang tepat untuk mengisi kotak tanda tanya tersebut adalah...',
    options: [
      { id: 'A', text: '4' },
      { id: 'B', text: '5' },
      { id: 'C', text: '6' },
      { id: 'D', text: '7' },
    ],
    correctAnswer: 'B',
    explanation:
      'Cek tiap nilai tempat:\nSatuan: 4 + 5 = 9 (cocok)\nRatusan: 2 + 1 = 3 (cocok)\nPuluhan: [?] + 3 = 8, maka [?] = 8 - 3 = 5.\nJadi, angka yang hilang adalah 5 (bilangan 254).',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Operasi Campuran Susun (Tambah lalu Kurang)',
    difficulty: 'Sedang',
    text: 'Di perpustakaan SD Negeri 1 Airkuning terdapat 145 buku cerita, lalu kepala sekolah menambah 78 buku cerita baru. Jika hari ini ada 32 buku yang dipinjam siswa, berapa banyak buku cerita yang ada di rak perpustakaan sekarang?',
    options: [
      { id: 'A', text: '181 buku' },
      { id: 'B', text: '191 buku' },
      { id: 'C', text: '201 buku' },
      { id: 'D', text: '211 buku' },
    ],
    correctAnswer: 'B',
    explanation:
      'Langkah 1 (Tambah susun): 145 + 78 = 223 buku.\nLangkah 2 (Kurang susun): 223 - 32 = 191 buku.\nJadi, ada 191 buku cerita di rak sekarang.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Operasi Campuran Susun (Kurang lalu Tambah)',
    difficulty: 'Sedang',
    text: 'Dayu memiliki 235 butir kelereng. Kelereng tersebut diberikan kepada adiknya sebanyak 87 butir. Kemudian Dayu membeli lagi 45 butir kelereng. Banyak kelereng Dayu sekarang adalah...',
    options: [
      { id: 'A', text: '183 butir' },
      { id: 'B', text: '193 butir' },
      { id: 'C', text: '203 butir' },
      { id: 'D', text: '197 butir' },
    ],
    correctAnswer: 'B',
    explanation:
      'Langkah 1 (Kurang susun): 235 - 87 = 148 butir.\nLangkah 2 (Tambah susun): 148 + 45 = 193 butir.\nJadi, kelereng Dayu sekarang ada 193 butir.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Penalaran Operasi Susun Terbalik',
    difficulty: 'Sukar',
    text: 'Dalam sebuah pengurangan bersusun diketahui: ... - 146 = 238. Bilangan yang tepat untuk mengisi titik-titik tersebut adalah...',
    options: [
      { id: 'A', text: '374' },
      { id: 'B', text: '384' },
      { id: 'C', text: '394' },
      { id: 'D', text: '92' },
    ],
    correctAnswer: 'B',
    explanation:
      'Untuk mencari bilangan awal yang dikurangi, jumlahkan hasil dan pengurangnya dengan cara bersusun:\n238 + 146:\nSatuan: 8 + 6 = 14 (tulis 4, simpan 1)\nPuluhan: 1 + 3 + 4 = 8\nRatusan: 2 + 1 = 3\nHasilnya = 384. Cek: 384 - 146 = 238.',
  },

  // =========================================================
  // BAGIAN 2: PILIHAN GANDA KOMPLEKS (3 SOAL, 3 OPSI JAWABAN)
  // =========================================================
  {
    id: 16,
    type: 'pgk',
    topic: 'Penjumlahan & Pengurangan Susun Bergambar',
    difficulty: 'Sedang',
    imageUrl: '/images/soal_16_rak_buku_pgk.svg',
    imageCaption: 'Jumlah buku pada Rak Cerita (125), Rak Sains (84), dan Rak Dongeng (115)',
    text: 'Perhatikan gambar tiga rak buku perpustakaan di atas! Rak Cerita berisi 125 buku, Rak Sains berisi 84 buku, dan Rak Dongeng berisi 115 buku. Pilihlah SEMUA pernyataan yang benar di bawah ini (jawaban benar lebih dari satu):',
    options: [
      {
        id: 'A',
        text: 'Jumlah buku pada Rak Cerita dan Rak Sains adalah 209 buku.',
      },
      {
        id: 'B',
        text: 'Jumlah buku pada Rak Cerita dan Rak Dongeng adalah 230 buku.',
      },
      {
        id: 'C',
        text: 'Selisih banyak buku pada Rak Dongeng dan Rak Sains adalah 31 buku.',
      },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      '• Pernyataan A BENAR: 125 + 84 = 209 buku.\n• Pernyataan B SALAH: 125 + 115 = 240 buku (bukan 230).\n• Pernyataan C BENAR: 115 - 84 = 31 buku.',
  },
  {
    id: 17,
    type: 'pgk',
    topic: 'Evaluasi Penjumlahan Susun',
    difficulty: 'Sedang',
    text: 'Manakah di antara operasi hitung penjumlahan bersusun berikut yang menghasilkan nilai lebih dari 300? Pilihlah SEMUA jawaban yang benar:',
    options: [
      {
        id: 'A',
        text: '165 + 148',
      },
      {
        id: 'B',
        text: '142 + 139',
      },
      {
        id: 'C',
        text: '227 + 115',
      },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      '• Opsi A BENAR: 165 + 148 = 313 (lebih dari 300).\n• Opsi B SALAH: 142 + 139 = 281 (kurang dari 300).\n• Opsi C BENAR: 227 + 115 = 342 (lebih dari 300).',
  },
  {
    id: 18,
    type: 'pgk',
    topic: 'Evaluasi Pengurangan Susun',
    difficulty: 'Sukar',
    text: 'Manakah di antara operasi pengurangan bersusun berikut yang memiliki hasil tepat 145? Pilihlah SEMUA jawaban yang benar:',
    options: [
      {
        id: 'A',
        text: '320 - 175',
      },
      {
        id: 'B',
        text: '283 - 138',
      },
      {
        id: 'C',
        text: '362 - 227',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• Opsi A BENAR: 320 - 175 = 145.\n• Opsi B BENAR: 283 - 138 = 145.\n• Opsi C SALAH: 362 - 227 = 135 (bukan 145).',
  },

  // =========================================================
  // BAGIAN 3: PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL, 3 PERNYATAAN B/S)
  // =========================================================
  {
    id: 19,
    type: 'pgk_kategori',
    topic: 'Langkah Penjumlahan Susun',
    difficulty: 'Mudah',
    text: 'Perhatikan operasi penjumlahan bersusun 246 + 132. Tentukan apakah masing-masing pernyataan langkah penjumlahan bersusun berikut bernilai Benar atau Salah:',
    statements: [
      {
        id: 's1',
        text: 'Jumlah angka pada nilai tempat satuan adalah 6 + 2 = 8.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jumlah angka pada nilai tempat puluhan adalah 4 + 3 = 7.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Hasil akhir dari penjumlahan 246 + 132 adalah 368.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Satuan: 6 + 2 = 8 (BENAR).\n2. Puluhan: 4 + 3 = 7 (BENAR).\n3. Ratusan: 2 + 1 = 3, sehingga hasil akhirnya adalah 378, bukan 368 (SALAH).',
  },
  {
    id: 20,
    type: 'pgk_kategori',
    topic: 'Operasi Susun Persediaan Koperasi',
    difficulty: 'Sedang',
    imageUrl: '/images/soal_20_toko_alat_tulis_kategori.svg',
    imageCaption: 'Kotak Pensil (136), Kotak Penghapus (124), dan Kotak Krayon (95)',
    text: 'Perhatikan gambar tiga kotak alat tulis di atas! Kotak Pensil berisi 136 batang, Kotak Penghapus berisi 124 buah, dan Kotak Krayon berisi 95 batang. Tentukan kebenaran setiap pernyataan berikut (Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Jumlah isi Kotak Pensil dan Kotak Penghapus seluruhnya adalah 260 buah.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Selisih banyak isi Kotak Pensil dan Kotak Krayon adalah 41 batang.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Jumlah isi Kotak Penghapus dan Kotak Krayon adalah 209 buah.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. 136 + 124 = 260 (BENAR).\n2. 136 - 95 = 41 (BENAR).\n3. 124 + 95 = 219 buah, bukan 209 buah (SALAH).',
  },
  {
    id: 21,
    type: 'pgk_kategori',
    topic: 'Penjumlahan Susun Teknik Menyimpan',
    difficulty: 'Mudah',
    text: 'Di sebuah kandang peternakan terdapat 158 ekor ayam jantan dan 167 ekor ayam betina. Tentukan kebenaran dari setiap pernyataan berikut (Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Saat menjumlahkan satuan 8 + 7 = 15, kita menulis angka 5 di tempat satuan dan menyimpan 1 ke puluhan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jumlah seluruh ayam jantan dan ayam betina di kandang tersebut adalah 325 ekor.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Selisih banyak ayam betina dan ayam jantan adalah 19 ekor.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Teknik menyimpan: 8 + 7 = 15, tulis 5 simpan 1 puluhan (BENAR).\n2. 158 + 167 = 325 ekor (BENAR).\n3. Selisih: 167 - 158 = 9 ekor, bukan 19 ekor (SALAH).',
  },
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Pengurangan Susun Teknik Meminjam',
    difficulty: 'Sedang',
    text: 'Lani memiliki 243 stiker bergambar binatang. Sebanyak 128 stiker ditempelkan di buku catatan hariannya. Tentukan kebenaran dari pernyataan berikut (Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Untuk menghitung sisa stiker, digunakan operasi pengurangan bersusun 243 - 128.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Pada pengurangan satuannya (3 - 8), perlu meminjam 1 puluhan dari angka 4 sehingga menjadi 13 - 8 = 5.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Sisa stiker Lani yang belum ditempel adalah 125 lembar.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Menghitung sisa menggunakan pengurangan 243 - 128 (BENAR).\n2. Karena 3 < 8, pinjam 1 puluhan dari 4 (sisa 3) menjadi 13 - 8 = 5 (BENAR).\n3. Puluhan: 3 - 2 = 1, Ratusan: 2 - 1 = 1, jadi sisa stiker 115 lembar, bukan 125 (SALAH).',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Operasi Hitung Susun Bakti Sosial',
    difficulty: 'Sedang',
    text: 'Dalam kegiatan bakti sosial kelas II, siswa mengumpulkan 185 buku tulis pada hari Senin dan 147 buku tulis pada hari Selasa. Tentukan Benar atau Salah untuk setiap pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Jumlah buku tulis yang terkumpul selama dua hari adalah 332 buku.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Selisih buku tulis yang terkumpul pada hari Senin dan Selasa adalah 48 buku.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Jika dari total buku tersebut sebanyak 120 buku dibagikan terlebih dahulu, sisa buku yang ada adalah 212 buku.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. 185 + 147 = 332 buku (BENAR).\n2. Selisih: 185 - 147 = 38 buku, bukan 48 buku (SALAH).\n3. Sisa setelah dibagikan: 332 - 120 = 212 buku (BENAR).',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Perbandingan Dua Operasi Susun Bergambar',
    difficulty: 'Sedang',
    imageUrl: '/images/soal_24_susun_pengurangan_kategori.svg',
    imageCaption: 'Papan A (465 - 138) dan Papan B (247 + 153)',
    text: 'Perhatikan gambar dua papan hitung bersusun di atas (Papan A: 465 - 138 dan Papan B: 247 + 153). Tentukan nilai kebenaran dari setiap pernyataan berikut (Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Hasil pengurangan bersusun pada Papan A adalah 327.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Hasil penjumlahan bersusun pada Papan B adalah 400.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Hasil pada Papan A lebih besar daripada hasil pada Papan B.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Papan A: 465 - 138 = 327 (BENAR).\n2. Papan B: 247 + 153 = 400 (BENAR).\n3. 327 lebih kecil daripada 400, bukan lebih besar (SALAH).',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Operasi Susun Pengunjung Taman',
    difficulty: 'Sukar',
    text: 'Sebuah taman bermain dikunjungi 304 anak pada hari Sabtu dan 259 anak pada hari Minggu. Tentukan kebenaran dari setiap pernyataan berikut (Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Total pengunjung anak pada hari Sabtu dan Minggu adalah 563 anak.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Selisih jumlah pengunjung pada hari Sabtu dan hari Minggu adalah 55 anak.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Banyak pengunjung hari Minggu lebih sedikit 45 anak dibandingkan hari Sabtu.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Total pengunjung: 304 + 259 = 563 anak (BENAR).\n2. Selisih: 304 - 259 = 45 anak, bukan 55 anak (SALAH).\n3. Pengunjung hari Minggu lebih sedikit 45 anak dari hari Sabtu karena 304 - 259 = 45 (BENAR).',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Penjumlahan & Pengurangan Susun Bertahap',
    difficulty: 'Sedang',
    text: 'Ibu membuat 275 kue lapis untuk acara arisan. Sebanyak 148 kue sudah dimakan oleh para tamu, lalu Ibu mengeluarkan lagi 65 kue lapis dari dapur. Tentukan kebenaran dari setiap pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Setelah dimakan 148 kue, sisa kue lapis tinggal 127 buah.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Setelah ditambah 65 kue dari dapur, jumlah kue lapis seluruhnya menjadi 192 buah.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Jumlah kue yang tersisa pada akhirnya lebih banyak daripada jumlah kue mula-mula (275).',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. 275 - 148 = 127 kue (BENAR).\n2. 127 + 65 = 192 kue (BENAR).\n3. 192 lebih sedikit daripada jumlah kue mula-mula 275 (SALAH).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Verifikasi Persamaan Susun',
    difficulty: 'Sukar',
    text: 'Pak Guru menuliskan tiga persamaan penjumlahan dan pengurangan bersusun di papan tulis:\n(1) 176 + 129 = 305\n(2) 412 - 165 = 247\n(3) 350 - 175 = 185\nTentukan apakah kebenaran setiap persamaan tersebut Benar atau Salah:',
    statements: [
      {
        id: 's1',
        text: 'Hasil perhitungan persamaan (1) yaitu 176 + 129 = 305 adalah tepat.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Hasil perhitungan persamaan (2) yaitu 412 - 165 = 247 adalah tepat.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Hasil perhitungan persamaan (3) yaitu 350 - 175 = 185 adalah tepat.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. 176 + 129 = 305 (BENAR).\n2. 412 - 165 = 247 (BENAR).\n3. 350 - 175 = 175, bukan 185 (SALAH).',
  },
];
