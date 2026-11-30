import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";
import { HOME_HERO } from "@/lib/home";

export const metadata: Metadata = {
  title: { absolute: "Rerupa · Belajar melukis akrilik dari karya Nusantara" },
  description: HOME_HERO.lead,
  openGraph: {
    title: "Rerupa · Belajar melukis akrilik dari karya Nusantara",
    description: HOME_HERO.lead,
    images: ["/landing/home/mas-pirngadie-sawah-berundak-1600.webp"],
  },
};

// The home page: what Rerupa is, before the museum (docs/superpowers/specs/2026-11-27-landing-page-design.md).
export default function Home() {
  return <HomePage />;
}
