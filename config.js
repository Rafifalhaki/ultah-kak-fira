/**
 * ============================================================
 * CONFIG — Pengaturan Utama Website Ulang Tahun
 * Edit teks, jumlah lilin, atau pesan rahasia di file ini.
 * ============================================================
 */
const CONFIG = {
  // Data Personal (Catatan: jangan tampilkan umur di mana pun)
  recipientFullName: "Zhafirah Chairunnisa",
  recipientNickname: "kaka",
  senderName: "Nawaf",
  birthDateLabel: "5 Desember • Hari Spesial",

  // Pengaturan Kue & Lilin (bisa diubah sesuai keinginan, default 5)
  candleCount: 5,

  // Layar Pembuka
  openingEyebrow: "5 Desember • Hari Spesial",
  openingTitle: "Ada sesuatu kecil untukmu hari ini",
  openingSubtitle: "Sentuh kotaknya dan nyalakan suaramu ya ✨",
  openingButtonText: "Buka Kejutan 🎁",

  // Hero Section
  heroTitle: "Selamat Ulang Tahun, kaka! 🎂",
  heroSubtitle:
    "Hari ini, 5 Desember, adalah harimu. Dunia sedikit lebih indah karena ada kamu.",

  // Interaksi Kue
  cakeHeading: "Buat Permohonan & Tiup Lilinnya",
  cakeSubheading:
    "Pejamkan mata sebentar, simpan satu doa terbaikmu, lalu klik setiap lilin — atau tiup langsung lewat mikrofon.",
  allCandlesOutText: "Semoga semua harapanmu terkabul ✨",
  allCandlesOutSubtext:
    "Langit malam ikut mengaminkan doa-doa baikmu hari ini.",

  // Surat dari Nawaf
  letterSectionLabel: "Sepucuk Surat",
  letterHeading: "Dari Nawaf, untuk kaka",
  letterGreeting: "Hai Kak,",
  letterParagraphs: [
    "Selamat ulang tahun, Kaka. Di hari yang istimewa ini, izinkan aku menitipkan doa-doa terbaik untuk kaka. Semoga di usia yang baru ini, tubuh kaka selalu dalam sehat, hati kaka teduh seperti langit selepas hujan, dan setiap urusan kuliah serta cita-cita yang kaka rajut dimudahkan langkahnya.",
    "Aku bersyukur, kita bisa kembali duduk di meja obrolan yang sama, bertukar cerita dan pikiran tanpa ada canggung yang menyela. Pernah ada jarak di antara kita, tapi seperti air yang menemukan jalannya, perlahan semuanya mengalir lagi. Terima kasih sudah menjaga pertemanan ini dengan baik, Kak. Itu berarti lebih dari yang bisa aku tulis di sini.",
    "Teruslah melangkah mengejar mimpi-mimpi kaka, sebab langkah kaka selalu punya cahaya sendiri. Dan jika suatu hari lelah datang menghampiri, berhentilah sejenak, ya. Tak apa beristirahat, karena perjalanan yang baik tak harus selalu terburu-buru. Semoga tahun ini membawa lebih banyak kebaikan, mempertemukan kaka dengan orang-orang yang tulus mendukung, dan semoga apa pun yang diam-diam kaka semogakan perlahan menjadi nyata.",
    "Sekali lagi, barakallah fii umrik, Kak. Semoga hari-hari kaka ke depan seindah doa yang aku titipkan hari ini. Sukses selalu untuk semuanya."
  ],
  letterSignOff: "Dari temanmu,",
  letterSignature: "Nawaf",

  // 6 Kartu Flip "Doa untukmu"
  wishesSectionLabel: "Doa Untukmu",
  wishesHeading: "Enam Harapan Kecil di Hari Lahirmu",
  wishesSubheading: "Ketuk setiap kartu untuk membuka doa di baliknya.",
  wishes: [
    {
      id: "kebahagiaan",
      title: "Kebahagiaan",
      icon: "sparkle-smile",
      message: "Semoga tawamu selalu datang dengan mudah dan sering."
    },
    {
      id: "kesehatan",
      title: "Kesehatan",
      icon: "heart-shield",
      message: "Semoga tubuh dan hatimu selalu kuat dan sehat."
    },
    {
      id: "mimpi",
      title: "Mimpi",
      icon: "shooting-star",
      message:
        "Semoga setiap cita-cita yang kamu jaga pelan-pelan menjadi nyata."
    },
    {
      id: "rezeki",
      title: "Rezeki",
      icon: "clover-star",
      message: "Semoga rezekimu lancar dan selalu cukup, bahkan lebih."
    },
    {
      id: "pertemanan",
      title: "Pertemanan",
      icon: "constellation",
      message: "Semoga kamu selalu dikelilingi orang-orang yang tulus."
    },
    {
      id: "ketenangan",
      title: "Ketenangan",
      icon: "crescent-calm",
      message: "Semoga hatimu selalu damai, apa pun yang terjadi."
    }
  ],

  // Penutup
  closingMessage:
    "Terima kasih sudah jadi kamu, Zhafirah. Sekali lagi, selamat ulang tahun! 🎉",
  closingSignature: "— Nawaf",

  // Easter Egg (klik ikon hati 5x)
  easterEggClicks: 5,
  easterEggMessage: "Psst... traktirannya jangan lupa ya 😆",
  easterEggSubtext: "Kue ulang tahun atau kopi juga boleh kok, kak ☕✨",

  // Pengaturan Musik Music-Box (Web Audio API)
  music: {
    masterVolume: 0.34,
    bpm: 96,
    loopDelayMs: 2200
  }
};
