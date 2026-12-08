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
  // hero). The optimization is not worth that runtime failure.
  // (The "ReactCurrentBatchConfig of undefined" crash on project pages was a
  // separate issue: @react-three/fiber v8 on Next 15's React 19. Fixed by
  // upgrading to React 19 + fiber v9 + drei v10. See README → Troubleshooting.)
};

export default nextConfig;
