import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  outputFileTracingIncludes: {
    "/": ["./app/content/homepage.html"],
  },
};

export default nextConfig;
