# Landing page Rerupa: rencana kerja

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Landing page terang untuk calon pengguna di `/`, bernuansa tradisional Indonesia dengan warna dan logo Rerupa; museum 3D pindah ke `/museum`.

**Architecture:** Halaman server component di `web/app/page.tsx` yang merakit lima section dari `web/components/home/`. Semua isi (teks, tautan, karya, contoh kisah) ada di satu modul data `web/lib/home.ts` yang diuji Vitest; gambar statis dibuat sekali oleh skrip sharp ke `web/public/landing/home/`. Taste-skill 2.5.1 dipakai untuk copy, undian tata letak, dan gate di dev server.

**Tech Stack:** Next.js 15 App Router, TypeScript, CSS Modules, Vitest (lingkungan node), sharp, taste-skill (`~/.claude/skills/design-taste-frontend`, disebut `<skill>`).

**Spec:** `docs/superpowers/specs/2026-11-27-landing-page-design.md`

## Global Constraints

- **Tanpa commit, push, atau PR.** Xavier review lokal dulu. Langkah "commit" diganti "checkpoint" (`npm run check` lulus). Kerja di branch lokal `feat/web-landing` dari `origin/main`.
- Jangan `npm run build` saat dev server jalan; pakai `npm run build:check`.
- Bahasa Indonesia, hangat, pendek. **Tanpa em dash** di UI dan dokumen.
- Warna: latar kertas `#f8f0e0`, permukaan `#fffaf0`, tinta `#1f1b17`, teks lembut `#5e554b`, aksen emas tua `#8a6222` (label/tombol), emas `#c99a45` (garis, ornamen saja), navy `#011432` (satu pita), sogan `#5b3a1e`.
- Font: Marcellus (judul, `--font-display`), Alegreya Sans (isi, `--font-body`) dari `app/layout.tsx`. Pasangan font taste-skill tidak dipakai.
- Halaman selalu terang (`color-scheme: light`), apa pun setelan OS.
- Tanpa efek shader, WebGL, atau scene di landing (waiver beralasan di `.taste-skill/waivers.json`).
- Tombol utama "Mulai melukis" → `/museum`; tombol kedua "Unggah foto karyamu" → `/unggah`; kartu koleksi → `/karya/<slug>`.
- Klaim budaya hanya yang ada di `content/artworks/<slug>/meta.json`, tipe fakta selalu dengan tautan sumber.
- Jangan print atau commit `api/.env*`, `web/.env.local`.

## Review Focus

1. **Gerak dikurangi** (`prefers-reduced-motion: reduce`): hero dan semua animasi diam, tidak ada konten yang tetap tersembunyi. Tes: Task 6 langkah 5 (consistency `reduced-motion`, `hidden-content`).
2. **HP 320 px:** tidak ada scroll ke samping, tombol ≥44 px. Tes: gate di Task 7 (`off-viewport`, `tap-size`).
3. **OS mode gelap:** halaman tetap terang dan kontras benar. Tes: Task 6 langkah 5, cek manual dengan `resize_window colorScheme: dark`.
4. **Tanpa API / API mati:** landing tetap utuh karena tidak memanggil API sama sekali. Tes: Task 3 (`home.test.ts` memastikan modul data tidak mengimpor `lib/api`), dan Task 7 dengan `NEXT_PUBLIC_API_URL` kosong.
5. **Keluar dari galeri:** logo di galeri membawa ke `/` (landing baru), dan "Mulai melukis" dari landing masih memicu jalan masuk 3D yang sama di `/museum`. Tes: Task 1 langkah 4 (cek di browser).

---

### Task 1: Branch dan pindah museum 3D ke `/museum`

**Files:**
- Create: `web/app/museum/page.tsx`
- Modify: `web/app/page.tsx`

**Interfaces:**
- Produces: rute `/museum` merender `Landing` dari `components/landing/landing` tanpa perubahan; `/` sementara merender `<main>` kosong sampai Task 6.

- [ ] **Step 1: Buat branch lokal**

Run: `git fetch origin && git switch -c feat/web-landing origin/main`
Expected: `Switched to a new branch 'feat/web-landing'`. Folder untracked yang ada (`.impeccable/`, `KONTEKS_LOMBA_RERUPA.md`, `docs/screenshots/`, `docs/superpowers/`) ikut, tidak apa.

- [ ] **Step 2: Buat `web/app/museum/page.tsx`**

Isi dan komentar sama dengan `app/page.tsx` sekarang (render `<Landing />`), plus `export const metadata = { title: "Museum · Rerupa" }`.

- [ ] **Step 3: Ganti `web/app/page.tsx` dengan placeholder** `export default function Home() { return <main />; }` (diganti di Task 6).

