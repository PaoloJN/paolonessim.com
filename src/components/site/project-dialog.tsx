"use client";

import Image from "next/image";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import type { Project } from "@/content/projects";
import type { Featured } from "@/content/featured";

const meta = "font-mono text-[11px] tracking-[0.02em] text-fg-subtle";
const chip =
    "inline-flex items-center h-[16px] px-1.5 rounded-[3px] bg-bg-elevated border border-rule-subtle text-fg-muted font-mono text-[9px] font-semibold tracking-[0.1em] uppercase leading-none shrink-0";

const eyebrow = "font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-fg-subtle";
const row =
    "grid grid-cols-[112px_1fr] max-[580px]:grid-cols-[84px_1fr] gap-x-5 items-baseline py-2.5 border-t border-rule-subtle";

type Item = { p: Project; f: Featured };

/**
 * Detail view for a featured project. It is laid out like a section of the page: a mono eyebrow
 * with a hairline, the same title / date / description type, the same dark media frame as the
 * tiles, and label-and-value rows on the 112px column the Experience section uses.
 */
export default function ProjectDialog({
    item,
    items,
    onOpen,
    onClose,
}: {
    item: Item | null;
    /** All featured projects in order, for the counter and the previous / next links. */
    items: Item[];
    onOpen: (item: Item) => void;
    onClose: () => void;
}) {
    const [i, setI] = useState(0);
    // Back to the first slide whenever a different project opens.
    const slug = item?.p.slug;
    const [shownSlug, setShownSlug] = useState(slug);
    if (shownSlug !== slug) {
        setShownSlug(slug);
        setI(0);
    }

    const slides = item?.f.slides ?? [];
    const cur = slides[Math.min(i, slides.length - 1)];
    const at = item ? items.findIndex((x) => x.p.slug === item.p.slug) : -1;
    const prev = at > 0 ? items[at - 1] : null;
    const next = at >= 0 && at < items.length - 1 ? items[at + 1] : null;
    const two = (n: number) => String(n).padStart(2, "0");
    const isRepo = item?.p.href.includes("github.com") ?? false;

    return (
        <Dialog.Root open={item !== null} onOpenChange={(o) => !o && onClose()}>
            <Dialog.Portal>
                {/* Centred with margins, not transforms: the open animation owns the transform. */}
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-150" />
                <Dialog.Content
                    aria-describedby="project-about"
                    onOpenAutoFocus={(e) => {
                        // Focus the panel itself, not the close button, so no ring flashes on open.
                        e.preventDefault();
                        (e.currentTarget as HTMLElement).focus();
                    }}
                    onKeyDown={(e) => {
                        if (slides.length < 2) return;
                        if (e.key === "ArrowRight") setI((n) => (n + 1) % slides.length);
                        if (e.key === "ArrowLeft")
                            setI((n) => (n - 1 + slides.length) % slides.length);
                    }}
                    className="fixed inset-0 z-50 m-auto h-fit w-[min(720px,calc(100vw-24px))] max-h-[calc(100dvh-24px)] overflow-y-auto no-scrollbar rounded-md border border-rule-subtle bg-bg px-6 pt-5 pb-4 max-[580px]:px-4 shadow-[0_24px_80px_rgb(0_0_0/0.45)] outline-none duration-200 ease-editorial data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.97] data-[state=open]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=closed]:duration-150"
                >
                    {item && cur ? (
                        <>
                            {/* Eyebrow, like every section on the page */}
                            <div className="flex items-center gap-3 mb-5">
                                <span className={eyebrow}>
                                    Work · {two(at + 1)} / {two(items.length)}
                                </span>
                                <span className="flex-1 h-px bg-rule-subtle" />
                                <Dialog.Close
                                    aria-label="Close"
                                    className="inline-flex items-center justify-center h-[19px] px-[5px] font-mono text-[11px] font-medium rounded-[4px] bg-bg-elevated border border-rule-subtle text-fg-muted hover:text-fg hover:border-rule-strong transition-colors"
                                >
                                    esc
                                </Dialog.Close>
                            </div>

                            <div className="flex items-baseline justify-between gap-4">
                                <span className="inline-flex items-center gap-2.5 min-w-0">
                                    <Dialog.Title className="m-0 text-[17px] font-medium tracking-[-0.015em] text-fg">
                                        {item.p.title}
                                    </Dialog.Title>
                                    {item.p.kind === "product" ? (
                                        <span className={chip}>Live</span>
                                    ) : null}
                                    {item.f.tag ? <span className={chip}>{item.f.tag}</span> : null}
                                </span>
                                <span className={`${meta} whitespace-nowrap`}>{item.p.year}</span>
                            </div>
                            <p className="m-0 mt-1 text-[13px] leading-[1.55] text-fg-muted">
                                {item.p.tagline}
                            </p>

                            {/* Same frame as the tiles */}
                            <div className="relative mt-5 aspect-[277/180] overflow-hidden rounded-md border border-rule-subtle bg-[#0a0a0a]">
                                {cur.video ? (
                                    <video
                                        key={cur.src}
                                        src={cur.src}
                                        poster={item.f.img}
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        controls
                                        className="absolute inset-0 w-full h-full object-contain"
                                    />
                                ) : (
                                    <Image
                                        key={cur.src}
                                        src={cur.src}
                                        alt={`${item.p.title}: ${cur.caption}`}
                                        fill
                                        sizes="(max-width: 760px) 100vw, 680px"
                                        quality={92}
                                        className="object-contain"
                                    />
                                )}
                            </div>

                            {slides.length > 1 ? (
                                <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                                    {slides.map((s, n) => (
                                        <button
                                            key={s.src}
                                            type="button"
                                            onClick={() => setI(n)}
                                            aria-label={s.caption}
                                            aria-pressed={n === i}
                                            className={`relative shrink-0 w-[64px] aspect-[277/180] overflow-hidden rounded-[3px] border bg-[#0a0a0a] transition-[border-color,opacity] duration-150 ease-editorial ${
                                                n === i
                                                    ? "border-rule-strong opacity-100"
                                                    : "border-rule-subtle opacity-45 hover:opacity-100"
                                            }`}
                                        >
                                            <Image
                                                src={s.video ? item.f.img : s.src}
                                                alt=""
                                                fill
                                                sizes="64px"
                                                className="object-cover"
                                            />
                                        </button>
                                    ))}
                                    <span className={`${meta} ml-auto pl-2 whitespace-nowrap`}>
                                        {cur.caption}
                                        <span className="text-fg-ghost mx-1.5">·</span>
                                        {i + 1}/{slides.length}
                                    </span>
                                </div>
                            ) : null}

                            <p
                                id="project-about"
                                className="m-0 mt-5 text-sm leading-[1.65] text-fg-muted tracking-[-0.005em] [text-wrap:pretty]"
                            >
                                {item.f.about}
                            </p>

                            {/* Label / value rows on the page's 112px column */}
                            <dl className="m-0 mt-5">
                                <div className={row}>
                                    <dt className={meta}>Built with</dt>
                                    <dd className="m-0 text-[13px] text-fg-muted">
                                        {item.p.stack}
                                    </dd>
                                </div>
                                <div className={row}>
                                    <dt className={meta}>{isRepo ? "Source" : "Live at"}</dt>
                                    <dd className="m-0 text-[13px]">
                                        <a
                                            href={item.p.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group inline-flex items-center gap-1.5 text-fg border-b border-dotted border-rule-strong hover:border-fg transition-colors duration-150"
                                        >
                                            {item.p.href.replace(/^https?:\/\/(www\.)?/, "")}
                                            <span
                                                className="font-mono text-fg-faint transition-[transform,color] duration-200 ease-editorial group-hover:text-accent-ink group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                                                aria-hidden
                                            >
                                                ↗
                                            </span>
                                        </a>
                                    </dd>
                                </div>
                            </dl>

                            {/* Previous / next project */}
                            <div className="flex items-center justify-between gap-4 border-t border-rule-subtle pt-3.5">
                                {[prev, next].map((to, side) =>
                                    to ? (
                                        <button
                                            key={to.p.slug}
                                            type="button"
                                            onClick={() => onOpen(to)}
                                            className={`${meta} inline-flex items-center gap-2 hover:text-fg transition-colors duration-150 ${
                                                side ? "ml-auto" : ""
                                            }`}
                                        >
                                            {side ? null : <span aria-hidden>←</span>}
                                            {to.p.title}
                                            {side ? <span aria-hidden>→</span> : null}
                                        </button>
                                    ) : (
                                        <span key={side} />
                                    ),
                                )}
                            </div>
                        </>
                    ) : null}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
