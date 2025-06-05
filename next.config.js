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
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "no-cache" }],
      },
    ];
  },
  // async rewrites() {
  //   const isDev = process.env.NODE_ENV !== "production";

  //   return [
  //     {
  //       source: "/api/:path*",
  //       destination: isDev
  //         ? "https://frontapi-dev.onegrove.kr/api/:path*"
  //         : "https://front-api.onegrove.kr/api/:path*",
  //     },
  //   ];
  // },
  // env: {
  //   // (선택) 런타임에서도 사용하려면 여기에 노출
  //   NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  // },
};

module.exports = withNextIntl(nextConfig);