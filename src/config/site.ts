export type SiteConfig = typeof siteConfig;

export const siteConfig = {
    name: "Paolo JN",
    fullName: "Paolo Nessim",
    description:
        "Paolo Nessim is a computer engineering student in Rockville, Maryland. He designs PCBs, writes firmware, and builds web apps and Chrome extensions.",
    url: "https://paolonessim.com",
    ogImage: "/api/og",
    location: {
        city: "Rockville, MD",
        timezone: "America/New_York",
    },
    links: {
        email: "mailto:paolo.j.nessim@gmail.com",
        github: "https://github.com/paolojn",
        linkedin: "https://linkedin.com/in/paolonessim",
        twitter: "https://x.com/paolojn",
        resume: "https://github.com/PaoloJN/resume/blob/main/resume.pdf",
    },
} as const;
