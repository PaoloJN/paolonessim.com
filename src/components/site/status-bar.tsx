import Clock from "./clock";
import { siteConfig } from "@/config/site";

/** Thin bar that stays at the top: name on the left (back to top), place and local time on the right. */
export default function StatusBar() {
    return (
        <header className="sticky top-0 z-50 h-10 flex items-center justify-between gap-4 px-5 max-[580px]:px-4 bg-bg font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-subtle">
            <a
                href="#top"
                className="inline-flex items-center gap-2.5 text-fg-muted hover:text-fg transition-colors duration-150"
            >
                {/* Three dots, big to small: a nod to the dot art in the header. */}
                <span className="inline-flex items-center gap-[3px]" aria-hidden>
                    <span className="w-[5px] h-[5px] rounded-full bg-fg" />
                    <span className="w-[3px] h-[3px] rounded-full bg-fg-subtle" />
                    <span className="w-[2px] h-[2px] rounded-full bg-fg-faint" />
                </span>
                {siteConfig.fullName}
            </a>
            <div className="flex items-center gap-2.5">
                <span className="max-[580px]:hidden">{siteConfig.location.city}</span>
                <span className="text-fg-ghost max-[580px]:hidden" aria-hidden>
                    /
                </span>
                <span className="text-fg-muted tabular-nums">
                    <Clock tz={siteConfig.location.timezone} />
                </span>
            </div>
        </header>
    );
}
