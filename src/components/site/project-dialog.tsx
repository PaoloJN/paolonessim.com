"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import type { Project } from "@/content/projects";
import type { Featured } from "@/content/featured";

const meta = "font-mono text-[11px] tracking-[0.02em] text-fg-subtle";
const chip =
    "inline-flex items-center h-[16px] px-1.5 rounded-[3px] bg-bg-elevated border border-rule-subtle text-fg-muted font-mono text-[9px] font-semibold tracking-[0.1em] uppercase leading-none shrink-0";

function linkLabel(href: string) {
    return href.includes("github.com") ? "View on GitHub" : "Open the site";
}

export default function ProjectDialog({
    item,
    onClose,
}: {
    item: { p: Project; f: Featured } | null;
    onClose: () => void;
}) {
    const [i, setI] = useState(0);
    useEffect(() => setI(0), [item?.p.slug]);

    const slides = item?.f.slides ?? [];
    const cur = slides[Math.min(i, slides.length - 1)];

    return (
        <Dialog.Root open={item !== null} onOpenChange={(o) => !o && onClose()}>
            <Dialog.Portal>
                {/* Centred with margins, not transforms: the open animation owns the transform. */}
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-150" />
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
                    className="fixed inset-0 z-50 m-auto h-fit w-[min(720px,calc(100vw-24px))] max-h-[calc(100dvh-24px)] overflow-y-auto rounded-lg border border-rule bg-bg p-5 max-[580px]:p-4 shadow-2xl outline-none duration-200 ease-editorial data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.97] data-[state=open]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=closed]:duration-150"
                >
                    {item && cur ? (
                        <>
                            <div className="flex items-center gap-3 mb-4">
                                <Dialog.Title className="m-0 text-sm font-medium tracking-[-0.01em] text-fg">
                                    {item.p.title}
                                </Dialog.Title>
                                {item.p.kind === "product" ? (
                                    <span className={chip}>Live</span>
                                ) : null}
                                {item.f.tag ? <span className={chip}>{item.f.tag}</span> : null}
                                <span className="flex-1 h-px bg-rule-subtle" />
                                <span className={meta}>{item.p.year}</span>
                                <Dialog.Close
                                    aria-label="Close"
                                    className="inline-flex items-center justify-center h-[19px] px-[5px] font-mono text-[11px] font-medium rounded-[4px] bg-bg-elevated border border-rule-subtle text-fg-muted hover:text-fg hover:border-rule-strong transition-colors"
                                >
                                    esc
                                </Dialog.Close>
                            </div>

                            <div className="relative aspect-[277/180] overflow-hidden rounded-md border border-rule-subtle bg-[#0a0a0a]">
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
                                <div className="mt-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
                                    {slides.map((s, n) => (
                                        <button
                                            key={s.src}
                                            type="button"
                                            onClick={() => setI(n)}
                                            aria-label={s.caption}
                                            aria-pressed={n === i}
                                            className={`relative shrink-0 w-[84px] aspect-[277/180] overflow-hidden rounded-[4px] border bg-[#0a0a0a] transition-[border-color,opacity] duration-150 ${
                                                n === i
                                                    ? "border-fg opacity-100"
                                                    : "border-rule-subtle opacity-60 hover:opacity-100"
                                            }`}
                                        >
                                            <Image
                                                src={s.video ? item.f.img : s.src}
                                                alt=""
                                                fill
                                                sizes="84px"
                                                quality={92}
                                                className="object-cover"
                                            />
                                            {s.video ? (
                                                <span
                                                    className="absolute inset-0 grid place-items-center text-white/90 text-[10px]"
                                                    aria-hidden
                                                >
                                                    ▶
                                                </span>
                                            ) : null}
                                        </button>
                                    ))}
                                    <span className={`${meta} ml-auto pl-2 whitespace-nowrap`}>
                                        {cur.caption} · {i + 1}/{slides.length}
                                    </span>
                                </div>
                            ) : null}

                            <p
                                id="project-about"
                                className="m-0 mt-4 text-sm leading-[1.6] text-fg-muted tracking-[-0.005em] [text-wrap:pretty]"
                            >
                                {item.f.about}
                            </p>

                            <div className="mt-4 pt-3.5 border-t border-rule-subtle flex items-center justify-between gap-4 flex-wrap">
                                <span className={meta}>{item.p.stack}</span>
                                <a
                                    href={item.p.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-1.5 text-[13px] text-fg border-b border-dotted border-rule-strong hover:border-fg transition-colors duration-150"
                                >
                                    {linkLabel(item.p.href)}
                                    <span
                                        className="font-mono text-fg-faint transition-[transform,color] duration-200 group-hover:text-accent-ink group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                                        aria-hidden
                                    >
                                        ↗
                                    </span>
                                </a>
                            </div>
                        </>
                    ) : null}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
