import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The root layout is split into route groups, so the 404 page needs its own shell.
    globalNotFound: true,
  },
};

export default nextConfig;
