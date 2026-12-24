import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // NPOS is not released or deployed yet. Authentication must be implemented
  // before any route is enabled or any deployment is created.
}

export default nextConfig
