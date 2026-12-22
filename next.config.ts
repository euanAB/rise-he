import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      { source: "/dashboard", destination: "/", permanent: false },
      { source: "/reports", destination: "/analytics", permanent: false },
      { source: "/reports/:path*", destination: "/analytics/:path*", permanent: false },
      { source: "/students/cohorts", destination: "/students", permanent: false },
      { source: "/lights", destination: "/analytics/students", permanent: false },
      { source: "/traffic-lights", destination: "/analytics/students", permanent: false },
      { source: "/analytics/benchmarks", destination: "/analytics/subjects", permanent: false },
      { source: "/graduates/:id/everything", destination: "/graduates/:id/overview", permanent: false },
      { source: "/settings", destination: "/settings/institution", permanent: false },
      { source: "/billing", destination: "/billing/overview", permanent: false },
      { source: "/campaigns/:id(c25|c24|pgt|nur|draft-new)", destination: "/flows/surveys/:id/builder", permanent: false },
      { source: "/campaigns/:id(c25|c24|pgt|nur|draft-new)/builder", destination: "/flows/surveys/:id/builder", permanent: false },
      { source: "/campaigns/:id(c25|c24|pgt|nur|draft-new)/builder/:step", destination: "/flows/surveys/:id/builder/:step", permanent: false },
      { source: "/campaigns/:id(c25|c24|pgt|nur|draft-new)/report", destination: "/flows/surveys/:id/report", permanent: false },
      { source: "/campaigns/:id(c25|c24|pgt|nur|draft-new)/report/:tab", destination: "/flows/surveys/:id/report/:tab", permanent: false },
    ]
  },
}

export default nextConfig
