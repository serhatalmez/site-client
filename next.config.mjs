/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            icon: true,
            expandProps: 'start', // Enables passing className and other props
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
      "test.jf.je",
      "cdn.csgold.bet",
      "cdn.discordapp.com",
      "steamcommunity-a.akamaihd.net",
      "via.placeholder.com",
      "community.cloudflare.steamstatic.com",
      "steamcdn-a.akamaihd.net",
    ],
    loader: "custom",
    loaderFile: "./src/utils/imageLoader.ts",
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
        source: "/crash",
        destination: "/crash",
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

export default nextConfig;
