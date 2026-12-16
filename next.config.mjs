import { imageHosts } from './image-hosts.config.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || '.next',
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: imageHosts,
    minimumCacheTTL: 60,
  },
  async redirects() {
    return [
      // Service slug corrections — old URLs redirect permanently to new correct URLs
      {
        source: '/services/ecommerce-development',
        destination: '/services/monthly-support-maintenance',
        permanent: true,
      },
      {
        source: '/services/inventory-management-systems',
        destination: '/services/customer-staff-management',
        permanent: true,
      },
      {
        source: '/services/erp-crm-solutions',
        destination: '/services/role-based-dashboards',
        permanent: true,
      },
      // Testimonials and portfolio pages removed; temporary so the URLs can be reused later
      {
        source: '/portfolio',
        destination: '/',
        permanent: false,
      },
      {
        source: '/testimonials',
        destination: '/',
        permanent: false,
      },
    ];
  },
  webpack(
    config,
    {
      dev: dev
    }
  ) {
    config.module.rules.push({
      test: /\.(jsx|tsx)$/,
      exclude: [/node_modules/],
      use: [{
        loader: '@dhiwise/component-tagger/nextLoader',
      }],
    });
    if (dev) {
      const ignoredPaths = (process.env.WATCH_IGNORED_PATHS || '')
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);
      config.watchOptions = {
        ignored: ignoredPaths.length
          ? ignoredPaths.map((p) => `**/${p.replace(/^\/+|\/+$/g, '')}/**`)
          : undefined,
      };
    }
    return config;
  },
};
export default nextConfig;
