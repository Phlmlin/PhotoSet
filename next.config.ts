import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'zczmfegxwzormxhkfhwo.supabase.co',
      },
    ],
  },
};

export default nextConfig;
