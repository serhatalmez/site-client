/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: "@svgr/webpack",
          options: {
            icon: true,
            expandProps: "start", // Enables passing className and other props
          },
        },
      ],
    });

    return config;
  },
  reactStrictMode: false, // ENABLE FOR PRODUCTION
  images: {
    domains: [
      "avatars.steamstatic.com",
      "community.akamai.steamstatic.com",
      "cdn.csgold.bet",
      "cdn.discordapp.com",
      "steamcommunity-a.akamaihd.net",
      "via.placeholder.com",
      "community.cloudflare.steamstatic.com",
      "steamcdn-a.akamaihd.net",
    ],
    loader: "custom",
    loaderFile: "./src/utils/image-loader.ts",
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
        source: "/",
        destination: "/roulette",
      },
      {
        source: "/upgrader",
        destination: "/upgrader",
      },
      {
        source: "/withdraw/skins",
        destination: "/skinsback",
      },
    ];
  },
};

const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

export default withBundleAnalyzer(nextConfig);
