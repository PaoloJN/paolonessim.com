/**
 * Every theme a visitor can pick. Colours live in styles/globals.css under a class with the
 * same id. `dark` says whether it is a light-on-dark theme (drives the icon and `dark:` styles).
 */
export const themes = [
    { id: "system", label: "System", dark: false },
    { id: "light", label: "Light", dark: false },
    { id: "dark", label: "Dark", dark: true },
    { id: "blueprint", label: "Blueprint", dark: true },
    { id: "solder", label: "Solder mask", dark: true },
    { id: "phosphor", label: "Phosphor", dark: true },
    { id: "paper", label: "Paper", dark: false },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

/** The class names next-themes may put on <html> ("system" resolves to light or dark). */
export const themeClasses = themes.map((t) => t.id).filter((id) => id !== "system");
