import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";
import { featured } from "@/content/featured";
import { experience } from "@/content/experience";
import { degree } from "@/content/education";
import { getAllWritings } from "@/lib/writing";

// Built once at build time from the same content files the pages use (llmstxt.org format).
export const dynamic = "force-static";

export function GET() {
    const base = siteConfig.url;
    const about = new Map(featured.map((f) => [f.slug, f.about]));
    const project = (p: (typeof projects)[number]) =>
        `- [${p.title}](${p.href}): ${p.tagline}. ${p.year}. Built with ${p.stack.replace(/ · /g, ", ")}.` +
        (about.has(p.slug) ? ` ${about.get(p.slug)}` : "");

    const featuredProjects = featured.flatMap((f) => projects.filter((p) => p.slug === f.slug));
    const otherProjects = projects.filter((p) => !about.has(p.slug));
    const writings = getAllWritings();

    const body = `# ${siteConfig.fullName}

> ${siteConfig.description}

This is the personal site of ${siteConfig.fullName} (also "PaoloJN" on GitHub). He is based in ${siteConfig.location.city}. Everything below is written by him and kept in sync with the site.

## About

- [Home](${base}/): Bio, projects, experience and writing on one page
- [Résumé](${siteConfig.links.resume}): PDF
- [GitHub](${siteConfig.links.github})
- [LinkedIn](${siteConfig.links.linkedin})
- [X](${siteConfig.links.twitter})

## Education

- ${degree.title}, ${degree.org}${degree.orgSuffix}. ${degree.when}. ${degree.body}

## Experience

${experience.map((r) => `- ${r.title}, ${r.org}${r.orgSuffix ?? ""} (${r.when}). ${r.body}`).join("\n")}

## Featured projects

${featuredProjects.map(project).join("\n")}

## Other projects

${otherProjects.map(project).join("\n")}

## Writing

${writings.map((w) => `- [${w.title}](${base}/writing/${w.slug})${w.summary ? `: ${w.summary}` : ""}`).join("\n")}
`;

    return new Response(body, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
