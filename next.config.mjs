/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // A second dev server on the same project must use its own build folder, or the two
    // overwrite each other's files: NEXT_DIST_DIR=.next-check pnpm dev -p 3002
    distDir: process.env.NEXT_DIST_DIR || ".next",
    poweredByHeader: false,
    images: {
        // 92 is what the project stills ask for; Next 16 only allows listed values.
        qualities: [75, 92],
    },
    async headers() {
        return [
            {
                source: "/:path*",
                // HSTS is already sent by Vercel. No X-Frame-Options on purpose: design galleries
                // preview the site in a frame.
                headers: [
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                    {
                        key: "Permissions-Policy",
                        value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
