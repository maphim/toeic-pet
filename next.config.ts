import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [],
  },
  // Allow external styles/fonts
  transpilePackages: ['lucide-react'],
};

export default nextConfig;
