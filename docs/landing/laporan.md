# Laporan landing page (lokal, belum di-commit)

GATE: OPEN 7 (rounds used up). Sesudah ronde terakhir, tabrakan teks di section Tim (390 dan 320) sudah diperbaiki dan dicek manual.

## Hasil undian taste-skill

- Jenis: software · hero: product (lukisan dalam bingkai Sheva) · moment: pinned-chapters di Cara kerja
- nav-centre · footer-statement · close-word · tombol solid
- Ritme: dark-band (pita navy di Koleksi), mengganti undian surface-pairs sesuai spec
- Warna: Rerupa sendiri lewat `start.mjs brand` (kertas `#f8f0e0`, tinta `#1f1b17`, emas tua `#8a6222`, navy `#011432`, emas `#c99a45`)
- Font: Marcellus (judul), Alegreya Sans (isi), sama dengan app
- Efek shader/WebGL: tidak ada (moment liquid-hover ditolak, diundi ulang)

Voice: guru melukis yang sabar, "kamu" untuk pengguna, Rerupa sebagai subjek. copy-lint: 0 FAIL, 0 WARN.

## Waiver (5)

| Cek | Target | Alasan |
| --- | --- | --- |
| no-visual | section#tim | Foto tim belum ada; potret stok/gambar dilarang. Inisial emas sementara |
| copy-headings | judul langkah | Copy berbahasa Indonesia; daftar kata benda pemeriksa berbahasa Inggris |
| container-edges | label "Potongan karya asli" | Label gambar wajib (aturan budaya PRD), duduk di sudut gambar |
| container-edges | bingkai hero | Lukisan berbingkai menjaga rasionya; tinggi panggung menentukan lebarnya |
| hero-lines | h1 | Pemeriksa mengisi h1 sampai 46 karakter; h1 asli muat di 390 |

## FAIL terbuka (dari gate terakhir)

- overlap-text / collide Tim di 390 dan 320: **sudah diperbaiki sesudah gate** (baris per orang).
- empty-area Tim di 390: kemungkinan ikut beres dengan perbaikan di atas (belum dicek ulang oleh gate karena ronde habis).
- section-gaps koleksi/kisah dan kisah/tim di 390: section dibuat dua layar penuh di HP supaya section berikutnya tidak mengintip; ruang kosong di bawahnya tersisa.
- neighbour #cara-kerja di 390: section pinned-chapters (diam di HP) masih memperlihatkan 116 px awal Koleksi.

## Performa (perf.mjs, dev server)

- LCP 80 ms (relatif, CPU), blocking 0 ms, tanpa WebGL, gambar 1,1 MB, 13 berkas.
- FAIL "JS parsed 3,7 MB": mode dev, bukan build produksi (build: `/` 121 kB first load).
- FAIL "font files 7": Alegreya Sans 3 berat + italic dan Marcellus, sama dengan app.
- Logo nav diganti versi 64 px.

## Yang masih pengganti sementara

- **Gambar tahapan Cara kerja** (`public/landing/home/step-*.webp`): dibuat dari lukisan oleh skrip (garis Sobel, warna posterize). Ganti dengan tangkapan layar ruang latihan asli Sawah Berundak (sketsa, bidang warna, detail).
- **Foto tim**: inisial emas di lingkaran. Kirim foto setengah badan berlatar polos, bentuk sama, lalu ganti di `components/home/home-page.tsx`.

## Draf WA untuk Sheva dan Iqbal

> Guys, gua lagi bikin landing page baru buat `/` (lokal dulu, belum di-push). Isinya: Rerupa itu apa, cara kerja, 5 karya, kisah karya, sama section tim kita bertiga. Museum 3D yang sekarang di `/` pindah ke `/museum`, dan tombol "Mulai melukis" di landing ngarah ke sana, jadi jalan masuk ke galeri tetap sama. Kalau ada yang keberatan museum-nya pindah, kabarin sebelum gua push ya. Sekalian minta foto kalian (setengah badan, latar polos) buat section tim.
