"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { DotBanner, DotText } from "./dots";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { editorialTabsList, editorialTabsTrigger } from "./tabs-style";

const link =
    "text-fg border-b border-dotted border-rule-strong hover:border-fg transition-colors duration-150";
const para =
    "m-0 mt-4 text-base leading-[1.6] text-fg-muted tracking-[-0.005em] [text-wrap:pretty]";
const kbd =
    "inline-flex items-center justify-center min-w-[18px] h-[19px] px-[5px] font-mono text-[11px] font-medium rounded-[4px] bg-bg-elevated border border-rule-subtle text-fg-muted align-middle";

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
            {/* The short version of the story. The Long tab tells it in full instead. */}
            <p className={para} hidden={long}>
                I got into building things in high school because I was bored, and I never really
                stopped. I started college in computer science and switched to hardware.
            </p>

            {/* Always in the HTML so crawlers can read it; only shown on the Long tab. */}
            <div hidden={!long}>
                <p className={para}>
                    I started building things in high school because I was bored. It was a way out
                    of class, and I never really stopped.
                </p>
                <p className={para}>
                    I started with software and later switched to hardware. I use AI a lot now, and
                    it has changed how I work and how I think about most things.
                </p>
                <p className={para}>
                    I rarely feel like I&apos;ve done enough. There&apos;s always something else I
                    want to make, and I&apos;ve learned to stop the ones that aren&apos;t working.
                </p>
                <p className={para}>
                    Most of my free time goes to sim racing, or riding when it&apos;s nice out.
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
