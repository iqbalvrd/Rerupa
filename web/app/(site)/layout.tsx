import type { Metadata, Viewport } from "next";
import { KitScripts } from "@/components/home/kit-scripts";
import { heading, sans } from "@/lib/fonts";

// Root layout of the home page only (route group "(site)"). It loads the taste-skill kit
// (public/assets/taste) as plain files, which owns <html>, the body and global resets. The app keeps
// its own root layout in "(app)"; crossing between the two is a full page load, so the kit never
// leaks into the app and Tailwind never leaks in here.
// Spec: docs/superpowers/specs/2026-11-27-landing-page-design.md

const KIT = "/assets/taste";
const KIT_SCRIPTS = ["system.js", "motion/motion.js", "layout/layout.js"];

// Rerupa's colours through the kit's tokens (start.mjs brand, then the inverse ground set to the
// logo navy with gold); faces are the app's own (Marcellus, Alegreya Sans).
const TOKENS = `:root {
  --p-bg: #f8f0e0; --p-surface: #fffaf0; --p-ink: #1f1b17; --p-muted: #5e554b;
  --p-accent: #8a6222; --p-accent-ink: #fffaf0; --p-action: #8a6222; --p-action-ink: #fffaf0;
  --p-inv-bg: #011432; --p-inv-surface: #0f1b33; --p-inv-ink: #f8f0e0; --p-inv-muted: #c9c1b2;
  --p-inv-accent: #c99a45; --p-inv-accent-ink: #011432; --p-inv-action: #c99a45; --p-inv-action-ink: #011432;
  --gold: #c99a45; --navy: #011432; --sogan: #5b3a1e;
  --font-display: var(--font-heading), "Marcellus", Georgia, serif;
  --font-text: var(--font-body), "Alegreya Sans", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: 0;
  --display-tracking-xl: -0.01em;
  --ly-scale: 1.04;
  color-scheme: light;
}`;

export const metadata: Metadata = {
  title: { default: "Rerupa", template: "%s · Rerupa" },
  other: { "page-type": "software", "site-kind": "software", "text-scale": "scale" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f8f0e0",
  colorScheme: "light",
};

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${sans.variable} ${heading.variable}`}
      data-type="software"
      data-radius="soft"
      data-buttons="solid"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href={`${KIT}/system.css`} />
        <link rel="stylesheet" href={`${KIT}/ui/cards.css`} />
        <link rel="stylesheet" href={`${KIT}/motion/motion.css`} />
        <link rel="stylesheet" href={`${KIT}/layout/layout.css`} />
        <style dangerouslySetInnerHTML={{ __html: TOKENS }} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
              "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)",
          }}
        />
        <link rel="modulepreload" href={`${KIT}/moments/moments.js`} />
        <link rel="modulepreload" href={`${KIT}/moments/lib.js`} />
        <link rel="modulepreload" href={`${KIT}/moments/pinned-chapters/moment.js`} />
      </head>
      <body>
        {children}
        <KitScripts base={KIT} files={KIT_SCRIPTS} />
      </body>
    </html>
  );
}
