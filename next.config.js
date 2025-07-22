const createNextIntlPlugin = require("next-intl/plugin");
const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { missingSuspenseWithCSRBailout: false },
  images: {
    minimumCacheTTL: 60,
    domains: ["assets.onegrove.kr"],
    unoptimized: true,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "no-cache" }],
      },
      {
        source: "/api/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, POST, PUT, DELETE, OPTIONS",
          },
          {
            key: "Access-Control-Allow-Headers",
            value: "Content-Type, Authorization",
          },
        ],
      },
    ];
  },
  async rewrites() {
    const isDev = process.env.NODE_ENV !== "production";

    return [
      {
        source: "/api/:path*",
        destination: isDev
          ? "https://frontapi-dev.onegrove.kr/api/:path*"
          : "https://front-api.onegrove.kr/api/:path*",
        // basePath: false
      },
      // {
      //   source: 'https://data.maps.dabeeo.com/api/v1/map/latest-version',
      //   destination: `https://data.maps.dabeeo.com/api/v1/map/latest-version`,
      //   basePath: false
      // }
    ];
  },
  env: {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  },
};

module.exports = withNextIntl(nextConfig);
