import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.MIMOSA_STANDALONE === "1" ? { output: "standalone" } : {}),
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
