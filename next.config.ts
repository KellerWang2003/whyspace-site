import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Old draft and test addresses from building the homepage (Keller, Dec 7: take them down) go to the homepage.
  redirects() {
    return [
      { source: "/story/:path*", destination: "/", permanent: false },
      { source: "/home-midfi", destination: "/", permanent: false },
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
