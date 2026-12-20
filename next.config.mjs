/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Unsplash's CDN already resizes/compresses via URL params (w, q, auto=format),
    // so serve images straight from it instead of proxying through Next's optimizer.
    // Remove `unoptimized` once you switch to self-hosted photography.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
