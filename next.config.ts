import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/about",
        destination: "/our-story",
        permanent: true,
      },
      {
        source: "/news/founding-builders-program-announced",
        destination: "/news",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
