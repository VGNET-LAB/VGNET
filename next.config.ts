import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Add an empty turbopack object to acknowledge Turbopack usage
  experimental: {},
  turbopack: {},

  webpack: (config) => {
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
      layers: true,
    };
    return config;
  },
};

export default nextConfig;