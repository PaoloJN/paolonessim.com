import { siteConfig } from "@/config/site";
import { getAllWritings } from "@/lib/writing";

// RSS for the writing section, built once at build time. Drafts are left out.
export const dynamic = "force-static";

const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
    const base = siteConfig.url;
    const items = getAllWritings()
        .map((w) => {
            const url = `${base}/writing/${w.slug}`;
            return `    <item>
      <title>${esc(w.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(w.date).toUTCString()}</pubDate>${w.summary ? `\n      <description>${esc(w.summary)}</description>` : ""}
    </item>`;
        })
        .join("\n");

    const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(siteConfig.fullName)}</title>
    <link>${base}/writing</link>
    <description>Notes from building. Mostly engineering-flavored.</description>
    <language>en-us</language>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

    return new Response(body, {
        headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
    });
}
