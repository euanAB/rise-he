import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      { source: "/dashboard", destination: "/", permanent: false },
      { source: "/reports", destination: "/analytics", permanent: false },
      { source: "/reports/:path*", destination: "/analytics/:path*", permanent: false },
      { source: "/profiles", destination: "/students", permanent: false },
      { source: "/profiles/:path*", destination: "/students/:path*", permanent: false },
      { source: "/lights", destination: "/traffic-lights", permanent: false },
      { source: "/settings", destination: "/settings/institution", permanent: false },
      { source: "/billing", destination: "/billing/overview", permanent: false },
    ]
  },
}

export default nextConfig
