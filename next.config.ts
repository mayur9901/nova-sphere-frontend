import type { NextConfig } from "next";
import { SERVER } from "./src/configs/env";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    const backendUrl = (
      process.env.SERVER_URL ??
      SERVER.URL ??
      ""
    ).replace(/\/+$/, "");
    if (!backendUrl) {
      throw new Error("SERVER_URL or NEXT_PUBLIC_SERVER_URL must be configured");
    }

    return [
      {
        source: "/backend/:path*",
        destination: `${backendUrl}/:path*`,
      },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