- [ ] **Step 4: Cek di browser**

Jalankan dev server (`npm run dev` di `web/`, port 3000). Buka `/museum`: halaman depan 3D muncul, ketuk, berjalan ke pintu, cahaya putih, masuk `/galeri`, aula muncul tanpa layar kosong lebih dari 1 detik setelah putih. Klik logo di galeri → ke `/`.

- [ ] **Step 5: Checkpoint**

Run: `cd web && npm run check`
Expected: lint, typecheck, test lulus.

### Task 2: Copy dan undian taste-skill

**Files:**
- Create: `docs/landing/copy.md` (draf copy, dilint)
- Create: `web/.taste-skill/` (riwayat undian dan gate; tambahkan `/.taste-skill/` ke `web/.gitignore`)
- Modify: `web/.gitignore`

**Interfaces:**
- Produces: `docs/landing/copy.md` dengan bagian `## hero`, `## cara-kerja`, `## koleksi`, `## kisah`, `## penutup`, masing-masing berisi `h1`/`h2`, paragraf, label tombol. Baris 1 dokumen: `kind: software`. Baris 2: hasil undian (hero, nav, footer, close, ritme, tombol, mark, moment) dan alasan palet.

- [ ] **Step 1: Baca referensi wajib**

Baca penuh: `<skill>/references/copy.md`, `copy-voice.md`, `system.md`, `layout-v4.md`, `sections.md`, `moments.md`.

- [ ] **Step 2: Pasang gate** (dari `web/`, dev server jalan)

Run: `node <skill>/scripts/gate.mjs --start http://localhost:3000/ --kind software --category "kursus melukis karya Nusantara" --primary "Mulai melukis"`
Expected: gate menulis `.taste-skill/build.json`.

- [ ] **Step 3: Undi**

Run dari `web/`:
`node <skill>/assets/layout/deal.mjs --type software --has photo,ui --history .taste-skill/layout-history.json`,
`node <skill>/scripts/moments.mjs pick --page software --count 1 --fits section,statement --photo --history .taste-skill/history.json`,
lalu one-liner daftar software di SKILL.md §4 (nav, footer, close, ritme, tombol, mark).
Palet tidak diundi: `node <skill>/scripts/start.mjs brand --page software --bg "#f8f0e0" --ink "#1f1b17" --accent "#8a6222" --surface "#fffaf0" --muted "#5e554b" --type <pairing pertama dari start.mjs types --page software> --radius soft` hanya untuk mengambil token radius/ruang; warna dan font tetap dari Global Constraints. Tolak hasil undian yang butuh efek atau ground gelap (undi ulang, catat).

- [ ] **Step 4: Tulis copy** di `docs/landing/copy.md` sesuai `copy-voice.md` (fact sheet dari `content/artworks/*/meta.json` dan `KONTEKS_LOMBA_RERUPA.md`). H1 menyebut kategori dan pembacanya. Fakta keras layar pertama: "5 karya koleksi" atau "gratis di browser, tanpa unduh" (bukan jumlah langkah selama tutorial v2 belum aktif). Tombol: "Mulai melukis", "Unggah foto karyamu".

- [ ] **Step 5: Lint copy**

Run: `node <skill>/scripts/copy-lint.mjs ../docs/landing/copy.md --kind software`
Expected: tanpa FAIL; setiap WARN yang dipertahankan diberi alasan di bawah dokumen.

- [ ] **Step 6: Checkpoint review Xavier** — kirim `docs/landing/copy.md` ke Xavier, tunggu oke sebelum Task 6.

### Task 3: Modul data landing

**Files:**
- Create: `web/lib/home.ts`
- Test: `web/lib/home.test.ts`

**Interfaces:**
- Consumes: teks final dari `docs/landing/copy.md` (Task 2).
- Produces:
  ```ts
  export type HomeLink = { label: string; href: string };
  export type HomeArtwork = { slug: string; title: string; artist: string; image: string; width: number; height: number };
  export type HomeClaim = { text: string; type: "fakta" | "perkiraan"; sourceUrl: string | null; sourceTitle: string | null };
  export const HOME_ACTIONS: { primary: HomeLink; secondary: HomeLink };
  export const HOME_ARTWORKS: HomeArtwork[];          // 5 karya, urutan tampil
  export const HOME_HERO_SLUG = "mas-pirngadie-sawah-berundak";
  export const HOME_STORY: { slug: string; panels: { image: string; label: "Potongan karya asli"; narration: string }[]; claims: HomeClaim[] };
  export const HOME_STEPS: { key: "sketsa" | "blok" | "detail"; title: string; image: string }[];
  ```
  `image` adalah path publik di bawah `/landing/home/` (dibuat Task 4).

