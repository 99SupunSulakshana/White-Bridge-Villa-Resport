/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a plain HTML/CSS/JS site to `out/`,
  // which any static host (Netlify, Vercel, GitHub Pages…) can serve.
  output: "export",
  images: {
    // Photos are served as-is (local /gallery files + Unsplash's own CDN sizing).
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
