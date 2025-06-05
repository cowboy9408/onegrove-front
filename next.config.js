const createNextIntlPlugin = require("next-intl/plugin");
const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { missingSuspenseWithCSRBailout: false },
  images: {
    minimumCacheTTL: 60,
    domains: ["d2md7choov3drl.cloudfront.net", "assets.onegrove.kr"],
    remotePatterns: [
      { protocol: "http", hostname: "localhost" },
      { protocol: "https", hostname: "d2md7choov3drl.cloudfront.net" },
      { protocol: "https", hostname: "assets.onegrove.kr" },
    ],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "no-cache" }],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        // 변수명 통일
        destination: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/:path*`,
      },
    ];
  },
  env: {
    // (선택) 런타임에서도 사용하려면 여기에 노출
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  },
};

module.exports = withNextIntl(nextConfig);