- [ ] **Step 1: Tulis tes gagal** `web/lib/home.test.ts`:
  - `HOME_ACTIONS.primary` sama dengan `{ label: "Mulai melukis", href: "/museum" }`; `secondary.href === "/unggah"`.
  - `HOME_ARTWORKS` panjangnya 5 dan setiap `slug` punya folder `../content/artworks/<slug>/meta.json` yang judul dan senimannya sama (baca dengan `node:fs`).
  - `HOME_ARTWORKS` memuat `HOME_HERO_SLUG`.
  - Setiap `HOME_STORY.claims` bertipe `"fakta"` punya `sourceUrl` yang juga muncul di `sources[].url` meta.json karya `HOME_STORY.slug`.
  - Setiap panel `HOME_STORY` berlabel `"Potongan karya asli"`.
  - Tidak ada string di modul yang mengandung `—` (em dash).
  - Isi berkas `lib/home.ts` tidak mengandung `from "@/lib/api"` (landing tidak memanggil API).

- [ ] **Step 2: Jalankan, pastikan gagal** — `cd web && npx vitest run lib/home.test.ts` → FAIL (modul belum ada).

- [ ] **Step 3: Tulis `web/lib/home.ts`** dengan konstanta di atas; judul/seniman disalin dari meta.json, klaim kisah dari `sources[].claim_note` karya hero.

- [ ] **Step 4: Jalankan, pastikan lulus** — perintah sama → PASS.

- [ ] **Step 5: Checkpoint** — `npm run check` lulus.

### Task 4: Gambar statis landing

**Files:**
- Create: `web/scripts/build-landing-assets.mjs`
- Create (output, di-track): `web/public/landing/home/*.webp`
- Modify: `web/package.json` (script `"landing:assets": "node scripts/build-landing-assets.mjs"`)

**Interfaces:**
- Consumes: `content/artworks/<slug>/image.jpg`; daftar slug dan path dari `HOME_ARTWORKS`, `HOME_STORY`, `HOME_STEPS` (skrip membaca daftar slug sendiri, sama dengan `lib/home.ts`).
- Produces: untuk tiap karya `<slug>-800.webp` dan `<slug>-1600.webp` (lebar, kualitas 78); potongan kisah `story-<n>.webp` (3 potongan dari karya hero, 900 px); tahapan `step-sketsa.webp`, `step-blok.webp`, `step-detail.webp` dari karya hero.

- [ ] **Step 1: Tulis skrip.** Tahapan dibuat dengan sharp sebagai **pengganti sementara** (dicatat di laporan sebagai stand-in sampai tangkapan layar ruang latihan asli tersedia): sketsa = greyscale → `convolve` Laplacian 3×3 → `negate` → `threshold(200)`; blok = `resize` ke 1/24 lebar lalu kembali dengan `kernel: "nearest"`; detail = gambar asli.

- [ ] **Step 2: Jalankan** `cd web && npm run landing:assets`
Expected: 16 berkas di `public/landing/home/`, total < 1,5 MB, tiap `-1600` < 250 KB (cek `du -ch public/landing/home/*.webp`).

- [ ] **Step 3: Checkpoint** — `npm run check` lulus.

### Task 5: Kit taste-skill dan token halaman

**Files:**
- Create: `web/public/assets/taste/` (salinan `<skill>/assets/system.css`, `system.js`, `assets/motion/*` yang dipakai, dan `icons/` hasil `icons.mjs` bila ada ikon)
- Create: `web/components/home/home.module.css` (token `.page` dan pola motif)
- Create: `web/components/home/motifs.tsx`

**Interfaces:**
- Produces:
  - `home.module.css` kelas `.page` yang mendefinisikan `--paper --surface --ink --ink-soft --accent --gold --navy --sogan` sesuai Global Constraints, `color-scheme: light`, `background: var(--paper)`, font dari `--font-display`/`--font-body`.
  - `motifs.tsx`: `export function KawungBand({ className }: { className?: string })` dan `export function TumpalRow({ className }: { className?: string })`, keduanya SVG `aria-hidden`, pola sama dengan `components/gallery/how-it-works.module.css` (`.kawung`, `.tumpal`), warna `--gold`.
  - Halaman memuat `/assets/taste/system.css` dan `system.js` (`<link>` dan `<Script strategy="afterInteractive">` di `app/page.tsx`) dan atribut `data-type="software" data-radius="soft" data-buttons=<undian> data-motion` pada wrapper; `<meta name="page-type" content="software">` dan `<meta name="site-kind" content="software">` lewat `metadata.other`.

- [ ] **Step 1: Salin kit** yang disebut SKILL.md §4 langkah 0 ke `web/public/assets/taste/`. Jangan edit berkas kit.
- [ ] **Step 2: Tulis `home.module.css` dan `motifs.tsx`.**
- [ ] **Step 3: Checkpoint** — `npm run check` lulus.

