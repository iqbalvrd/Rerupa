import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      ".next-check/**",
      ".next-test/**",
      "out/**",
      "build/**",
      // the taste-skill kit, copied as plain files (never edited; see app/(site)/layout.tsx)
      "public/assets/taste/**",
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
