import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
    ...nextVitals,
    ...nextTs,
    globalIgnores([
        ".next/**",
        ".next-check/**",
        ".next-build/**",
        "out/**",
        "build/**",
        "next-env.d.ts",
        // Parked code and local scratch folders, not part of the site.
        "archive/**",
        "examples/**",
        "design/**",
        "media/**",
    ]),
]);
