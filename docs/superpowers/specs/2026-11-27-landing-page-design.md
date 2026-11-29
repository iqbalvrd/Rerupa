# Landing page Rerupa (untuk pengguna): desain

Tanggal: 27 Nov 2026 · Pemilik: Xavier · Status: menunggu persetujuan Xavier · Belum di-commit

## 1. Maksud

Halaman depan yang langsung kebaca dalam satu detik: Rerupa itu apa, buat siapa, dan satu tombol untuk mulai. Sekarang `/` langsung membuka museum 3D (±10 detik loading di laptop, lebih lama di HP) tanpa menjelaskan apa-apa. Pengguna baru (pelajar, pelukis pemula, penikmat seni) perlu tahu dulu bahwa Rerupa mengajari melukis karya Nusantara tahap demi tahap, baru masuk ke museum atau latihan.

Pembaca utama: **calon pengguna**, bukan juri. Isi pendek, mengajak latihan, tanpa slide masalah/dampak/angka uji.

## 2. Tujuan, bukan tujuan, anti-tujuan

**Tujuan**
- Layar pertama menjawab: belajar melukis dari karya maestro Indonesia, tahap demi tahap, gratis di browser.
- Satu aksi utama ("Mulai melukis", ke museum 3D) dan satu aksi kedua ("Unggah foto karyamu").
- Nuansa tradisional Indonesia dari aset Rerupa sendiri, warna Rerupa, logo Rerupa.
- Terasa satu badan dengan app: font, warna, frame, dan tampilan latihan sama persis.

**Bukan tujuan**
- Materi untuk juri (masalah, angka uji, rencana dampak). Itu tetap di proposal.
- Mengganti museum 3D. Museum tetap ada, pindah ke `/museum`.
- Akun, harga, blog.

**Anti-tujuan (gagal walau jalan)**
- Kelihatan seperti template SaaS atau "buatan AI": gradien ungu, kartu ikon generik, ornamen batik stok.
- Ornamen tradisional yang ditempel sebagai hiasan tanpa makna, atau motif yang salah konteks.
- Klaim budaya tanpa sumber (aturan PRD tetap berlaku di landing).
- Landing berat dan lambat di HP (kalah dari alasan utama dibuatnya).

## 3. Batasan

- Stack: Next.js 15 App Router di `web/`, TypeScript, CSS Modules. Tidak ada framework baru.
- Taste-skill 2.5.1 (`design-taste-frontend`) dipakai sebagai proses dan pemeriksa. Kit-nya disalin ke `web/public/assets/taste/` dan dimuat sebagai file biasa; komponen React memakai markup dan class kit.
- Gate taste-skill dijalankan ke dev server (`--start http://localhost:3000/`). Jangan `npm run build` saat dev server jalan; pakai `npm run build:check`.
- Bahasa Indonesia, hangat, pendek. Tanpa em dash.
- Tidak commit, push, atau buka PR sampai Xavier minta. Review dilakukan lokal dulu.
- Gambar karya memakai berkas koleksi yang sudah ada. Dua karya berstatus `ebt_pending` (kain Bali, sarung batik) boleh tampil seperti di galeri, dengan atribusi yang sama.

## 4. Pendekatan yang dipertimbangkan

1. **Langsung di Next.js, rute `/` (dipilih Xavier).** Kit taste-skill di `public/assets`, dirakit sebagai komponen React. Satu deploy, font/logo/warna sama dengan app, tombol langsung ke `/museum` dan `/latihan`, cuplikan ruang latihan bisa memakai komponen asli. Kekurangan: gate harus lewat URL dev server.
2. HTML statis murni dari kit di depan app. Semua cek mulus, tapi nav, font, dan tampilan latihan dibuat ulang dan gampang beda dari app.
3. Prototipe HTML dulu lalu dipindah. Arah cepat terlihat, tapi kerja dua kali.

Dipilih no. 1 karena landing harus terasa satu badan dengan app: klik "Mulai melukis" lalu masuk tanpa ganti gaya.

## 5. Keputusan yang sudah diambil

| Hal | Keputusan | Asal |
| --- | --- | --- |
| Pembaca | Calon pengguna | Xavier |
| Arah | Tradisional Indonesia, warna Rerupa, logo Rerupa | Xavier |
| Cara bangun | Next.js, rute `/` | Xavier |
| Review | Lokal dulu, tidak di-push | Xavier |
| Jenis taste-skill | `software` (page-type software, site-kind software, kind software) | usulan Claude |
| Warna | Tidak diundi; `start.mjs brand --page software` dengan warna Rerupa (bawah) | usulan Claude, sesuai permintaan Xavier |
| Rute museum 3D | Pindah dari `/` ke `/museum`; perilaku halaman depan → galeri (pintu putih, preload, `markGalleryEntrance`) tidak berubah karena tidak bergantung pada rute | usulan Claude |
| Tujuan tombol | "Mulai melukis" → `/museum` (jalan masuk 3D, lalu galeri, pilih lukisan, detail → Persiapan → latihan) | Xavier: museum dulu, baru galeri |
| Tombol kedua | "Unggah foto karyamu" → `/unggah` (mode bebas) | usulan Claude |
| Kartu Koleksi | → `/karya/<slug>` langsung (jalan pintas untuk yang sudah tahu mau melukis apa) | usulan Claude |
| Logo di app | Tetap ke `/`, jadi keluar dari galeri membawa ke landing baru | usulan Claude |
| Kabar ke tim | Dibangun lokal dulu; Sheva dan Iqbal dikabari soal `/museum` sebelum apa pun di-push | usulan Claude, sesuai "jangan push dulu" |
| Navy | `#011432` dari logo | usulan Claude |
| Terang/gelap | Terang: latar kertas `#f8f0e0`, teks tinta/navy, aksen emas, satu section pita navy di tengah sebagai kontras. `start.mjs brand --page software --bg "#f8f0e0" --ink "#1f1b17" --accent "#8a6222" --surface "#fffaf0" --muted "#5e554b"` (accent emas tua supaya label lolos 4,5:1; emas `#c99a45` untuk garis dan ornamen) | Xavier (terang), nilai token usulan Claude |

