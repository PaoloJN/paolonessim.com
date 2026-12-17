/**
 * The projects shown as tiles at the top of Work, in order, with what their detail view shows.
 * Media is built by media/tools/build-tiles.sh into public/work/<slug>/ (all 1662x1080).
 */
export type Slide = { src: string; caption: string; video?: boolean };

export type Featured = {
    slug: string;
    /** Small label over the tile, top left. */
    tag?: string;
    /** Still shown on the tile. Also the poster while a video loads. */
    img: string;
    /** Short muted loop played on the tile. */
    video?: string;
    /** Second still shown when the tile is hovered. */
    hover?: string;
    /** One short paragraph for the detail view. */
    about: string;
    slides: Slide[];
};

const w = (slug: string, file: string) => `/work/${slug}/${file}`;

export const featured: Featured[] = [
    {
        slug: "sensei-puck",
        tag: "Hardware",
        img: w("sensei-puck", "shot.jpg"),
        hover: w("sensei-puck", "traces.jpg"),
        about: "A 46 mm disc you drop into a water jug. It sits on the bottom and logs conductivity, temperature, pressure and light through the water, and talks to a phone over Bluetooth. I got as far as a finished schematic and a mostly routed 4-layer board, then stopped before ordering it. Once it's dipped in epoxy there's no repairing it, and on a budget of about $300 one mistake would have ended the project. The repo stays up as a design record.",
        slides: [
            { src: w("sensei-puck", "traces.jpg"), caption: "Top layers" },
            { src: w("sensei-puck", "traces-bottom.jpg"), caption: "Bottom layers" },
            { src: w("sensei-puck", "shot.jpg"), caption: "Top, one colour" },
        ],
    },
    {
        slug: "satgaze",
        img: w("satgaze", "shot.jpg"),
        video: w("satgaze", "tile.mp4"),
        about: "Every active satellite in orbit, drawn live on a 3D globe. The positions are worked out in your browser from orbit data that refreshes daily, split across web workers so tens of thousands of dots keep moving smoothly. Click one to see what it is, who launched it and the path it's on.",
        slides: [{ src: w("satgaze", "tile.mp4"), caption: "Demo", video: true }],
    },
    {
        slug: "openchess",
        tag: "Hardware",
        img: w("openchess", "shot.jpg"),
        hover: w("openchess", "traces.jpg"),
        about: "The first circuit board I ever designed. 64 Hall sensors find the magnet under each piece, 81 LEDs at the square corners show legal moves, and an ESP32 runs its own chess engine and talks to a phone app over Bluetooth. The boards came back from JLCPCB in June 2026 and worked on the first power-up. I built it during my internship at UMD CPSE.",
        slides: [
            { src: w("openchess", "traces.jpg"), caption: "Sensor board" },
            { src: w("openchess", "traces-bottom.jpg"), caption: "Sensor board, bottom" },
            { src: w("openchess", "ctrl-traces.jpg"), caption: "Controller" },
            { src: w("openchess", "ctrl-traces-bottom.jpg"), caption: "Controller, bottom" },
        ],
    },
    {
        slug: "tapescope",
        img: w("tapescope", "shot.jpg"),
        video: w("tapescope", "tile.mp4"),
        about: "A viewer and simulator for the chips people make through Tiny Tapeout. Every design there is real silicon made by a hobbyist or a student, and the layout file is public. Tapescope opens one in a browser tab, tilts it into 3D, and when you press Run you watch the wires light up as the transistors switch. The simulation engine isn't mine. It's Alexander Mordvintsev's Tiny Tapeout Explorer compiled to WebAssembly, and I built the renderer and the app around it.",
        slides: [
            { src: w("tapescope", "tile.mp4"), caption: "A chip running", video: true },
            { src: w("tapescope", "cells.jpg"), caption: "Every flip-flop highlighted" },
            { src: w("tapescope", "landing.jpg"), caption: "Landing page" },
        ],
    },
    {
        slug: "pathfinding",
        img: w("pathfinding", "shot.jpg"),
        video: w("pathfinding", "tile.mp4"),
        about: "Pick A*, Dijkstra or bidirectional search, generate a maze with one of six generators, and watch the search spread across the grid until it finds the path. Grid size and speed are adjustable.",
        slides: [{ src: w("pathfinding", "tile.mp4"), caption: "Dijkstra on a maze", video: true }],
    },
    {
        slug: "stickerz",
        img: w("stickerz", "shot.jpg"),
        video: w("stickerz", "tile.mp4"),
        about: "Every developer's laptop has the same stickers on it. Stickerz is a small editor for laying them out on purpose. You pick from a library of 665 developer logos, drop them on a lid drawn at the real size of your MacBook, restyle them, then share the picture or export a print-ready sheet with cut lines. No account needed.",
        slides: [{ src: w("stickerz", "tile.mp4"), caption: "Demo", video: true }],
    },
];
