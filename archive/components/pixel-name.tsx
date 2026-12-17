/**
 * Blocky pixel wordmark. Each glyph is drawn on a 5-row grid:
 *   row 0 = ascender, rows 1-3 = x-height body, row 4 = descender.
 * "#" is a filled cell, anything else is empty.
 */
const GLYPHS: Record<string, string[]> = {
    p: ["......", "#####.", "#....#", "#####.", "#....."],
    a: ["......", ".####.", "#....#", ".#####", "......"],
    o: ["......", ".####.", "#....#", ".####.", "......"],
    l: ["##", "##", "##", "##", ".."],
    n: ["......", "#####.", "#....#", "#....#", "......"],
    e: ["......", ".####.", "#.####", ".####.", "......"],
    s: ["......", ".#####", "..##..", "#####.", "......"],
    i: ["##", "..", "##", "##", ".."],
    m: [".........", "########.", "#...#...#", "#...#...#", "........."],
};

const ROWS = 5;
const GAP = 1; // empty columns between letters

type Line = { text: string; indent: number };

const LINES: Line[] = [
    { text: "paolo", indent: 0 },
    { text: "nessim", indent: 6 },
];

const LINE_GAP = 1; // empty rows between lines

function lineWidth({ text, indent }: Line) {
    return indent + text.split("").reduce((w, ch) => w + GLYPHS[ch][0].length + GAP, -GAP);
}

export default function PixelName({ className }: { className?: string }) {
    const cols = Math.max(...LINES.map(lineWidth));
    const rows = LINES.length * ROWS + (LINES.length - 1) * LINE_GAP;

    const rects: JSX.Element[] = [];
    LINES.forEach((line, li) => {
        const y0 = li * (ROWS + LINE_GAP);
        let x0 = line.indent;
        for (const ch of line.text) {
            const glyph = GLYPHS[ch];
            glyph.forEach((row, ry) => {
                // merge horizontal runs into one rect so there are no hairline seams
                let start = -1;
                for (let rx = 0; rx <= row.length; rx++) {
                    const filled = row[rx] === "#";
                    if (filled && start < 0) start = rx;
                    if (!filled && start >= 0) {
                        rects.push(
                            <rect
                                key={`${li}-${x0}-${ry}-${start}`}
                                x={x0 + start}
                                y={y0 + ry}
                                width={rx - start}
                                height={1}
                            />,
                        );
                        start = -1;
                    }
                }
            });
            x0 += glyph[0].length + GAP;
        }
    });

    return (
        <svg
            viewBox={`0 0 ${cols} ${rows}`}
            className={className}
            fill="currentColor"
            shapeRendering="crispEdges"
            aria-hidden
        >
            {rects}
        </svg>
    );
}
