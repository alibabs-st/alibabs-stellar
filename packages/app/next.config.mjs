import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n.ts')

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        "sodium-native": false,
        "fs": false,
        "net": false,
        "tls": false,
      };
    }
    // Prevent @stellar/stellar-sdk from being bundled server-side
    config.externals = config.externals || [];
    if (isServer) {
      const existingExternals = Array.isArray(config.externals) ? config.externals : [config.externals];
      config.externals = [
        ...existingExternals,
        ({ request }, callback) => {
          if (request && request.includes('@stellar/stellar-sdk')) {
            return callback(null, 'commonjs ' + request);
          }
          callback();
        },
      ];
    }
    return config;
  },
  headers: async () => [
    {
      source: '/sw.js',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=0, must-revalidate'
        },
        {
          key: 'Service-Worker-Allowed',
          value: '/'
        }
      ]
    },
    {
      source: '/manifest.json',
      headers: [
        {
          key: 'Content-Type',
          value: 'application/manifest+json'
        }
      ]
    }
  ]
};

export default withNextIntl(nextConfig);
