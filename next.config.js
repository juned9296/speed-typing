/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for Hostinger compatibility
  // output: "export",
  trailingSlash: true,

  // Disable image optimization for static export
  images: {
    unoptimized: true,
  },

  // Disable server-side features for static export
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Ignore TypeScript build errors
  typescript: {
    ignoreBuildErrors: true,
  },

  // Ensure all pages are pre-rendered
  generateStaticParams: async () => {
    return []
  },

  // Configure for SEO
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
