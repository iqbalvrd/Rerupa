// Everything the home page says and links to, in one place (docs/landing/copy.md is the reviewed
// draft). Static on purpose: the home page never calls the API, so it stands when the API is down.
// Titles, artists and claims are copied from content/artworks/<slug>/meta.json (lib/home.test.ts
// checks them); pictures are made by scripts/build-landing-assets.mjs.

export type HomeLink = { label: string; href: string };

export type HomeArtwork = {
  slug: string;
  title: string;
  /** The artist, or the tradition when the maker is unknown. */
  artist: string;
  image: string;
  imageLarge: string;
  width: number;
  height: number;
};

export type HomeClaim = { text: string; type: "fakta"; sourceUrl: string; sourceTitle: string };

export type HomeStep = { key: "sketsa" | "blok" | "detail"; title: string; body: string; image: string; alt: string };

export type HomePerson = { name: string; role: string; initial: string };

const DIR = "/landing/home";
const art = (slug: string, title: string, artist: string, width: number, height: number): HomeArtwork => ({
  slug,
  title,
  artist,
  image: `${DIR}/${slug}-800.webp`,
  imageLarge: `${DIR}/${slug}-1600.webp`,
  width,
  height,
});

export const HOME_ACTIONS: { primary: HomeLink } = {
  primary: { label: "Mulai melukis", href: "/museum" },
};

export const HOME_HERO = {
  title: "Belajar melukis akrilik dari 5 karya Nusantara",
  lead: "Pilih satu lukisan, dari Raden Saleh sampai batik pesisir. Rerupa memecahnya jadi langkah sketsa, campuran warna, dan detail yang kamu ikuti di kertasmu sendiri.",
};

export const HOME_HERO_SLUG = "mas-pirngadie-sawah-berundak";

export const HOME_ARTWORKS: HomeArtwork[] = [
  art("mas-pirngadie-sawah-berundak", "Sawah Berundak", "Mas Pirngadie", 1600, 1134),
  art("raden-saleh-penangkapan-diponegoro", "Penangkapan Pangeran Diponegoro", "Raden Saleh", 1600, 1007),
  art("raden-saleh-perburuan-singa", "Perburuan Singa (The Lion Hunt)", "Raden Saleh", 1600, 977),
  art("lukisan-kain-bali-goteborg", "Lukisan pada Kain dari Bali", "Lukisan wayang Bali", 1600, 942),
  art("batik-sarung-buketan-cooper-hewitt", "Sarung Batik Motif Buketan", "Batik pesisir", 1600, 1199),
];

export const HOME_STEPS_HEAD = {
  title: "Langkah melukis dari sketsa sampai detail",
  lead: "Setiap langkah menunjukkan bagian yang dikerjakan, alatnya, dan patokan kapan langkah itu selesai.",
};

export const HOME_STEPS: HomeStep[] = [
  {
    key: "sketsa",
    title: "Gambar sketsa di atas grid",
    body: "Garis besar dulu, kontur belakangan. Grid di layar sama dengan grid yang kamu tarik di kertas.",
    image: `${DIR}/step-sketsa.webp`,
    alt: "Garis sketsa Sawah Berundak: punggung bukit dan petak sawah",
  },
  {
    key: "blok",
    title: "Campur warna dari catmu",
    body: "Rerupa memberi perkiraan campuran dari palet yang kamu pilih. Coba sedikit dulu di kertas lain.",
    image: `${DIR}/step-blok.webp`,
    alt: "Sawah Berundak sebagai bidang warna datar: langit, bukit, dan petak sawah",
  },
  {
    key: "detail",
    title: "Foto progres, terima saran",
    body: "Setelah sketsa dan setelah bidang warna, potret kertasmu. Rerupa memberi paling banyak dua saran.",
    image: `${DIR}/step-detail.webp`,
    alt: "Sawah Berundak karya Mas Pirngadie, lengkap dengan detail petak sawah",
  },
];

export const HOME_COLLECTION_HEAD = {
  title: "Lima karya di koleksi Rerupa",
  lead: "Lukisan dan kain dari museum dan arsip terbuka. Semuanya menunggu di ruang galeri museum.",
};

const PIRNGADIE_WIKI = "https://id.wikipedia.org/wiki/Pirngadie";
const SAWAH_COMMONS =
  "https://commons.wikimedia.org/wiki/File:Mas_Pirngadi_-_,_A_landscape_with_terraced_paddy_fields,_signed_and_dated_%27M_Pirngadie_1931%27_(lower_left),_oil_on_canvas,_47x65_cm.jpg";

export const HOME_STORY = {
  slug: HOME_HERO_SLUG,
  title: "Cerita karya, lengkap dengan sumbernya",
  lead: "Sebelum melukis, kenali pembuatnya dan apa yang digambarkan. Fakta selalu bertaut ke sumber; dugaan diberi label Perkiraan.",
  panels: [
    {
      image: `${DIR}/story-1.webp`,
      alt: "Potongan Sawah Berundak: langit dan punggung bukit",
      label: "Potongan karya asli" as const,
      claim: {
        text: "Mas Pirngadie lahir di Purbalingga, Jawa Tengah, pada 1875.",
        type: "fakta" as const,
        sourceUrl: PIRNGADIE_WIKI,
        sourceTitle: "Wikipedia bahasa Indonesia",
      },
    },
    {
      image: `${DIR}/story-2.webp`,
      alt: "Potongan Sawah Berundak: petak sawah bertingkat di lereng",
      label: "Potongan karya asli" as const,
      claim: {
        text: "Ia melukis Sawah Berundak dengan cat minyak dan menandatanganinya pada 1931.",
        type: "fakta" as const,
        sourceUrl: SAWAH_COMMONS,
        sourceTitle: "Wikimedia Commons",
      },
    },
    {
      image: `${DIR}/story-3.webp`,
      alt: "Potongan Sawah Berundak: pematang di bagian bawah lukisan",
      label: "Potongan karya asli" as const,
      claim: {
        text: "Pada 1928 ia bekerja di Bataviaasch Genootschap, lembaga yang kini menjadi Museum Nasional Indonesia.",
        type: "fakta" as const,
        sourceUrl: PIRNGADIE_WIKI,
        sourceTitle: "Wikipedia bahasa Indonesia",
      },
    },
  ],
};

export const HOME_TEAM_HEAD = {
  title: "Tim di balik Rerupa",
  lead: "Tiga orang membangun Rerupa untuk BUDAYA GO 2026, dari kurasi karya sampai kode.",
};

export const HOME_TEAM: HomePerson[] = [
  { name: "Xavier", role: "Aplikasi web, museum dan galeri 3D, ruang latihan", initial: "X" },
  { name: "Iqbal", role: "Backend, pengolahan gambar, campuran warna, cerita karya", initial: "I" },
  { name: "Sheva", role: "Kurasi karya dan lisensi, bingkai ukir, aset museum", initial: "S" },
];

export const HOME_CLOSE = {
  title: "Pilih lukisan pertamamu",
  line: "Siapkan cat akrilik, kuas, dan kertas A4. Langkah-langkahnya ada di Rerupa.",
  footer: "Rerupa, panduan melukis karya Nusantara.",
  credits: "Gambar karya via Wikimedia Commons, Cooper Hewitt, dan Världskulturmuseerna",
};
