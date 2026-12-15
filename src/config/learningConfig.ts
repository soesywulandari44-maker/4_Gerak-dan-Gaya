import { TrackModeId } from '../types/learning';

/**
 * KONFIGURASI UTAMA MEDIA PEMBELAJARAN (MUDAH DIEDIT GURU)
 * Guru dapat mengubah identitas sekolah, teks soal, petunjuk, dan batas parameter simulasi di file ini.
 */

export interface TrackModeConfig {
  id: TrackModeId;
  label: string;
  shortLabel: string;
  frictionN: number;
  surfaceDescription: string;
  themeColor: string;
}

export interface QuizQuestion {
  id: string;
  tpCode: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  hint1: string;
  hint2: string;
  explanation: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  correctRightId: string;
}

export interface MatchingOption {
  id: string;
  label: string;
}

export const LEARNING_CONFIG = {
  appTitle: 'Jawara F1 Fisika',
  topicTitle: '4. Gerak dan Gaya pada Benda',
  subject: 'IPA — Fisika',
  gradePhase: 'SMP / Kelas 7 / Fase D',
  duration: '3 JP (± 120 menit)',
  schoolName: 'SMP Negeri 10 Jember',
  localContext: 'Sirkuit Formula 1 & Sirkuit Reli Paris Dakar',

  mascot: {
    name: 'Soesy Sri Wulandari',
    role: 'Jawara Formula 1 & Pendamping Sains',
    avatarSrc: '/src/assets/images/jawara_f1_soesy_1797332031018.jpg',
    circuitHeroSrc: '/src/assets/images/sirkuit_alam_f1_1797332031761.jpg',
    originalPhotoSrc: '/assets/aistudio/Lab_Fisika_Gerak_2d5ea416.png',
  },

  audio: {
    trackTitle: 'Believer (Instrumental Backsound)',
    src: '/assets/aistudio/Imagine_Dragons_-_Believer__Karaoke_Version__374cb24f.mp3',
  },

  learningObjectives: [
    {
      code: '4.1',
      text: 'Peserta didik dapat menjelaskan definisi pengertian gaya dan pengaruhnya pada benda.',
    },
    {
      code: '4.2',
      text: 'Peserta didik dapat mengukur gaya dan menghitung resultan gaya segaris.',
    },
    {
      code: '4.3',
      text: 'Peserta didik dapat membandingkan berat dan massa benda serta cara pengukurannya.',
    },
    {
      code: '4.4',
      text: 'Peserta didik dapat menjelaskan definisi pengertian gerak dan membandingkan macam-macam gerak.',
    },
    {
      code: '4.5',
      text: 'Peserta didik dapat membedakan kecepatan dan kelajuan dalam gerak.',
    },
    {
      code: '4.6',
      text: 'Peserta didik dapat menjelaskan Hukum Newton dan penerapannya dalam kehidupan sehari-hari.',
    },
  ],

  missions: [
    { id: 0 as const, shortTitle: 'Identitas', fullTitle: 'Pembuka & Identitas Pembalap', badge: 'Lisensi Pembalap' },
    { id: 1 as const, shortTitle: 'Masalah', fullTitle: 'Misi 1: Temukan Masalah', badge: 'Pengamat Sirkuit' },
    { id: 2 as const, shortTitle: 'Konsep', fullTitle: 'Misi 2: Pelajari Konsep', badge: 'Ahli Teori Gaya' },
    { id: 3 as const, shortTitle: 'Lab Maya', fullTitle: 'Misi 3: Lab Maya GLBB F1', badge: 'Peneliti Lab Maya' },
    { id: 4 as const, shortTitle: 'Olah Data', fullTitle: 'Misi 4: Olah Data & Grafik', badge: 'Analis Telemetri' },
    { id: 5 as const, shortTitle: 'Rekayasa', fullTitle: 'Misi 5: Rancang Solusi Mobil', badge: 'Insinyur Pit Stop' },
    { id: 6 as const, shortTitle: 'Simpulan', fullTitle: 'Misi 6: Simpulkan & Refleksi', badge: 'Pemikir Kritis' },
    { id: 7 as const, shortTitle: 'Evaluasi', fullTitle: 'Misi 7: Uji Kompetensi', badge: 'Finisher Tangguh' },
    { id: 8 as const, shortTitle: 'Rekap PDF', fullTitle: 'Rekap, Lencana & Unduh PDF', badge: 'Jawara Formula 1' },
  ],

  // Parameter Simulasi Lab Maya (GLBB & Hukum II Newton)
  simulation: {
    gravityMs2: 9.8, // Percepatan gravitasi standar Bumi (m/s^2)
    maxTimeS: 15, // Durasi maksimum per run (detik)
    sliders: {
      engineForceN: { min: 1000, max: 10000, step: 250, defaultValue: 4500, unit: 'N' },
      massKg: { min: 750, max: 2000, step: 50, defaultValue: 800, unit: 'kg' },
      initialVelocityMs: { min: 0, max: 30, step: 2, defaultValue: 0, unit: 'm/s' },
    },
    trackModes: [
      {
        id: 'f1_ideal',
        label: 'Sirkuit F1 Aspal Ideal',
        shortLabel: 'F1 Ideal (f = 0 N)',
        frictionN: 0,
        surfaceDescription: 'Lintasan lurus ideal tanpa hambatan gesek (f = 0 N).',
        themeColor: '#059669',
      },
      {
        id: 'f1_nyata',
        label: 'Sirkuit F1 Aspal Nyata',
        shortLabel: 'F1 Aspal (f = 400 N)',
        frictionN: 400,
        surfaceDescription: 'Lintasan aspal F1 dengan hambatan gesek gabungan ban & udara sebesar 400 N.',
        themeColor: '#0284c7',
      },
      {
        id: 'dakar_pasir',
        label: 'Sirkuit Reli Paris Dakar',
        shortLabel: 'Paris Dakar (f = 1.800 N)',
        frictionN: 1800,
        surfaceDescription: 'Lintasan gurun pasir berat dengan gaya hambat konstan sebesar 1.800 N.',
        themeColor: '#d97706',
      },
    ] as TrackModeConfig[],
    assumptions: [
      'Lintasan balap dianggap lurus dan datar sempurna (gerak 1 dimensi tanpa tanjakan/turunan).',
      'Pada mode "Sirkuit F1 Aspal Ideal", gaya gesek ban dan hambatan udara diabaikan (f = 0 N).',
      'Gaya dorong mesin dianggap tetap selama pengamatan sehingga menghasilkan percepatan tetap (GLBB).',
      'Percepatan gravitasi standar Bumi menggunakan g = 9,8 m/s² (pada soal SMP sering dibulatkan menjadi 10 m/s²).',
    ],
  },

  // Misi 2: Latihan Menjodohkan
  matchingExercise: {
    pairs: [
      { id: 'p1', left: 'Alat ukur massa benda (satuan kg)', correctRightId: 'r_ohaus' },
      { id: 'p2', left: 'Alat ukur berat dan gaya (satuan N)', correctRightId: 'r_pegas' },
      { id: 'p3', left: 'Besaran skalar: jarak dibagi waktu (s / t)', correctRightId: 'r_kelajuan' },
      { id: 'p4', left: 'Besaran vektor: perpindahan dibagi waktu', correctRightId: 'r_kecepatan' },
    ] as MatchingPair[],
    options: [
      { id: 'r_ohaus', label: 'Neraca Lengan / Ohaus' },
      { id: 'r_pegas', label: 'Dinamometer / Neraca Pegas' },
      { id: 'r_kelajuan', label: 'Kelajuan (tidak bergantung arah)' },
      { id: 'r_kecepatan', label: 'Kecepatan (memiliki besar & arah)' },
    ] as MatchingOption[],
  },

  // Misi 2: Mini-Kuis Konseptual
  miniQuizzes: [
    {
      id: 'mq1',
      tpCode: 'TP 4.2',
      prompt: 'Sebuah mobil reli didorong ke kanan oleh mesin sebesar 3.200 N, tetapi pasir menahannya ke kiri sebesar 1.200 N. Berapa resultan gaya segaris pada mobil?',
      options: [
        '4.400 N ke kanan',
        '2.000 N ke kanan',
        '2.000 N ke kiri',
        '1.200 N ke kanan',
      ],
      correctIndex: 1,
      hint1: 'Kedua gaya bekerja pada garis lurus dengan arah yang berlawanan (kanan vs kiri).',
      hint2: 'Jika berlawanan arah, kurangkan gaya besar dengan gaya kecil: 3.200 N − 1.200 N, searah gaya yang lebih besar.',
      explanation: 'Resultan gaya berlawanan arah adalah selisihnya: ΣF = 3.200 N − 1.200 N = 2.000 N ke arah gaya terbesar (kanan).',
    },
    {
      id: 'mq2',
      tpCode: 'TP 4.6',
      prompt: 'Saat mobil F1 mengerem mendadak di tikungan, tubuh pembalap terasa terdorong ke depan. Peristiwa ini merupakan penerapan dari...',
      options: [
        'Hukum I Newton (Kelembaman / Inersia)',
        'Hukum II Newton (Percepatan)',
        'Hukum III Newton (Aksi–Reaksi)',
        'Gaya Gravitasi Semu',
      ],
      correctIndex: 0,
      hint1: 'Ingat sifat benda yang cenderung mempertahankan keadaan geraknya semula.',
      hint2: 'Tubuh pembalap sedang bergerak maju; ketika mobil berhenti mendadak, tubuh tetap mempertahankan gerak majunya (inersia).',
      explanation: 'Hukum I Newton menyatakan benda cenderung mempertahankan keadaan diam atau gerak lurus beraturannya (kelembaman). Inilah alasan sabuk pengaman wajib dipasang!',
    },
  ] as QuizQuestion[],

  // Misi 7: Evaluasi Akhir (5 Soal Komprehensif TP 4.1 - 4.6)
  evaluationQuestions: [
    {
      id: 'ev1',
      tpCode: 'TP 4.1 & 4.2',
      prompt: 'Dua teknisi pit stop mendorong mobil mogok ke depan masing-masing dengan gaya 250 N dan 300 N, sementara gaya gesek ban dengan lantai pit sebesar 150 N ke belakang. Resultan gaya dan pengaruhnya adalah...',
      options: [
        '700 N ke depan; mobil diam',
        '400 N ke depan; mobil bergerak dipercepat ke depan',
        '100 N ke belakang; mobil mundur',
        '400 N ke belakang; mobil berhenti',
      ],
      correctIndex: 1,
      hint1: 'Jumlahkan dulu gaya dorong yang searah (ke depan), lalu kurangkan dengan gaya gesek yang berlawanan arah.',
      hint2: 'ΣF = (250 N + 300 N) − 150 N. Karena ΣF ≠ 0 dan searah dorongan, kecepatan mobil bertambah.',
      explanation: 'ΣF = 250 + 300 − 150 = 400 N ke depan. Karena resultan gaya tidak nol, gaya mengubah keadaan gerak benda menjadi bergerak dipercepat ke depan.',
    },
    {
      id: 'ev2',
      tpCode: 'TP 4.3',
      prompt: 'Massa sebuah helm pembalap di Bumi adalah 2 kg (g = 9,8 m/s²). Jika helm tersebut dibawa ke Bulan yang gravitasinya lebih kecil (g = 1,6 m/s²), pernyataan yang benar adalah...',
      options: [
        'Massa dan berat helm sama-sama berkurang di Bulan',
        'Massa tetap 2 kg, tetapi berat helm berkurang menjadi 3,2 N',
        'Massa berubah menjadi 3,2 kg, beratnya tetap 19,6 N',
        'Massa dan berat keduanya tetap karena benda tidak berubah',
      ],
      correctIndex: 1,
      hint1: 'Massa adalah banyaknya materi penyusun benda (tidak tergantung lokasi), sedangkan berat w = m × g.',
      hint2: 'Di Bulan, m tetap 2 kg. Hitung beratnya: w = 2 kg × 1,6 m/s² = 3,2 N.',
      explanation: 'Massa bersifat tetap di mana saja (2 kg). Berat bergantung pada percepatan gravitasi (w = m·g), sehingga di Bumi 19,6 N dan di Bulan berkurang menjadi 3,2 N.',
    },
    {
      id: 'ev3',
      tpCode: 'TP 4.4 & 4.5',
      prompt: 'Sebuah mobil F1 menempuh lintasan melingkar satu putaran penuh sepanjang 4.000 m dan kembali tepat ke garis start dalam waktu 80 detik. Nilai kelajuan rata-rata dan kecepatan rata-ratanya berturut-turut adalah...',
      options: [
        'Kelajuan 50 m/s dan kecepatan 50 m/s',
        'Kelajuan 0 m/s dan kecepatan 50 m/s',
        'Kelajuan 50 m/s dan kecepatan 0 m/s',
        'Kelajuan 320 m/s dan kecepatan 80 m/s',
      ],
      correctIndex: 2,
      hint1: 'Kelajuan memakai jarak tempuh total (4.000 m), sedangkan kecepatan memakai perpindahan (posisi akhir minus posisi awal).',
      hint2: 'Karena kembali tepat ke garis start, perpindahan mobil = 0 m. Maka kecepatan rata-rata = 0 / 80 = 0 m/s.',
      explanation: 'Kelajuan = jarak / waktu = 4.000 m / 80 s = 50 m/s. Karena mobil kembali ke titik awal, perpindahannya = 0 m sehingga kecepatan rata-ratanya = 0 m/s.',
    },
    {
      id: 'ev4',
      tpCode: 'TP 4.6 (Hukum II Newton & GLBB)',
      prompt: 'Mobil F1 bermassa 800 kg mula-mula diam (v₀ = 0 m/s), lalu mengalami resultan gaya dorong sebesar 4.000 N selama 4 detik. Percepatan dan kecepatan mobil pada detik ke-4 adalah...',
      options: [
        'a = 5 m/s² dan v = 20 m/s',
        'a = 0,2 m/s² dan v = 0,8 m/s',
        'a = 5 m/s² dan v = 9 m/s',
        'a = 3.200 m/s² dan v = 40 m/s',
      ],
      correctIndex: 0,
      hint1: 'Gunakan Hukum II Newton: a = ΣF / m terlebih dahulu.',
      hint2: 'a = 4.000 N / 800 kg = 5 m/s². Lalu hitung v = v₀ + a · t = 0 + 5 × 4.',
      explanation: 'Percepatan a = ΣF / m = 4.000 / 800 = 5 m/s². Kecepatan pada t = 4 s adalah v = v₀ + a·t = 0 + (5 × 4) = 20 m/s (72 km/jam).',
    },
    {
      id: 'ev5',
      tpCode: 'TP 4.6 (Hukum III Newton)',
      prompt: 'Agar mobil F1 melaju ke depan, roda belakang mendorong aspal ke belakang, dan secara bersamaan aspal memberikan gaya dorong pada roda ke depan dengan besar yang sama. Prinsip ini sesuai dengan...',
      options: [
        'Hukum I Newton',
        'Hukum II Newton',
        'Hukum III Newton (Aksi–Reaksi)',
        'Gerak Lurus Beraturan (GLB)',
      ],
      correctIndex: 2,
      hint1: 'Perhatikan adanya dua benda yang saling berinteraksi dengan arah gaya berlawanan.',
      hint2: 'Gaya aksi (roda pada aspal ke belakang) dan gaya reaksi (aspal pada roda ke depan) bekerja pada dua benda berbeda.',
      explanation: 'Hukum III Newton menyatakan setiap aksi menimbulkan reaksi yang sama besar dan berlawanan arah (F_aksi = −F_reaksi) pada dua benda yang berinteraksi.',
    },
  ] as QuizQuestion[],

  // Langkah 0 & Panduan Guru (ditampilkan di modal Panduan Guru & Rujukan)
  step0: {
    conceptMap: [
      {
        title: 'Gaya & Resultan Gaya (TP 4.1, 4.2)',
        detail: 'Tarikan/dorongan yang mengubah kecepatan, arah, atau bentuk benda. Diukur dengan neraca pegas (Newton). Resultan segaris: ΣF = F₁ + F₂ (searah) atau |F₁ − F₂| (berlawanan).',
      },
      {
        title: 'Massa vs Berat (TP 4.3)',
        detail: 'Massa (kg, neraca lengan) menyatakan jumlah materi dan tetap di mana saja. Berat (N, neraca pegas) adalah gaya gravitasi w = m · g yang bergantung pada lokasi.',
      },
      {
        title: 'Gerak, Kelajuan & Kecepatan (TP 4.4, 4.5)',
        detail: 'Gerak adalah perubahan posisi terhadap titik acuan (GLB, GLBB, melingkar, relatif). Kelajuan (skalar: jarak/waktu) berbeda dengan Kecepatan (vektor: perpindahan/waktu).',
      },
      {
        title: 'Hukum Newton I, II, III (TP 4.6)',
        detail: 'Hukum I: Inersia (ΣF = 0). Hukum II: a = ΣF / m (menyebabkan GLBB bila ΣF konstan). Hukum III: F_aksi = −F_reaksi pada dua benda berbeda.',
      },
    ],
    misconceptions: [
      'Mengira massa dan berat sama (menyebut "berat badan saya 45 kg", padahal 45 kg adalah massa).',
      'Mengira benda bergerak harus selalu memiliki gaya dorong (padahal pada GLB dengan ΣF = 0, benda tetap bergerak lurus beraturan).',
      'Menyamakan jarak tempuh dengan perpindahan, serta kelajuan dengan kecepatan.',
      'Menganggap percepatan sama dengan kecepatan (benda berkecepatan tinggi tetapi konstan memiliki a = 0).',
    ],
    scientificModel: [
      'Hukum II Newton (1D horizontal): ΣF = F_mesin − F_gesek; percepatan a = ΣF / m (satuan m/s²).',
      'Kinematika GLBB: v(t) = v₀ + a · t (dibatasi v ≥ 0 saat berhenti) dan s(t) = v₀ · t + ½ · a · t².',
      'Hubungan Berat & Massa: w = m · g dengan g = 9,8 m/s².',
      'Rentang Parameter Realistis: m = 750–2.000 kg (F1 ~800 kg, Reli Dakar ~1.800 kg); F_mesin = 1.000–10.000 N; v₀ = 0–30 m/s; f = 0 N (Ideal), 400 N (Aspal F1), 1.800 N (Pasir Dakar).',
    ],
    virtualLabRationale:
      'Dipilih Lab Maya Simulasi Fisika Berbasis HTML5 Canvas (2D interaktif dengan perspektif lintasan & vektor gaya real-time) karena paling sesuai untuk memvisualisasikan perubahan kedudukan, kecepatan, percepatan, serta arah panah gaya dorong vs gaya gesek pada gerak lurus berubah beraturan (GLBB).',
  },

  references: [
    'Kemendikbudristek RI — Buku Ilmu Pengetahuan Alam SMP/MTs Kelas VII (Kurikulum Merdeka, Bab Gerak dan Gaya).',
    'Kemendikbudristek RI — Panduan Guru Ilmu Pengetahuan Alam SMP/MTs Kelas VII (Fase D).',
    'Konsep Dasar Mekanika Klasik (Hukum Gerak Newton & Kinematika 1 Dimensi) sebagai rujukan fisika dasar.',
    'Konteks lintasan terinspirasi dari karakteristik umum sirkuit aspal balap Formula 1 dan lintasan pasir Reli Dakar.',
  ],

  qualityChecklist: [
    { item: 'Konsep, rumus, dan satuan benar untuk jenjang SMP Kelas 7 (Fase D).', status: true },
    { item: 'Arah perubahan simulasi masuk akal (F naik → a naik; m naik → a turun; gesekan pasir memperlambat akselerasi).', status: true },
    { item: 'Asumsi dan keterbatasan simulasi ditampilkan secara eksplisit di Lab Maya.', status: true },
    { item: 'Setiap tahap Misi 0–8 memuat isian yang terhubung ke TP 4.1–4.6.', status: true },
    { item: 'Bahasa komunikatif sesuai usia SMP dan meluruskan miskonsepsi umum.', status: true },
    { item: 'Seluruh isian tersimpan di localStorage dan tercetak lengkap beserta grafik canvas ke PDF.', status: true },
    { item: 'Tampilan responsif mobile-first dengan kontras tinggi dan kontrol ramah sentuh.', status: true },
  ],
};
