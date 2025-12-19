import type { NextConfig } from "next";
import webpack from "webpack";

const nextConfig: NextConfig = {
  webpack: (config) => {
    // Ignore test dependencies (tap, tape, why-is-node-running)
    config.plugins = config.plugins || [];
    config.plugins.push(
      new webpack.IgnorePlugin({
        resourceRegExp: /^(tap|tape|why-is-node-running)$/,
      })
    );

    // Ignore test files in node_modules
    config.plugins.push(
      new webpack.IgnorePlugin({
        resourceRegExp: /\.test\.(js|ts|jsx|tsx|mjs)$/,
        contextRegExp: /node_modules/,
      })
    );

    // Ignore test directories in node_modules
    config.plugins.push(
      new webpack.IgnorePlugin({
        checkResource(resource, context) {
          // Ignore any file in a test directory within node_modules
          if (context.includes('node_modules') && context.includes('/test/')) {
            return true;
          }
          return false;
        },
      })
    );

    return config;
  },
};

export default nextConfig;
