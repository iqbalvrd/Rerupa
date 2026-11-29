"use client";

import { useEffect } from "react";

/**
 * Starts the taste-skill kit's module scripts once React has hydrated the home page. The kit edits
 * the DOM (splits the headline, marks the hero entering, mounts the moment), so it must run after
 * hydration or React reports a mismatch. Plain <script type="module"> tags added here load each file
 * once; next/script's preload lacks crossorigin, so the module fetch could not reuse it (two loads).
 */
export function KitScripts({ base, files }: { base: string; files: string[] }) {
  useEffect(() => {
    for (const file of files) {
      const src = `${base}/${file}`;
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement("script");
      script.type = "module";
      script.src = src;
      document.body.appendChild(script);
    }
  }, [base, files]);
  return null;
}
