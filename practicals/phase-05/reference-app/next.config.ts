
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the traditional App Router fetch caching model for this beginner course.
  cacheComponents: false,

  // Explicitly define the Turbopack workspace root.
  turbopack: {
    root: __dirname,
  },

  // Explicitly define the output file tracing root.
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
