import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  /* config options here */
  basePath: '/portfolio2026',
  images: {
    unoptimized: true, // Required for static export unless using a custom loader
  },
};

export default nextConfig;
