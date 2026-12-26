/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] }, // AVIF is smaller, WebP is the fallback
};

export default nextConfig;
