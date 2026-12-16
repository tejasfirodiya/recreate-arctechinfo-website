const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
]

const legacyPages = [
  'services',
  'ai-capabilities',
  'ai-training',
  'technology-teams',
  'our-expertise',
  'case-studies',
  'about-us',
  'contact-us',
  'request-a-quote',
  'privacy',
]

const legacyCaseStudies = [
  'currency-kiosk',
  'laboratory-operations',
  'research-portal',
  'analytical-facility-workflow',
  'power-bi-managed-support',
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: { '/**': ['./.v0-cms/**/*.md'] },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  // The previous site used .html URLs; keep existing links and search results working.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      ...legacyPages.map((page) => ({
        source: `/${page}.html`,
        destination: `/${page}`,
        permanent: true,
      })),
      ...legacyCaseStudies.map((slug) => ({
        source: `/case-study-${slug}.html`,
        destination: `/case-studies/${slug}`,
        permanent: true,
      })),
    ]
  },
}

export default nextConfig
