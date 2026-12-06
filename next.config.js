/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  poweredByHeader: false,
  compress: true,

  // Inline these at build time so client code can read them without the
  // NEXT_PUBLIC_ prefix, which Vercel blocks (URL and anon/publishable key are safe to expose).
  env: {
    NEXT_SUPABASE_URL: process.env.NEXT_SUPABASE_URL,
    NEXT_SUPABASE_ANON_KEY: process.env.NEXT_SUPABASE_ANON_KEY,
    NEXT_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_SUPABASE_PUBLISHABLE_KEY,
    NEXT_SITE_URL: process.env.NEXT_SITE_URL,
  },

  // Increase static page generation timeout to handle heavy pages
  staticPageGenerationTimeout: 300,

  async redirects() {
    return [
      // Retired pages: redirected here (served by the CDN) rather than by a
      // server function on every request.
      { source: '/ai-search', destination: '/find-clinics/', permanent: true },
      { source: '/image-credits', destination: '/', permanent: true },
      { source: '/find-dentist', destination: '/find-clinics/', permanent: true },
      { source: '/tools/insurance-checker', destination: '/insurance/', permanent: true },
      { source: '/compare/:path*', destination: '/emirates/', permanent: true },
      // Blog consolidation: posts that duplicated a treatment guide (with
      // different prices), near-duplicate posts, and DIY/off-topic health advice.
      ...Object.entries(require('./src/lib/retiredPosts.json')).map(([slug, destination]) => ({ source: `/blog/${slug}`, destination, permanent: true })),
      {
        source: '/emirates/:state(abu-dhabi|ajman|dubai|fujairah|ras-al-khaimah|sharjah|umm-al-quwain)',
        destination: '/:state/',
        permanent: true,
      },
      // Consolidated duplicates of the hand-written treatment guides. The old pages
      // showed placeholder clinics, counts and testimonials that were not real.
      ...[
        ['general-dentistry', 'teeth-cleaning'],
        ['cosmetic-dentistry', 'veneers'],
        ['dental-implants', 'dental-implants'],
        ['orthodontics', 'braces'],
        ['pediatric-dentistry', 'pediatric-dentistry'],
        ['endodontics', 'root-canal'],
        ['oral-surgery', 'wisdom-tooth-removal'],
        ['prosthodontics', 'dental-crowns'],
        ['teeth-whitening', 'teeth-whitening'],
        ['veneers', 'veneers'],
        ['emergency-dentistry', 'emergency-dentist'],
      ].map(([from, to]) => ({ source: `/specialties/${from}`, destination: `/services/${to}/`, permanent: true })),
      { source: '/specialties/:slug*', destination: '/services/', permanent: true },
      { source: '/emergency', destination: '/services/emergency-dentist/', permanent: true },
      { source: '/emergency-dentist', destination: '/services/emergency-dentist/', permanent: true },
      { source: '/reviews', destination: '/find-clinics/', permanent: true },
    ];
  },

  // Add caching headers - robots directives moved to vercel.json for cleaner control
  async headers() {
    return [
      {
        // Stale-while-revalidate for all static pages - serve stale while revalidating
        // This prevents cold starts for repeat visitors
        source: '/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=300, stale-while-revalidate=3600',
          },
        ],
      },
    ];
  },

  // TypeScript and ESLint errors are now enabled for production builds
  // This ensures code quality and catches issues before deployment
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },

  // Strip console.log in production for smaller bundles & no info leakage
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production'
      ? { exclude: ['error', 'warn'] }
      : false,
  },

  // WebP + AVIF auto-conversion, expanded domain list
  images: {
    // Serve images as they are: the guide photos are pre-sized JPEGs (2.5 MB in
    // total) and on-demand AVIF/WebP resizing counts against the Vercel Hobby
    // transformation limit and function CPU.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'eneuthbghipsdvsqilmb.supabase.co' },
    ],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },

  // Tree-shake all heavy Radix + animation packages at build time
  transpilePackages: ['lucide-react', 'recharts'],
  experimental: {
    optimizePackageImports: [
      // Radix UI — all packages used
      '@radix-ui/react-accordion',
      '@radix-ui/react-alert-dialog',
      '@radix-ui/react-avatar',
      '@radix-ui/react-checkbox',
      '@radix-ui/react-collapsible',
      '@radix-ui/react-context-menu',
      '@radix-ui/react-dialog',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-hover-card',
      '@radix-ui/react-label',
      '@radix-ui/react-menubar',
      '@radix-ui/react-navigation-menu',
      '@radix-ui/react-popover',
      '@radix-ui/react-progress',
      '@radix-ui/react-radio-group',
      '@radix-ui/react-scroll-area',
      '@radix-ui/react-select',
      '@radix-ui/react-separator',
      '@radix-ui/react-slider',
      '@radix-ui/react-slot',
      '@radix-ui/react-switch',
      '@radix-ui/react-tabs',
      '@radix-ui/react-toast',
      '@radix-ui/react-toggle',
      '@radix-ui/react-toggle-group',
      '@radix-ui/react-tooltip',
      // Animation — only import used submodules
      'framer-motion',
      // Icons — huge package, tree-shaking critical
      'lucide-react',
    ],
  },

  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': require('path').resolve(__dirname, './src'),
    };
    return config;
  },
};

module.exports = nextConfig;
