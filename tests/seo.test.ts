import { describe, expect, it } from "vitest";
import nextConfig from "../next.config.mjs";
import { GET as feed } from "@/app/feed.xml/route";
import { GET as llms } from "@/app/llms.txt/route";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";
import { getAllWritings } from "@/lib/writing";

const drafts = getAllWritings({ includeDrafts: true }).filter((w) => w.draft);

describe("sitemap", () => {
    const urls = sitemap().map((e) => e.url);

    it("lists the home page, writing index and every published post", () => {
        expect(urls).toContain(`${siteConfig.url}/`);
        expect(urls).toContain(`${siteConfig.url}/writing`);
        for (const w of getAllWritings()) {
            expect(urls).toContain(`${siteConfig.url}/writing/${w.slug}`);
        }
    });

    it("leaves drafts out", () => {
        for (const d of drafts) expect(urls.join("\n")).not.toContain(`/writing/${d.slug}`);
    });
});

describe("robots.txt", () => {
    it("points at the sitemap and lets the share image be fetched", () => {
        const r = robots();
        expect(r.sitemap).toBe(`${siteConfig.url}/sitemap.xml`);
        expect(JSON.stringify(r.rules)).toContain("/api/og");
    });
});

describe("llms.txt", () => {
    it("names every project and no drafts", async () => {
        const text = await llms().text();
        expect(text.startsWith(`# ${siteConfig.fullName}`)).toBe(true);
        for (const p of projects) expect(text, p.slug).toContain(p.href);
        for (const d of drafts) expect(text).not.toContain(`/writing/${d.slug}`);
    });
});

describe("feed.xml", () => {
    it("is RSS with one item per published post", async () => {
        const res = feed();
        const xml = await res.text();
        expect(res.headers.get("Content-Type")).toContain("application/rss+xml");
        expect(xml.match(/<item>/g)?.length ?? 0).toBe(getAllWritings().length);
        for (const d of drafts) expect(xml).not.toContain(`/writing/${d.slug}`);
    });
});

describe("security headers", () => {
    it("are sent on every path", async () => {
        const rules = await nextConfig.headers!();
        const keys = rules.flatMap((r) => r.headers.map((h) => h.key));
        expect(rules[0].source).toBe("/:path*");
        for (const k of ["X-Content-Type-Options", "Referrer-Policy", "Permissions-Policy"]) {
            expect(keys).toContain(k);
        }
    });
});
