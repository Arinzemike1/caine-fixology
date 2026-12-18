import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The legal pages read their text from /content at build time; keep the files with the server bundle too.
  outputFileTracingIncludes: {
    "/terms": ["./content/**/*"],
    "/privacy": ["./content/**/*"],
  },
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
