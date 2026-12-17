import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { featured } from "@/content/featured";
import { projects } from "@/content/projects";

const inPublic = (p: string) => existsSync(join(process.cwd(), "public", p));

describe("projects", () => {
    it("have unique slugs", () => {
        const slugs = projects.map((p) => p.slug);
        expect(new Set(slugs).size).toBe(slugs.length);
    });

    it("link to a real https URL", () => {
        for (const p of projects) {
            expect(() => new URL(p.href), p.slug).not.toThrow();
            expect(new URL(p.href).protocol, p.slug).toBe("https:");
        }
    });

    it("fill in the fields the page shows", () => {
        for (const p of projects) {
            expect(p.title && p.tagline && p.year && p.stack, p.slug).toBeTruthy();
        }
    });

    it("point at logo files that exist", () => {
        for (const p of projects) if (p.logo) expect(inPublic(p.logo), p.logo).toBe(true);
    });
});

describe("featured tiles", () => {
    it("each match a project", () => {
        const slugs = new Set(projects.map((p) => p.slug));
        for (const f of featured) expect(slugs.has(f.slug), f.slug).toBe(true);
    });

    it("point at media files that exist", () => {
        for (const f of featured) {
            const files = [f.img, f.hover, f.video, ...f.slides.map((s) => s.src)].filter(
                (x): x is string => Boolean(x),
            );
            for (const file of files) expect(inPublic(file), file).toBe(true);
        }
    });

    it("have the small preview the grid plays for every video", () => {
        for (const f of featured) {
            if (!f.video) continue;
            const preview = f.video.replace("tile.mp4", "preview.mp4");
            expect(inPublic(preview), preview).toBe(true);
        }
    });
});

describe("site config", () => {
    it("uses the www domain, which is where the apex redirects", () => {
        expect(siteConfig.url).toBe("https://www.paolonessim.com");
    });

    it("has valid profile links", () => {
        for (const [name, href] of Object.entries(siteConfig.links)) {
            expect(() => new URL(href), name).not.toThrow();
        }
    });
});
