import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return ["/pricing", "/services", "/request"].map((path) => ({
      source: path + "/:path*",
      destination: "/installers",
      permanent: false,
    }));
  },
};

export default nextConfig;
