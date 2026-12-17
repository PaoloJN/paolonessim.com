/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // A second dev server on the same project must use its own build folder, or the two
    // overwrite each other's files: NEXT_DIST_DIR=.next-check pnpm dev -p 3002
    distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
