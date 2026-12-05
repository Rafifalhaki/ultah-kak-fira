# Selamat Ulang Tahun, kaka! ✨ (5 Desember)

Website ucapan ulang tahun interaktif 100% statis yang dirancang sebagai hadiah digital untuk **Zhafirah Chairunnisa** dari **Nawaf**. Siap di-hosting langsung di **GitHub Pages** tanpa build step atau dependensi tambahan.

## Fitur Utama
- **Langit Malam Dreamy**: Latar deep indigo & ungu lavender dengan aurora lembut, bintang berkelip + bintang jatuh (HTML5 Canvas), serta balon pastel melayang (SVG).
- **Layar Pembuka Kotak Kado 3D**: Animasi tutup kado terbuka, kilau cahaya, dan ledakan confetti saat diklik.
- **Musik Music-Box "Selamat Ulang Tahun"**: Disintesis 100% lewat Web Audio API (tanpa file audio), mulai hanya setelah tombol buka kejutan diklik, lengkap dengan tombol mute/unmute melayang.
- **Kue Ulang Tahun Interaktif**: 5 lilin berapi animasi (jumlahnya bisa diubah lewat `config.js`) yang bisa ditiup dengan **klik langsung** maupun **tiupan suara ke mikrofon** (Web Audio API dengan fallback otomatis).
- **Surat dari Nawaf**: Amplop bersegel lilin yang terbuka halus dengan animasi kemunculan per paragraf saat di-scroll.
- **6 Kartu Flip "Doa untukmu"**: Kartu 3D responsif dengan ikon SVG buatan khusus.
- **Easter Egg Rahasia**: Klik ikon hati 5× di bagian penutup untuk memunculkan hujan confetti dan pesan rahasia.

## Cara Mengubah Teks / Jumlah Lilin
Buka [`config.js`](config.js) dan ubah properti di dalam objek `CONFIG` — seperti `candleCount`, `easterEggMessage`, atau teks lainnya.

## Cara Deploy ke GitHub Pages
1. Buat repository baru di GitHub (misalnya `happy-birthday-kaka`).
2. Upload seluruh file (`index.html`, `styles.css`, `config.js`, `audio.js`, `app.js`, `README.md`) ke branch `main`.
3. Buka **Settings → Pages** di repository GitHub.
4. Pada bagian **Build and deployment → Source**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1–2 menit hingga tautan GitHub Pages aktif (HTTPS otomatis aktif sehingga fitur tiup lilin via mikrofon juga berfungsi penuh di browser).
