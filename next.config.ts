import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return [
      { source: "/about.html", destination: "/#salon", permanent: true },
      { source: "/contact.html", destination: "/#visit", permanent: true },
      { source: "/pricing.html", destination: "/#services", permanent: true },
      { source: "/we-do.html", destination: "/#services", permanent: true },
    ];
  },
};

export default nextConfig;
