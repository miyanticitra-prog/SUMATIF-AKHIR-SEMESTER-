import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase A (Kelas II) Mata Pelajaran Matematika
 * Lingkup Materi: Penjumlahan dan Pengurangan Susun
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 27 butir soal Kurikulum Merdeka Fase A
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat melakukan penjumlahan bersusun bilangan tiga angka berdasarkan nilai tempat ratusan, puluhan, dan satuan.',
    indikatorSoal:
      'Disajikan gambar balok nilai tempat dua bilangan tiga angka, peserta didik dapat menentukan hasil penjumlahan bersusunnya dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat melakukan operasi penjumlahan bersusun dua bilangan dua angka tanpa teknik menyimpan.',
    indikatorSoal:
      'Disajikan operasi penjumlahan dua bilangan dua angka tanpa menyimpan, peserta didik dapat menghitung hasilnya dengan cara bersusun.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat melakukan penjumlahan bersusun bilangan tiga angka menggunakan teknik menyimpan.',
    indikatorSoal:
      'Disajikan gambar papan penjumlahan bersusun dua bilangan tiga angka dengan teknik menyimpan pada satuan, peserta didik dapat menentukan hasil akhirnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan soal cerita penjumlahan bersusun bilangan dua angka dalam konteks lingkungan sekolah.',
    indikatorSoal:
      'Disajikan cerita jumlah siswa laki-laki dan perempuan yang berbaris di halaman sekolah, peserta didik dapat menghitung jumlah seluruh siswa.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan penjumlahan bersusun bilangan tiga angka dengan dua kali teknik menyimpan.',
    indikatorSoal:
      'Disajikan soal cerita produksi kue pagi dan siang hari pada toko roti, peserta didik dapat menentukan total kue dengan penjumlahan bersusun.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menjumlahkan dua bilangan dua angka berdasarkan stimulus gambar objek sehari-hari.',
    indikatorSoal:
      'Disajikan gambar dua keranjang buah apel dengan label jumlahnya, peserta didik dapat menghitung total apel menggunakan penjumlahan bersusun.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat melakukan operasi pengurangan bersusun bilangan dua angka tanpa teknik meminjam.',
    indikatorSoal:
      'Disajikan operasi pengurangan dua bilangan dua angka tanpa meminjam, peserta didik dapat menghitung selisihnya dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan soal cerita pengurangan bersusun dua angka menggunakan teknik meminjam.',
    indikatorSoal:
      'Disajikan cerita pembelian jeruk yang sebagian dibagikan kepada tetangga, peserta didik dapat menghitung sisa jeruk dengan pengurangan bersusun meminjam.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat melakukan pengurangan bersusun bilangan tiga angka dengan teknik meminjam pada puluhan.',
    indikatorSoal:
      'Disajikan gambar papan pengurangan bersusun bilangan tiga angka, peserta didik dapat menghitung hasilnya menggunakan teknik meminjam.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan masalah kontekstual pengurangan bersusun bilangan tiga angka.',
    indikatorSoal:
      'Disajikan soal cerita hasil panen mangga yang sebagian terjual di pasar, peserta didik dapat menghitung sisa mangga yang belum terjual.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis pengurangan bersusun bilangan tiga angka yang memiliki angka nol di nilai tempat puluhan.',
    indikatorSoal:
      'Disajikan operasi pengurangan bersusun dengan angka nol di tengah, peserta didik dapat menerapkan teknik meminjam berantai dengan tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan angka yang belum diketahui pada operasi penjumlahan bersusun bilangan tiga angka.',
    indikatorSoal:
      'Disajikan gambar penjumlahan bersusun dengan satu angka puluhan yang dirahasiakan, peserta didik dapat menentukan angka yang tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan operasi hitung campuran penjumlahan lalu pengurangan bersusun dalam soal cerita.',
    indikatorSoal:
      'Disajikan cerita penambahan koleksi buku perpustakaan dan peminjaman siswa, peserta didik dapat menentukan sisa buku di rak.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan operasi hitung campuran pengurangan lalu penjumlahan bersusun.',
    indikatorSoal:
      'Disajikan narasi kepemilikan kelereng yang diberikan sebagian lalu dibeli lagi, peserta didik dapat menentukan jumlah kelereng akhir.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik dapat menggunakan hubungan kebalikan antara penjumlahan dan pengurangan susun untuk mencari bilangan awal.',
    indikatorSoal:
      'Disajikan kalimat pengurangan rumpang dengan pengurang dan hasil diketahui, peserta didik dapat menentukan bilangan awal.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi hasil penjumlahan dan pengurangan bersusun berdasarkan data gambar jumlah buku.',
    indikatorSoal:
      'Disajikan gambar tiga rak buku perpustakaan dan tiga pernyataan, peserta didik dapat memilih semua pernyataan yang benar (lebih dari satu).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat membandingkan hasil beberapa operasi penjumlahan bersusun terhadap bilangan acuan.',
    indikatorSoal:
      'Disajikan tiga operasi penjumlahan bersusun bilangan tiga angka, peserta didik dapat memilih semua operasi yang hasilnya lebih dari 300.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis kesamaan hasil dari beberapa operasi pengurangan bersusun.',
    indikatorSoal:
      'Disajikan tiga operasi pengurangan bersusun bilangan tiga angka, peserta didik dapat memilih semua operasi yang menghasilkan nilai 145.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat memahami langkah penjumlahan bersusun sesuai nilai tempat satuan, puluhan, dan ratusan.',
    indikatorSoal:
      'Disajikan operasi penjumlahan bersusun dan 3 pernyataan langkah/hasil, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi hasil penjumlahan dan pengurangan bersusun dari data visual persediaan barang.',
    indikatorSoal:
      'Disajikan gambar tiga kotak alat tulis beserta jumlahnya, peserta didik dapat menilai kebenaran (Benar/Salah) 3 pernyataan jumlah dan selisih.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat memahami konsep menyimpan pada penjumlahan bersusun serta memverifikasi jumlah dan selisih.',
    indikatorSoal:
      'Disajikan cerita jumlah ayam jantan dan betina di peternakan, peserta didik dapat menilai kebenaran (Benar/Salah) pernyataan teknik menyimpan, jumlah, dan selisih.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan prosedur pengurangan bersusun dengan teknik meminjam dan memverifikasi hasilnya.',
    indikatorSoal:
      'Disajikan narasi pengurangan stiker, peserta didik dapat menentukan kebenaran (Benar/Salah) pernyataan operasi, teknik meminjam, dan sisa.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan penjumlahan dan pengurangan bersusun bertahap dalam konteks kegiatan bakti sosial.',
    indikatorSoal:
      'Disajikan data pengumpulan buku selama dua hari, peserta didik dapat menentukan Benar/Salah pada 3 pernyataan jumlah, selisih, dan sisa pembagian.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menghitung dan membandingkan hasil dua operasi bersusun (pengurangan dan penjumlahan) dari stimulus gambar.',
    indikatorSoal:
      'Disajikan gambar Papan A (pengurangan) dan Papan B (penjumlahan), peserta didik dapat menilai kebenaran (Benar/Salah) hasil dan perbandingannya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis jumlah dan selisih data pengunjung menggunakan penjumlahan dan pengurangan bersusun.',
    indikatorSoal:
      'Disajikan data pengunjung hari Sabtu dan Minggu, peserta didik dapat menentukan kebenaran (Benar/Salah) 3 pernyataan total dan selisih.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan permasalahan dua langkah (pengurangan lalu penjumlahan susun) dan membandingkannya dengan kondisi awal.',
    indikatorSoal:
      'Disajikan cerita kue yang dimakan lalu ditambah lagi, peserta didik dapat menilai kebenaran (Benar/Salah) 3 pernyataan kondisi sisa kue.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi ketepatan beberapa persamaan penjumlahan dan pengurangan bersusun bilangan tiga angka.',
    indikatorSoal:
      'Disajikan tiga persamaan penjumlahan dan pengurangan bersusun, peserta didik dapat menentukan Benar/Salah kebenaran tiap persamaan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu menerapkan konsep materi ${q.topic} dalam menyelesaikan permasalahan matematika.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('bilangan') || t.includes('pecahan') || t.includes('fpb') || t.includes('kpk') || t.includes('pangkat')) {
    return 'Bilangan';
  }
  if (t.includes('lingkaran') || t.includes('bangun datar') || t.includes('kubus') || t.includes('geometri') || t.includes('layang')) {
    return 'Geometri';
  }
  if (t.includes('debit') || t.includes('volume') || t.includes('kecepatan') || t.includes('jarak')) {
    return 'Pengukuran';
  }
  if (t.includes('skala') || t.includes('perbandingan') || t.includes('diskon') || t.includes('bruto') || t.includes('aritmatika')) {
    return 'Aljabar';
  }
  if (t.includes('statistika') || t.includes('diagram') || t.includes('mean') || t.includes('modus') || t.includes('median')) {
    return 'Analisis Data dan Peluang';
  }
  return 'Bilangan';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
