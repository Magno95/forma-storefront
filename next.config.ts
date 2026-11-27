import type { NextConfig } from "next";

export default {
  outputFileTracingRoot: __dirname,
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/", destination: "/it", permanent: false }];
  },
} satisfies NextConfig;
