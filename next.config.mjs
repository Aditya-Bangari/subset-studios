import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pin the file-tracing root to this project so Next doesn't infer it from a
  // parent-directory lockfile (silences the "inferred workspace root" warning).
  outputFileTracingRoot: __dirname,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  // NOTE: experimental.optimizePackageImports was removed. It rewrites barrel
  // imports into deep imports, which broke gsap's runtime subpath import (blank
  // hero) and dropped framer-motion/three's React-internals init in production
  // (the "ReactCurrentBatchConfig of undefined" crash while scrolling). The
  // optimization is not worth those runtime failures.
};

export default nextConfig;
