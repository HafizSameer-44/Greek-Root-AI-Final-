/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Linked from earlier versions of the site and sitemap, but never existed as pages.
      { source: '/contact', destination: '/request-review', permanent: false },
      { source: '/faq', destination: '/security-faq', permanent: false },
    ]
  },
}

export default nextConfig
