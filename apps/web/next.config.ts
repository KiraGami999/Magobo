import type { NextConfig } from 'next';
import { PrismaPlugin } from '@prisma/nextjs-monorepo-workaround-plugin';

const nextConfig: NextConfig = {
  // Workspace packages ship raw TypeScript source (no build step of their
  // own), so Next.js must transpile them itself rather than treating them
  // as pre-built node_modules.
  transpilePackages: ['@magobo/db', '@magobo/shared'],
  // Prisma ships native query-engine binaries — keep them external so Vercel
  // bundles them correctly for serverless functions.
  serverExternalPackages: ['@prisma/client'],
  // Ensure the monorepo-generated engine lands in each serverless function.
  outputFileTracingIncludes: {
    '/api/**/*': ['../../packages/db/generated/client/**/*'],
    '/*': ['../../packages/db/generated/client/**/*'],
  },
  // Next 16 defaults to Turbopack; empty config keeps `next dev` working
  // when a webpack plugin is also present for production Prisma engines.
  turbopack: {},
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.plugins = [...config.plugins, new PrismaPlugin()];
    }
    return config;
  },
  // We maintain a single consolidated AGENTS.md at the repo root; don't let
  // Next.js regenerate a duplicate per-app copy on every dev server start.
  agentRules: false,
};

export default nextConfig;