### Task 6: Lima section dan halaman `/`

**Files:**
- Create: `web/components/home/home-page.tsx`, `hero.tsx`, `steps.tsx`, `collection.tsx`, `story.tsx`, `close.tsx` (footer di dalam `close.tsx`)
- Modify: `web/app/page.tsx`

**Interfaces:**
- Consumes: semua ekspor `lib/home.ts` (Task 3), gambar Task 4, `KawungBand`/`TumpalRow` dan `home.module.css` (Task 5), `FrameOrnament` dari `components/gallery/frame-ornament.tsx`, `Logo` dari `components/brand/logo.tsx`.
- Produces: `export function HomePage()` (server component) dirender `app/page.tsx`; metadata `title: "Rerupa · Belajar melukis karya Nusantara"`, description dari copy hero, `openGraph.images: ["/landing/home/<hero>-1600.webp"]`.

- [ ] **Step 1: Hero** (`hero.tsx`): markup dari `<skill>/assets/layout/hero-<id hasil undian>.html` bagian `<section class="hero …" data-enter>` saja; lukisan hero dalam bingkai `FrameOrnament`; tombol primer dan sekunder dari `HOME_ACTIONS` sebagai `<Link>`; satu fakta keras dari copy.
- [ ] **Step 2: Cara kerja** (`steps.tsx`): tiga gambar `HOME_STEPS` berurutan, judul tiap tahap dari copy. Section ini memegang moment hasil undian (Task 2), dipasang persis menurut `moments.md`.
- [ ] **Step 3: Koleksi** (`collection.tsx`, pita navy `--navy`, teks kertas): lima kartu `<Link href={`/karya/${slug}`}>` berbingkai, `<img>` biasa dengan `srcSet` 800/1600 dan `loading="lazy"`, judul dan seniman di bawah setiap kartu sebagai nama tautan (bukan caption penjelas).
- [ ] **Step 4: Kisah** (`story.tsx`) dan **Penutup** (`close.tsx`): panel `HOME_STORY` dengan label "Potongan karya asli" di tiap panel, klaim fakta dengan tautan sumber; penutup mengulang `HOME_ACTIONS.primary`; footer dengan `KawungBand` dan satu baris kredit gambar (Wikimedia Commons, Cooper Hewitt, Museum Göteborg sesuai meta.json).
- [ ] **Step 5: Cek cepat taste-skill** (dari `web/`, dev server jalan):
Run: `node <skill>/scripts/consistency.mjs http://localhost:3000/ --quick --widths 1440,390 --profile .taste-skill/chrome-check --page software --category "kursus melukis karya Nusantara" --primary "Mulai melukis"`
Expected: tanpa FAIL pada `reduced-motion`, `hidden-content`, `text-contrast`, `hero-screen`, `fold-action`. Lalu cek manual di browser pane dengan `colorScheme: dark`: halaman tetap terang.
- [ ] **Step 6: Checkpoint** — `npm run check` lulus.

### Task 7: Gate, perf, dan laporan

**Files:**
- Create: `web/.taste-skill/waivers.json` (hanya untuk FAIL yang memang disengaja)
- Create: `docs/landing/laporan.md`

- [ ] **Step 1: Cek penuh** (dari `web/`, dev server jalan), satu per satu, timeout 10 menit:
  `copy-lint.mjs`, `consistency.mjs --widths 1440,1024,820,768,390`, `assets/layout/check.mjs --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots ../docs/landing/shots`, `shoot.mjs` di 1440/1024/820/768/390, `perf.mjs`. Semua dengan `--profile .taste-skill/chrome-check`, URL `http://localhost:3000/`.
- [ ] **Step 2: Perbaiki** setiap FAIL; yang disengaja (efek per jenis, foto orang) masuk `waivers.json` dengan alasan dari spec.
- [ ] **Step 3: Gate** — `node <skill>/scripts/gate.mjs http://localhost:3000/` sampai baris terakhir `GATE: PASS` atau `GATE: OPEN`, maksimal 3 ronde.
- [ ] **Step 4: Tanpa API** — restart dev server dengan `NEXT_PUBLIC_API_URL=` kosong; `/` tetap utuh tanpa error console.
- [ ] **Step 5: Build** — hentikan dev server, `npm run build:check` lulus.
- [ ] **Step 6: Laporan** `docs/landing/laporan.md` sesuai SKILL.md §4 langkah 7 (baris GATE, waiver, hasil undian, stand-in tahapan, kredit), plus draf pesan WA untuk Sheva dan Iqbal soal `/museum`. Kirim ke Xavier; **tidak commit**.
