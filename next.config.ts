import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: ['localhost'],
    unoptimized: process.env.NODE_ENV === 'development', // For development
  },
};

export default nextConfig;
