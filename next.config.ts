import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  /**
   * When another lockfile exists higher in the tree (e.g. $HOME),
   * Next may pick the wrong root; pin tracing to this app folder.
   */
  outputFileTracingRoot: path.join(__dirname),
  // Hide the dev indicator button.
  devIndicators: false,
};

export default nextConfig;

