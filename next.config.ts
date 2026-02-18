import type { NextConfig } from "next";
// eslint-disable-next-line import/no-extraneous-dependencies
import TsconfigPathsPlugin from "tsconfig-paths-webpack-plugin";

const nextConfig: NextConfig = {
  experimental: {
    swcPlugins: [["@lingui/swc-plugin", {}]],
  },
  turbopack: {
    rules: {
      "*.svg": {
        loaders: [
          {
            loader: "@svgr/webpack",
            options: {
              icon: true,
              expandProps: "start", // Enables passing className and other props
            },
          },
        ],
        as: "*.js",
      },
    },
  },
  reactStrictMode: false,
  images: {
    domains: [
      "avatars.steamstatic.com",
      "lh3.googleusercontent.com",
      "community.akamai.steamstatic.com",
      "cdn.csgold.bet",
      "cdn.csgold.gg",
      "cdn.discordapp.com",
      "steamcommunity-a.akamaihd.net",
      "via.placeholder.com",
      "community.cloudflare.steamstatic.com",
      "steamcdn-a.akamaihd.net",
      "pngfind.com",
      "www.pngfind.com",
    ],
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.csgold.bet",
        pathname: "/assets/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
        pathname: "/media/**",
      },
    ],
  },
  rewrites: async () => {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_BASE_URL}/:path*`,
      },
      {
        source: "/assets/:path*",
        destination: `https://cdn.csgold.bet/assets/:path*`,
      },
      {
        source: "/withdraw/skins",
        destination: "/skinsback",
      },
    ];
  },
};

// eslint-disable-next-line @typescript-eslint/no-require-imports
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

export default withBundleAnalyzer(nextConfig);
