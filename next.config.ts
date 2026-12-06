import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Keep Turbopack scoped to this project when another lockfile exists higher
  // in the filesystem (for example, in the user's home directory).
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
