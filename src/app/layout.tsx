import "@/styles/globals.css";

import { siteConfig } from "@/config/site";
import { themeClasses } from "@/config/themes";
import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Instrument_Serif } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import { Analytics } from "@vercel/analytics/next";

const serif = Instrument_Serif({
    weight: "400",
    style: ["normal", "italic"],
    subsets: ["latin"],
    variable: "--font-serif",
    // optional: if the woff2 isn't in cache when the browser is about to
    // paint (~100ms), use the metric-matched fallback and never swap. On
    // Vercel CDN the font lands well under that on warm cache; first-time
    // visitors see Georgia briefly, no visible flash.
    display: "optional",
    preload: true,
    adjustFontFallback: true,
    fallback: ["Georgia", "Times New Roman", "serif"],
});

export const metadata: Metadata = {
    metadataBase: new URL(siteConfig.url),
    title: {
        default: siteConfig.title,
        template: `%s · ${siteConfig.fullName}`,
    },
    description: siteConfig.description,
    applicationName: siteConfig.fullName,
    authors: [{ name: siteConfig.fullName, url: siteConfig.url }],
    creator: siteConfig.fullName,
    publisher: siteConfig.fullName,
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        siteName: siteConfig.fullName,
        images: [{ url: siteConfig.ogImage, width: 1200, height: 600, alt: siteConfig.fullName }],
    },
    twitter: {
        card: "summary_large_image",
        creator: "@PaoloJNN",
    },
    icons: {
        icon: "/favicon.ico",
    },
};

export const viewport: Viewport = {
    colorScheme: "light dark",
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ViewTransitions>
            <html
                lang="en"
                className={`${GeistSans.variable} ${GeistMono.variable} ${serif.variable}`}
                suppressHydrationWarning
            >
                <body>
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="system"
                        themes={themeClasses}
                        enableSystem
                        disableTransitionOnChange
                    >
                        {children}
                    </ThemeProvider>
                    <Analytics />
                </body>
            </html>
        </ViewTransitions>
    );
}
