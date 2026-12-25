import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The portfolio is one static page (public/portfolio.html), served at the root.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/portfolio.html" }], afterFiles: [], fallback: [] };
  },
  // Pages from the earlier version of this site.
  async redirects() {
    return [
      { source: "/projects", destination: "/", permanent: false },
      { source: "/about", destination: "/", permanent: false },
    ];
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