**Warna Rerupa** (dari logo dan modul CSS yang sudah ada)

| Token | Hex | Sumber |
| --- | --- | --- |
| navy (logo) | `#011432` | `public/brand/rerupa-logo.png`; app pakai `#0f1b33` |
| emas | `#c99a45` | detail karya, checkpoint, kartu Cara kerja |
| emas tua | `#8a6222` | kartu Cara kerja (teks emas yang lolos kontras) |
| kertas | `#f8f0e0` | kartu Cara kerja |
| tinta | `#1f1b17` | seluruh app |
| sogan | `#5b3a1e` | kartu Cara kerja |

**Font**: Marcellus (judul), Alegreya Sans (isi), sudah dimuat lewat `next/font` di `app/layout.tsx`. Pasangan font taste-skill tidak dipakai.

**Unsur tradisional yang dipakai** (semuanya sudah ada di repo):
- Motif kawung dan tumpal dari kartu Cara kerja (`components/gallery/how-it-works.*`).
- Bingkai ukir Sheva (`components/gallery/frame-ornament.tsx`) untuk lukisan.
- Lima karya koleksi sebagai "foto asli" halaman.

## 6. Isi halaman (±5 layar di 1440×900)

| # | Section | Satu ide | Visual | Layar |
| --- | --- | --- | --- | --- |
| 1 | Hero | Belajar melukis dari karya maestro Indonesia, tahap demi tahap | Satu lukisan koleksi dalam bingkai Sheva; logo; tombol "Mulai melukis" + "Unggah foto karyamu" | 1 |
| 2 | Cara kerja | Satu lukisan dipecah jadi tahapan yang bisa kamu ikuti di kanvasmu | Cuplikan ruang latihan asli: sketsa → blok warna → detail (data dev mock / fixture) | 1–2 |
| 3 | Koleksi | Pilih dari lima karya, dari Raden Saleh sampai batik pesisir | Lima karya berbingkai, klik langsung ke detail karya | 1 |
| 4 | Kisah | Setiap karya punya cerita, dengan sumber yang jelas | Panel "Kisah di balik karya" dengan label sumber dan label gambar | 1 |
| 5 | Penutup | Pilih lukisan pertamamu | Ajakan besar + tombol; footer dengan pita kawung | 1 |

Fakta keras di layar pertama (wajib taste-skill): pilih satu yang benar, misalnya "5 karya koleksi, ±16 langkah per lukisan" (angka langkah hanya bila tutorial v2 sudah aktif saat rilis; kalau belum, pakai jumlah karya atau "gratis di browser, tanpa unduh").

Taste-skill tetap mengundi: tipe hero (`deal.mjs --type software --has photo,ui`), nav, footer, close, ritme, gaya tombol, dan 1–2 "moment". Hasil undian dicatat di baris 2 rencana dan di komentar atas halaman. Efek shader dan scene besar **tidak** dipakai walau jenisnya software, karena arah tradisional dan kecepatan di HP lebih penting; ini dicatat sebagai waiver dengan alasan.

## 7. Perubahan kode yang tersentuh

- `web/app/page.tsx`: render landing baru.
- `web/app/museum/page.tsx` (baru): render `Landing` 3D yang lama, tanpa perubahan perilaku.
- Tautan logo yang mengarah ke `/` (`app-shell.tsx`, `gallery-room.tsx`, `museum-gallery.tsx`, `account-menu.tsx`) tetap ke `/`, jadi logo membawa ke landing baru. Kode galeri dan state pintu masuk tidak diubah.
- `web/components/home/` (baru): komponen section landing.
- `web/public/assets/taste/` (baru): kit taste-skill yang dipakai saja.
- `.taste-skill/` di root `web/`: riwayat undian dan gate (masuk `.gitignore`).

## 8. Diserahkan ke pembangun

- Teks persis tiap section (ditulis dulu lewat lapisan copy taste-skill, lalu ditinjau Xavier).
- Lukisan mana untuk hero (usulan: Sawah Berundak, sesuai `howtoSample`).
- Detail animasi masuk hero dan hover, mengikuti lapisan motion kit dan `prefers-reduced-motion`.
- Cara menampilkan cuplikan latihan tanpa API (fixture statis vs komponen `StageCanvas` dengan data mock).

## 9. Risiko

- **Keputusan tim:** `LANDING_SPEC.md` menjadikan museum 3D sebagai pintu masuk app. Memindahnya ke `/museum` perlu dikabari ke Sheva dan Iqbal.
- **Aturan taste-skill vs Rerupa:** beberapa cek (efek per jenis, foto orang sungguhan) mungkin gagal karena arah kita sengaja beda. Diselesaikan dengan waiver beralasan, bukan mengakali cek.
- **Gate di Next.js:** dev server harus jalan saat gate; gate juga jalan otomatis saat Claude berhenti di proyek yang punya `.taste-skill`.
