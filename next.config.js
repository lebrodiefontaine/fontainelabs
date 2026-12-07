/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  experimental: {},
  async rewrites() {
    return [
      // Static mirror of gorillalawfirm.com lives in public/gorillapreview
      { source: "/gorillapreview", destination: "/gorillapreview/index.html" },
    ]
  },
}

module.exports = nextConfig
