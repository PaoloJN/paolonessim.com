import { LOGO_ASCII } from "@/content/logo-ascii";

/**
 * The logo as text art (content/logo-ascii.ts, 96 x 41 characters). Drawn at 10px and scaled
 * down so the characters stay crisp; it takes the text colour, so it follows the theme.
 */
export default function LogoArt({ className }: { className?: string }) {
    return (
        <div
            className={`relative w-[216px] h-[154px] overflow-hidden ${className ?? ""}`}
            aria-hidden
        >
            <pre className="absolute left-0 top-0 m-0 origin-top-left scale-[0.375] font-mono text-[10px] leading-[10px] text-fg select-none">
                {LOGO_ASCII}
            </pre>
        </div>
    );
}
