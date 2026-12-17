export type SiteConfig = typeof siteConfig;

export const siteConfig = {
    name: "Paolo JN",
    fullName: "Paolo Nessim",
    description:
        "Paolo Nessim is a computer engineering student in Rockville, Maryland. He designs PCBs, writes firmware, and builds web apps and Chrome extensions.",
    // www is the primary domain on Vercel (the apex 308s to it), so canonicals point here.
    url: "https://www.paolonessim.com",
    title: "Paolo Nessim · Computer engineering student",
    ogImage: "/api/og",
    location: {
        city: "Rockville, MD",
        timezone: "America/New_York",
    },
    links: {
        email: "mailto:paolo.j.nessim@gmail.com",
        github: "https://github.com/paolojn",
        linkedin: "https://linkedin.com/in/paolonessim",
        twitter: "https://x.com/PaoloJNN",
        resume: "https://github.com/PaoloJN/resume/blob/main/resume.pdf",
    },
} as const;
