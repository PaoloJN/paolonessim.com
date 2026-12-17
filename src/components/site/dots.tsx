import { BANNER_DOTS } from "@/content/banner-dots";

/**
 * Dot-matrix drawing: "#" is a big dot, "." a small one, anything else is empty.
 * Drawn as one SVG path in the current text colour, so it follows the theme.
 */
function dotsPath(rows: string[], cellH: number, big: number, small: number) {
    let d = "";
    rows.forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
            const r = row[x] === "#" ? big : row[x] === "." ? small : 0;
            if (!r) continue;
            const cx = x + 0.5;
            const cy = (y + 0.5) * cellH;
            d += `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
        }
    });
    return d;
}

function Dots({
    rows,
    cellH = 1,
    big = 0.38,
    small = 0.13,
    className,
}: {
    rows: string[];
    /** Row height relative to the column width. */
    cellH?: number;
    big?: number;
    small?: number;
    className?: string;
}) {
    const cols = Math.max(...rows.map((r) => r.length));
    return (
        <svg
            viewBox={`0 0 ${cols} ${rows.length * cellH}`}
            // Dark dots on a light page look thinner than light dots on a dark one, so light mode
            // adds an outline of the same colour to fatten every dot a little.
            className={`stroke-current [stroke-width:0.14] dark:[stroke-width:0] ${className ?? ""}`}
            fill="currentColor"
            aria-hidden
        >
            <path d={dotsPath(rows, cellH, big, small)} />
        </svg>
    );
}

/** The wide banner art (content/banner-dots.ts). */
export function DotBanner({ className }: { className?: string }) {
    return <Dots rows={BANNER_DOTS} cellH={14.77 / 7.84} className={className} />;
}

/* Classic 5x7 dot-matrix capitals. Add a letter here before using it in DotText. */
const FONT: Record<string, string[]> = {
    P: ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
    A: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
    O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
    L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
    N: ["#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#", "#...#"],
    E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
    S: [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
    I: ["###", ".#.", ".#.", ".#.", ".#.", ".#.", "###"],
    M: ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"],
    B: ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
    U: ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
    D: ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
    " ": ["..", "..", "..", "..", "..", "..", ".."],
};

function word(text: string) {
    // Empty cells are spaces here, so only "#" draws.
    return Array.from({ length: 7 }, (_, y) =>
        text
            .split("")
            .map((ch) => FONT[ch][y].replaceAll(".", " "))
            .join(" "),
    );
}

/** Lines of capitals set in dots, e.g. ["PAOLO", "NESSIM"]. Shorter lines are centred. */
export function DotText({ lines, className }: { lines: string[]; className?: string }) {
    const set = lines.map(word);
    const cols = Math.max(...set.map((w) => w[0].length));
    const rows = set.flatMap((w, i) => {
        // Centre on the dot grid; an odd difference leaves the line half a letter-gap left.
        const pad = " ".repeat(Math.floor((cols - w[0].length) / 2));
        const padded = w.map((r) => pad + r);
        return i ? ["", "", ...padded] : padded;
    });
    return <Dots rows={rows} big={0.4} className={className} />;
}
