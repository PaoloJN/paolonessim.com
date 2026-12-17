export type Bookmark = {
    domain: string;
    note: string;
    tag: "design" | "engineering" | "writing" | "weird";
    href: string;
};

export const bookmarks: Bookmark[] = [
    {
        domain: "docs.claude.com",
        note: "Claude API and Claude Code docs.",
        tag: "engineering",
        href: "https://docs.claude.com",
    },
    {
        domain: "anthropic.com/engineering",
        note: "Anthropic's engineering blog.",
        tag: "engineering",
        href: "https://www.anthropic.com/engineering",
    },
    {
        domain: "anthropic.com/news",
        note: "Model and product announcements.",
        tag: "engineering",
        href: "https://www.anthropic.com/news",
    },
    {
        domain: "linear.app/method",
        note: "How Linear builds software.",
        tag: "engineering",
        href: "https://linear.app/method",
    },
    {
        domain: "vercel.com/blog",
        note: "Next.js and AI SDK updates.",
        tag: "engineering",
        href: "https://vercel.com/blog",
    },
    {
        domain: "simonwillison.net",
        note: "Simon Willison's blog. Good for keeping up with LLMs.",
        tag: "writing",
        href: "https://simonwillison.net",
    },
    {
        domain: "latent.space",
        note: "Interviews with people building AI tools.",
        tag: "writing",
        href: "https://www.latent.space",
    },
    {
        domain: "karpathy.ai",
        note: "Andrej Karpathy's lectures and posts.",
        tag: "writing",
        href: "https://karpathy.ai",
    },
];
