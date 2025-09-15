/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true
  },
  // Generate static HTML files for each route
  generateStaticParams: async () => {
    return [
      { slug: [] }, // Home page
    ]
  }
}

export default nextConfig
