import type { Metadata } from "next";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { degree } from "@/content/education";
import JsonLd from "@/components/site/json-ld";
import StatusBar from "@/components/site/status-bar";
import Hero from "@/components/site/hero";
import Work from "@/components/site/work";
import Experience from "@/components/site/experience";
import Activity from "@/components/site/activity";
import OffTheClock from "@/components/site/off-the-clock";
import SiteFooter from "@/components/site/site-footer";
import KeyboardShortcuts from "@/components/site/keyboard-shortcuts";
import CommandPalette from "@/components/site/command-palette";
import Dock from "@/components/site/dock";

export const metadata: Metadata = {
    alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
    openGraph: {
        type: "profile",
        locale: "en_US",
        url: "/",
        siteName: siteConfig.fullName,
        firstName: "Paolo",
        lastName: "Nessim",
        username: "PaoloJN",
        images: [{ url: siteConfig.ogImage, width: 1200, height: 600, alt: siteConfig.fullName }],
    },
};

const personId = `${siteConfig.url}/#person`;

// Tells search engines this site is about one person and which profiles are the same person.
const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": `${siteConfig.url}/#website`,
            url: siteConfig.url,
            name: siteConfig.fullName,
            alternateName: "paolonessim.com",
            publisher: { "@id": personId },
            inLanguage: "en-US",
        },
        {
            "@type": "ProfilePage",
            "@id": `${siteConfig.url}/#profile`,
            url: siteConfig.url,
            name: siteConfig.title,
            isPartOf: { "@id": `${siteConfig.url}/#website` },
            about: { "@id": personId },
            mainEntity: { "@id": personId },
        },
        {
            "@type": "Person",
            "@id": personId,
            name: siteConfig.fullName,
            givenName: "Paolo",
            familyName: "Nessim",
            alternateName: [siteConfig.name, "PaoloJN"],
            url: siteConfig.url,
            image: `${siteConfig.url}/icon.png`,
            description: siteConfig.description,
            jobTitle: "Computer engineering student",
            homeLocation: {
                "@type": "Place",
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Rockville",
                    addressRegion: "MD",
                    addressCountry: "US",
                },
            },
            affiliation: {
                "@type": "CollegeOrUniversity",
                name: degree.org,
            },
            knowsAbout: [
                "PCB design",
                "KiCad",
                "Embedded firmware",
                "ESP32",
                "Web development",
                "Chrome extensions",
            ],
            sameAs: [
                siteConfig.links.github,
                siteConfig.links.linkedin,
                siteConfig.links.twitter,
            ],
        },
    ],
};

function ActivitySkeleton() {
    return <section className="min-h-[240px]" aria-hidden />;
}

function OffTheClockSkeleton() {
    return <section className="min-h-[120px]" aria-hidden />;
}

export default function Home() {
    return (
        <>
            <JsonLd data={jsonLd} />
            <KeyboardShortcuts />
            <CommandPalette />
            <StatusBar />
            <Dock />
            <main className="mx-auto max-w-[760px] px-6 pt-14 flex flex-col gap-14">
                <Hero />
                <Suspense fallback={<ActivitySkeleton />}>
                    <Activity />
                </Suspense>
                <Work />
                <Experience />
                <Suspense fallback={<OffTheClockSkeleton />}>
                    <OffTheClock />
                </Suspense>
                <SiteFooter />
            </main>
        </>
    );
}
