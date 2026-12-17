export type ProjectKind = "product" | "portfolio";

export type Project = {
    slug: string;
    title: string;
    year: string;
    /** Short one-liner — what it does or why it exists. Shown in the row. */
    tagline: string;
    /** Tech stack — surfaced in command palette and hover tooltip, not the row. */
    stack: string;
    /** Two- or three-letter monogram, used as a fallback when no logo. */
    mark: string;
    /** Optional logo path (svg/png in /public). Renders in place of the mark. */
    logo?: string;
    /** Optional preview image (in /public) — shown by the cursor on row hover. */
    preview?: string;
    href: string;
    kind: ProjectKind;
};

export const projects: Project[] = [
    {
        slug: "snipprompt",
        title: "Snipprompt",
        year: "May '26",
        tagline: "Prompt snippet manager for Chrome, with paying subscribers",
        stack: "Plasmo MV3 · Next.js · Stripe · Neon Postgres",
        mark: "SP",
        logo: "/projects/snipprompt/logo.svg",
        href: "https://snipprompt.com",
        kind: "product",
    },
    {
        slug: "satgaze",
        title: "Satgaze",
        year: "May '26",
        tagline: "Live 3D tracker for 24,000+ satellites",
        stack: "Next.js · Three.js · WebGL · SGP4",
        mark: "3D",
        logo: "/projects/satgaze/logo.svg",
        href: "https://satgaze.com",
        kind: "product",
    },
    {
        slug: "recap",
        title: "Recap",
        year: "Jun '24",
        tagline: "YouTube summaries, transcript search and chat. 670 stars",
        stack: "Plasmo · React · OpenAI / Anthropic / Google APIs",
        mark: "RC",
        href: "https://github.com/PaoloJN/recap",
        kind: "product",
    },
    {
        slug: "openchess",
        title: "OpenChess",
        year: "Jun '26",
        tagline: "A chessboard that knows where the pieces are",
        stack: "KiCad · ESP32 · C++ · BLE · Expo",
        mark: "OC",
        href: "https://github.com/PaoloJN/openchess",
        kind: "portfolio",
    },
    {
        slug: "sensei-puck",
        title: "Sensei Puck",
        year: "Oct '26",
        tagline: "Submersible BLE water sensor, archived before fabrication",
        stack: "KiCad 10 · nRF52840 · C · BLE",
        mark: "SN",
        href: "https://github.com/PaoloJN/sensei-puck",
        kind: "portfolio",
    },
    {
        slug: "tapescope",
        title: "Tapescope",
        year: "Dec '26",
        tagline: "Look inside real chips and watch them run, in a browser tab",
        stack: "Next.js · WebGL2 · WebAssembly · Zustand",
        mark: "TS",
        href: "https://github.com/PaoloJN/tapescope",
        kind: "portfolio",
    },
    {
        slug: "f1-wheel",
        title: "F1 Wheel",
        year: "Oct '26",
        tagline: "3D-printed formula rim for a Moza sim wheel, no glue",
        stack: "Fusion · PLA · Bambu Lab P2S",
        mark: "F1",
        href: "https://github.com/PaoloJN/f1-custom-wheel",
        kind: "portfolio",
    },
    {
        slug: "kicad-ai-tools",
        title: "kicad-ai-tools",
        year: "Oct '26",
        tagline: "Lets an AI agent edit a live KiCad design",
        stack: "Python · KiCad 10 IPC API",
        mark: "KI",
        href: "https://github.com/PaoloJN/kicad-ai-tools",
        kind: "portfolio",
    },
    {
        slug: "beacon",
        title: "Beacon",
        year: "Aug '26",
        tagline: "Self-hosted error tracking, a lightweight Sentry alternative",
        stack: "Python · React · Docker",
        mark: "BC",
        href: "https://github.com/PaoloJN/beacon",
        kind: "portfolio",
    },
    {
        slug: "stickerz",
        title: "Stickerz",
        year: "Oct '26",
        tagline: "Design die-cut stickers of your tech stack",
        stack: "SvelteKit · Svelte 5 · TypeScript",
        mark: "ST",
        href: "https://stickerz.dev",
        kind: "portfolio",
    },
    {
        slug: "feels-weather",
        title: "Feels",
        year: "Nov '26",
        tagline: "Weather app that tells you how many layers to wear",
        stack: "TypeScript · Next.js",
        mark: "FL",
        href: "https://feels-weather.vercel.app",
        kind: "portfolio",
    },
    {
        slug: "refine",
        title: "Refine",
        year: "Jun '26",
        tagline: "Chrome extension that hides YouTube distractions",
        stack: "Chrome MV3 · React · Plasmo",
        mark: "RF",
        href: "https://github.com/PaoloJN/refine",
        kind: "portfolio",
    },
    {
        slug: "claude-code-vcr",
        title: "Claude Code VCR",
        year: "May '26",
        tagline: "Search and replay Claude Code session logs",
        stack: "MCP · TypeScript · Node",
        mark: "MCP",
        href: "https://github.com/PaoloJN/claude-code-vcr",
        kind: "portfolio",
    },
    {
        slug: "mcwatch",
        title: "mcwatch",
        year: "Oct '26",
        tagline: "Watch YouTube on your Minecraft HUD",
        stack: "Java · Fabric · libmpv",
        mark: "MC",
        href: "https://github.com/PaoloJN/mcwatch",
        kind: "portfolio",
    },
    {
        slug: "orchard",
        title: "Orchard",
        year: "Jun '26",
        tagline: "An app store for CraftOS, inside Minecraft",
        stack: "Lua · CraftOS · PineStore",
        mark: "OR",
        href: "https://github.com/PaoloJN/orchard",
        kind: "portfolio",
    },
    {
        slug: "pathfinding",
        title: "Pathfinding Lab",
        year: "Jun '26",
        tagline: "Visualizer for A*, Dijkstra and maze generation",
        stack: "Next.js · Canvas",
        mark: "A*",
        href: "https://search-algo-lab.vercel.app",
        kind: "portfolio",
    },
    {
        slug: "ai-chat-tree",
        title: "AI Chat Tree",
        year: "Jul '24",
        tagline: "Branching AI conversations in Obsidian",
        stack: "Obsidian Plugin · TypeScript · OpenAI",
        mark: "AT",
        href: "https://github.com/PaoloJN/ai-chat-tree",
        kind: "portfolio",
    },
    {
        slug: "weather-ai",
        title: "Weather AI",
        year: "Apr '24",
        tagline: "A chatbot that tells you the weather",
        stack: "Next.js · Vercel AI SDK · shadcn/ui",
        mark: "W°",
        href: "https://github.com/PaoloJN/weather-ai",
        kind: "portfolio",
    },
];
