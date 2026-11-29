import type { Metadata, Viewport } from "next";
import { display, sans } from "@/lib/fonts";
import { Providers } from "./providers";
import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: "Rerupa",
    template: "%s · Rerupa",
  },
  description: "Mentor melukis seni Nusantara. Ikuti karya tahap demi tahap, dari sketsa sampai detail.",
  // Opt into OS-level text scaling (Dynamic Type / Android font size) where supported.
  other: { "text-scale": "scale" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Draw edge to edge; fixed bars pad themselves with env(safe-area-inset-*).
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-dvh antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
