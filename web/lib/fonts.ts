import { Alegreya_Sans, Marcellus } from "next/font/google";

// Museum typography (OFL, Google Fonts), shared by both root layouts (app and home page).
// Headings: Marcellus, a carved inscription capital like a museum wall plaque. Text: Alegreya Sans,
// a humanist sans with calligraphic roots that stays readable in small UI copy.
// next/font self-hosts them and generates metric-matched fallbacks.
export const sans = Alegreya_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const display = Marcellus({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// The same Marcellus under another variable for the home page, whose kit owns --font-display
// (system.css sets it on :root, so next/font's --font-display would lose there).
export const heading = Marcellus({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
