import { describe, expect, it } from "vitest";
import { formatWritingDate, getAllSlugs, getAllWritings, getWritingBySlug } from "@/lib/writing";

describe("writing", () => {
    it("hides drafts unless asked", () => {
        expect(getAllWritings().every((w) => !w.draft)).toBe(true);
        expect(getAllWritings({ includeDrafts: true }).length).toBe(getAllSlugs().length);
    });

    it("lists newest first", () => {
        const dates = getAllWritings({ includeDrafts: true }).map((w) => w.date);
        expect(dates).toEqual([...dates].sort().reverse());
    });

    it("every post has a title and a real date", () => {
        for (const slug of getAllSlugs()) {
            const post = getWritingBySlug(slug);
            expect(post?.title, slug).toBeTruthy();
            expect(Number.isNaN(new Date(post!.date).getTime()), slug).toBe(false);
        }
    });

    it("returns null for a post that does not exist", () => {
        expect(getWritingBySlug("nope-not-here")).toBeNull();
    });

    it("formats dates as Mon 'YY", () => {
        expect(formatWritingDate("2025-01-01")).toBe("Jan '25");
        expect(formatWritingDate("not a date")).toBe("not a date");
    });
});
