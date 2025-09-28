import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/photo-*",
      },
      {
        protocol: "https",
        hostname: "trademe.tmcdn.co.nz",
        port: "",
        pathname: "/property/**",
      },
    ],
  },
};

export default nextConfig;
