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
  // The launch video's and the case study's files are shared by link only (Keller, Dec 17), so search leaves them
  // out like their pages.
  headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];
    return [
      { source: "/launch-video/:file*", headers: noindex },
      { source: "/case-study/:file*", headers: noindex },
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
