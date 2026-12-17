"use client";

import { useState } from "react";
import { projects } from "@/content/projects";
import { siteConfig } from "@/config/site";
import { DotBanner, DotText } from "./dots";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { editorialTabsList, editorialTabsTrigger } from "./tabs-style";

const href = (slug: string) => projects.find((p) => p.slug === slug)?.href ?? "#";

const link =
    "text-fg border-b border-dotted border-rule-strong hover:border-fg transition-colors duration-150";
const para =
    "m-0 mt-4 text-base leading-[1.6] text-fg-muted tracking-[-0.005em] [text-wrap:pretty]";
const kbd =
    "inline-flex items-center justify-center min-w-[18px] h-[19px] px-[5px] font-mono text-[11px] font-medium rounded-[4px] bg-bg-elevated border border-rule-subtle text-fg-muted align-middle";

function Ext({ slug, children }: { slug: string; children: React.ReactNode }) {
    return (
        <a href={href(slug)} target="_blank" rel="noopener noreferrer" className={link}>
            {children}
        </a>
    );
}

export default function Hero() {
    const [long, setLong] = useState(false);

    return (
        <section id="top">
            <h1 className="sr-only">Paolo Nessim</h1>

            {/* Two hands reaching for the name, which sits in the gap between the fingertips. */}
            <div className="mb-12" aria-hidden>
                {/* On a phone the gap is too small to read, so the name goes above instead. */}
                <DotText
                    lines={["PAOLO NESSIM"]}
                    className="hidden max-[580px]:block h-[16px] w-auto text-fg mb-5"
                />
                <div className="relative">
                    <DotBanner className="block w-full h-auto text-fg" />
                    {/* The gap spans about 40.8%-53.5% of the width; the fingertips sit ~48% down. */}
                    <DotText
                        lines={["PAOLO", "NESSIM"]}
                        className="absolute left-[47.15%] top-[48%] w-[10%] h-auto -translate-x-1/2 -translate-y-1/2 text-fg max-[580px]:hidden"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3 mb-[18px]">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-fg-subtle">
                    About
                </span>
                <span className="flex-1 h-px bg-rule-subtle" />
                <Tabs
                    value={long ? "long" : "default"}
                    onValueChange={(v) => setLong(v === "long")}
                >
                    <TabsList className={editorialTabsList} aria-label="Bio length">
                        <TabsTrigger value="default" className={editorialTabsTrigger}>
                            Default
                        </TabsTrigger>
                        <TabsTrigger value="long" className={editorialTabsTrigger}>
                            Long
                        </TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>

            <p className="m-0 text-base leading-[1.6] text-fg tracking-[-0.005em] [text-wrap:pretty]">
                I&apos;m a computer engineering student and I build hardware. I design circuit
                boards, write the firmware that runs on them, and build the apps that talk to them.
            </p>
            <p className={para}>
                I want to take things apart until I understand them, build what I can&apos;t find
                anywhere else, and make something real enough that I never have to shout about it.
            </p>

            {/* Always in the HTML so crawlers can read it; only shown on the Long tab. */}
            <div hidden={!long}>
                <p className={para}>
                    The first board I ever designed is a{" "}
                    <Ext slug="openchess">chessboard with 64 sensors</Ext> that knows where every
                    piece is. It worked the first time I powered it on. I spent a year doing
                    hardware research at the University of Maryland on a robot that plays chess.
                </p>
                <p className={para}>
                    Not everything gets built. I took an{" "}
                    <Ext slug="sensei-puck">underwater sensor</Ext> to a finished 4-layer board
                    design, then stopped before ordering it and wrote down why.
                </p>
                <p className={para}>
                    I also make software, like a{" "}
                    <Ext slug="satgaze">live 3D map of 24,000 satellites</Ext>, a{" "}
                    <Ext slug="recap">Chrome extension with 670 stars</Ext> on GitHub, and{" "}
                    <Ext slug="snipprompt">a small product with paying subscribers</Ext>.
                </p>
            </div>

            <p className={para}>
                I&apos;m looking for a hardware or embedded internship.{" "}
                <a href={siteConfig.links.email} className={link}>
                    Email me
                </a>
                .
            </p>

            <p className="flex flex-row flex-wrap items-center gap-y-1.5 gap-x-[14px] mt-[22px] mb-0 mx-0 font-mono text-[11px] text-fg-subtle tracking-[0.02em]">
                <a
                    href={siteConfig.links.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 whitespace-nowrap text-fg border-b border-dotted border-rule-strong hover:border-fg transition-colors duration-150"
                >
                    Résumé
                    <span
                        className="text-fg-faint transition-[transform,color] duration-200 group-hover:text-accent-ink group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                        aria-hidden
                    >
                        ↗
                    </span>
                </a>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span>or press</span>
                    <kbd className={kbd}>R</kbd>
                </span>
                <span className="inline-flex items-center text-fg-ghost">·</span>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <kbd className={kbd}>⌘ + K</kbd>
                    <span>for everything</span>
                </span>
            </p>
        </section>
    );
}
