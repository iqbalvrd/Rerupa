import type { Metadata } from "next";
import { Landing } from "@/components/landing/landing";

export const metadata: Metadata = { title: "Museum" };

// The museum entrance (LANDING_SPEC.md): front yard of Gedung Gajah, tap to walk in to the gallery.
// Moved here from "/" so the new home page can explain Rerupa first.
export default function MuseumPage() {
  return <Landing />;
}
