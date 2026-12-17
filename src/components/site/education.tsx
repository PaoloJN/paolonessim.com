"use client";

import { useState } from "react";
import { degree, courses, type Course } from "@/content/education";
import EyebrowLine from "./eyebrow";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { editorialTabsList, editorialTabsTriggerCompact } from "./tabs-style";

type Cat = "all" | Course["cat"];

const TABS: { label: string; value: Cat }[] = [
    { label: "All", value: "all" },
    { label: "Engineering", value: "ee" },
    { label: "CS", value: "cs" },
    { label: "Math", value: "math" },
    { label: "Science", value: "phys" },
];

const CAT_BAR: Record<Course["cat"], string> = {
    ee: "bg-[oklch(0.58_0.14_25)]",
    cs: "bg-[oklch(0.56_0.13_245)]",
    math: "bg-[oklch(0.58_0.13_145)]",
    phys: "bg-[oklch(0.58_0.13_295)]",
};

function StatusDot({ status }: { status: Course["status"] }) {
    if (status === "current") {
        return (
            <span
                className="w-[5px] h-[5px] rounded-full bg-success animate-pulse-soft"
                style={{
                    boxShadow: "0 0 0 3px color-mix(in oklab, var(--success) 22%, transparent)",
                }}
                aria-hidden
            />
        );
    }
    if (status === "done") {
        return <span className="w-[5px] h-[5px] rounded-full bg-fg" aria-hidden />;
    }
    return (
        <span
            className="w-[5px] h-[5px] rounded-full bg-transparent"
            style={{ boxShadow: "inset 0 0 0 1px var(--fg-faint)" }}
            aria-hidden
        />
    );
}

const STATUS_TEXT: Record<Course["status"], string> = {
    done: "text-fg-muted",
    current: "text-fg",
    planned: "text-fg-subtle",
};

export default function Education() {
    const [open, setOpen] = useState(false);
    const [cat, setCat] = useState<Cat>("all");
    const visible = cat === "all" ? courses : courses.filter((c) => c.cat === cat);
    const total = visible.length;
    const current = visible.filter((c) => c.status === "current").length;
    const done = visible.filter((c) => c.status === "done").length;

    return (
        <section id="edu">
            <EyebrowLine label="02 · Education" />

            <div>
                <div>
                    <div className="flex items-baseline justify-between gap-4 max-[580px]:flex-col max-[580px]:gap-1">
                        <h3 className="m-0 text-sm font-medium tracking-[-0.01em] text-fg">
                            {degree.title}{" "}
                            <span className="text-fg-muted font-normal">
                                at{" "}
                                <b className="text-fg font-medium border-b border-dotted border-rule-strong">
                                    {degree.org}
                                </b>
                                {degree.orgSuffix}
                            </span>
                        </h3>
                        <span className="font-mono text-[11px] text-fg-subtle tracking-[0.02em] whitespace-nowrap">
                            {degree.when}
                        </span>
                    </div>
                    <p className="mt-1 mb-0 text-fg-muted text-[13px] leading-[1.55]">
                        {degree.body}
                    </p>
                    <button
                        type="button"
                        onClick={() => setOpen((o) => !o)}
                        aria-expanded={open}
                        aria-controls="courses"
                        className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.02em] text-fg-subtle hover:text-fg transition-colors"
                    >
                        <svg
                            width="10"
                            height="10"
                            viewBox="0 0 10 10"
                            className={`transition-transform duration-200 ${open ? "rotate-90" : ""}`}
                            aria-hidden
                        >
                            <path
                                d="M3 1.5 6.5 5 3 8.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                            />
                        </svg>
                        {open ? "Hide courses" : `Show courses (${courses.length})`}
                    </button>
                </div>
            </div>

            {open && (
                <div
                    id="courses"
                    className="mt-4 border border-rule-subtle rounded-md bg-bg-elevated overflow-hidden"
                >
                    <div className="flex items-center justify-between gap-3 px-3 py-2.5 border-b border-rule-subtle">
                        <Tabs value={cat} onValueChange={(v) => setCat(v as Cat)}>
                            <TabsList className={editorialTabsList}>
                                {TABS.map((t) => (
                                    <TabsTrigger
                                        key={t.value}
                                        value={t.value}
                                        className={editorialTabsTriggerCompact}
                                    >
                                        {t.label}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </Tabs>
                        <span className="font-mono text-[10.5px] tracking-[0.06em] uppercase text-fg-subtle">
                            {done} done · {current} current · {total} total
                        </span>
                    </div>
                    <div className="grid grid-cols-2 max-[580px]:grid-cols-1">
                        {visible.map((c, i) => (
                            <div
                                className={`group grid grid-cols-[6px_1fr_auto] gap-2.5 items-center px-3.5 py-[9px] border-b border-rule-subtle ${
                                    i % 2 === 1
                                        ? "max-[580px]:border-l-0 border-l border-rule-subtle"
                                        : ""
                                } text-sm text-fg transition-colors duration-150 min-w-0 hover:bg-bg-overlay`}
                                key={c.name}
                            >
                                <span
                                    className={`w-0.5 h-[22px] rounded-[1px] ${CAT_BAR[c.cat]}`}
                                    aria-hidden
                                />
                                <div className="min-w-0 flex flex-col gap-0.5">
                                    {c.code ? (
                                        <span className="font-mono text-[11px] text-fg-subtle tracking-[0.02em]">
                                            {c.code}
                                        </span>
                                    ) : null}
                                    <span
                                        className={`text-[12.5px] whitespace-nowrap overflow-hidden text-ellipsis ${
                                            c.status === "planned" ? "text-fg-muted" : "text-fg"
                                        }`}
                                    >
                                        {c.name}
                                    </span>
                                </div>
                                <span
                                    className={`font-mono text-[9.5px] tracking-[0.08em] uppercase inline-flex items-center gap-1.5 ${STATUS_TEXT[c.status]}`}
                                >
                                    <StatusDot status={c.status} />
                                    {c.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}
