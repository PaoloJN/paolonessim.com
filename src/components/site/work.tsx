"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/content/projects";
import { featured, type Featured } from "@/content/featured";
import EyebrowLine from "./eyebrow";
import ProjectDialog from "./project-dialog";

type Item = { p: Project; f: Featured };

const shown: Item[] = featured.flatMap((f) => {
    const p = projects.find((p) => p.slug === f.slug);
    return p ? [{ p, f }] : [];
});
const featuredSlugs = new Set(shown.map((s) => s.p.slug));
const others = projects.filter((p) => !featuredSlugs.has(p.slug));

const meta = "font-mono text-[11px] tracking-[0.02em] text-fg-subtle whitespace-nowrap";
const live =
    "inline-flex items-center h-[16px] px-1.5 rounded-[3px] bg-bg-elevated border border-rule-subtle text-fg-muted font-mono text-[9px] font-semibold tracking-[0.1em] uppercase leading-none shrink-0";

/** Plays only while on screen, and never when the visitor asked for reduced motion. */
function Loop({ src, poster }: { src: string; poster: string }) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const v = ref.current;
        if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) v.play().catch(() => {});
                else v.pause();
            },
            { threshold: 0.25 },
        );
        io.observe(v);
        return () => io.disconnect();
    }, []);

    return (
        <video
            ref={ref}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            className="absolute inset-0 w-full h-full object-cover"
        />
    );
}

function Tile({ f, alt, hot }: { f: Featured; alt: string; hot: boolean }) {
    const sizes = "(max-width: 580px) 100vw, 232px";
    const preview = useRef<HTMLDivElement>(null);
    return (
        <div className="relative aspect-[277/180] overflow-hidden rounded-md border border-rule-subtle bg-[#0a0a0a] transition-colors duration-200 ease-editorial group-hover:border-rule-strong">
            {/* Hardware stills are black and white until the tile is hovered or focused; the
                red and blue traces fade in on top. Video tiles stay in colour. */}
            <div
                className={
                    f.video
                        ? "absolute inset-0"
                        : "absolute inset-0 grayscale contrast-[1.05] transition-[filter] duration-300 ease-editorial group-hover:grayscale-0 group-focus-visible:grayscale-0"
                }
            >
                <Image
                    src={f.img}
                    alt={alt}
                    fill
                    sizes={sizes}
                    quality={92}
                    className="object-cover"
                />
                {f.hover ? (
                    <Image
                        src={f.hover}
                        alt=""
                        fill
                        sizes={sizes}
                        quality={92}
                        className="object-cover opacity-0 transition-opacity duration-300 ease-editorial group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                ) : null}
            </div>
            {/* Videos: a small preview loops in the grid (four full-size ones made scrolling
                stutter). The full-quality one loads only while hovered. */}
            {f.video ? (
                <div ref={preview} className="absolute inset-0">
                    <Loop src={f.video.replace("tile.mp4", "preview.mp4")} poster={f.img} />
                </div>
            ) : null}
            {f.video && hot ? (
                <video
                    src={f.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-hidden
                    onLoadedMetadata={(e) => {
                        // Pick up where the preview is, so the switch doesn't jump.
                        const t = preview.current?.querySelector("video")?.currentTime;
                        if (t) e.currentTarget.currentTime = t;
                    }}
                    className="absolute inset-0 w-full h-full object-cover animate-in fade-in-0 duration-300"
                />
            ) : null}
            {f.tag ? (
                // The tile is always dark, so the tag uses fixed light-on-dark colours.
                <span className="absolute top-2 left-2 inline-flex items-center h-[16px] px-1.5 rounded-[3px] bg-black/60 border border-white/15 text-white/80 font-mono text-[9px] font-semibold tracking-[0.1em] uppercase leading-none backdrop-blur-sm">
                    {f.tag}
                </span>
            ) : null}
        </div>
    );
}

function Card({ item, onOpen }: { item: Item; onOpen: () => void }) {
    const { p, f } = item;
    const [hot, setHot] = useState(false);
    return (
        <button
            type="button"
            onClick={onOpen}
            onPointerEnter={() => setHot(true)}
            onPointerLeave={() => setHot(false)}
            onFocus={() => setHot(true)}
            onBlur={() => setHot(false)}
            aria-haspopup="dialog"
            className="group block w-full text-left cursor-pointer"
        >
            <Tile f={f} alt={`${p.title}: ${p.tagline}`} hot={hot} />
            <span className="mt-3 flex items-baseline justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm text-fg tracking-[-0.01em]">
                    {p.title}
                    {p.kind === "product" ? <span className={live}>Live</span> : null}
                </span>
                <span className={meta}>{p.year}</span>
            </span>
            <span className="block mt-1 text-[13px] leading-[1.55] text-fg-muted min-[581px]:line-clamp-2">
                {p.tagline}
            </span>
        </button>
    );
}

function OtherRow({ p }: { p: Project }) {
    const external = p.href.startsWith("http");
    return (
        <li className="border-t border-rule-subtle first:border-t-0">
            <Link
                href={p.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                title={p.stack}
                className="group grid grid-cols-[148px_1fr_auto_14px] max-[580px]:grid-cols-[1fr_auto_14px] gap-x-4 items-baseline py-[9px]"
            >
                <span className="inline-flex items-center gap-2 min-w-0 text-[13px] text-fg tracking-[-0.01em] whitespace-nowrap">
                    <span className="truncate">{p.title}</span>
                    {p.kind === "product" ? <span className={live}>Live</span> : null}
                </span>
                <span className="text-[13px] text-fg-subtle truncate transition-colors duration-200 ease-editorial group-hover:text-fg-muted max-[580px]:hidden">
                    {p.tagline}
                </span>
                <span className={meta}>{p.year}</span>
                <span
                    className="font-mono text-[12px] leading-none text-fg-ghost transition-[transform,color] duration-200 ease-editorial group-hover:text-accent-ink group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                    aria-hidden
                >
                    ↗
                </span>
            </Link>
        </li>
    );
}

export default function Work() {
    const [open, setOpen] = useState<Item | null>(null);

    // ?project=<slug> opens that project's detail view directly.
    useEffect(() => {
        const slug = new URLSearchParams(window.location.search).get("project");
        const item = shown.find((s) => s.p.slug === slug);
        // The URL is only readable in the browser, so this has to happen after mount.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (item) setOpen(item);
    }, []);

    return (
        <section id="work">
            <EyebrowLine label="02 · Work" count={`${projects.length}`} />

            <ul className="list-none m-0 p-0 grid grid-cols-3 max-[580px]:grid-cols-1 gap-x-4 gap-y-6">
                {shown.map((item) => (
                    <li key={item.p.slug}>
                        <Card item={item} onOpen={() => setOpen(item)} />
                    </li>
                ))}
            </ul>

            <div className="mt-12 mb-1.5 flex items-center gap-3">
                <span className={meta}>More projects</span>
                <span className="flex-1 h-px bg-rule-subtle" />
                <span className={meta}>{others.length}</span>
            </div>
            <ul className="list-none m-0 p-0">
                {others.map((p) => (
                    <OtherRow key={p.slug} p={p} />
                ))}
            </ul>

            <ProjectDialog
                item={open}
                items={shown}
                onOpen={setOpen}
                onClose={() => setOpen(null)}
            />
        </section>
    );
}
