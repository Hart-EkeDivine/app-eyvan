import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const repo = "app-eyvan";

export default function nextConfig(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    output: "export",
    images: {
      unoptimized: true,
    },
    trailingSlash: true,
    ...(isDev
      ? {}
      : {
          basePath: `/${repo}`,
          assetPrefix: `/${repo}/`,
        }),
  };
}