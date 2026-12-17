# Archive

Components and content that are not on the site right now but might come back.
Nothing here is built, linted or type-checked.

To bring one back, move it into the matching folder under `src/` and fix its imports.
`components/work-preview.tsx` needs `gsap` (`pnpm add gsap`) and `lib/use-prefers-reduced-motion.ts`.
`components/stack.tsx` reads `content/uses.ts`; `components/bookmarks.tsx` reads `content/bookmarks.ts`.
