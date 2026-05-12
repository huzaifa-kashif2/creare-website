import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true, // ← ADD THIS
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
