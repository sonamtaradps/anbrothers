import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Legacy WordPress redirects (301)
      {
        source: '/about-us',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/industrial-painting-services',
        destination: '/services/industrial-painting',
        permanent: true,
      },
      {
        source: '/blasting-services',
        destination: '/services/sandblasting',
        permanent: true,
      },
      {
        source: '/project-work-maintenance',
        destination: '/services/project-maintenance',
        permanent: true,
      },
      {
        source: '/residential-painting-work',
        destination: '/services/residential-painting',
        permanent: true,
      },
      {
        source: '/clients-list',
        destination: '/clients',
        permanent: true,
      },
      {
        source: '/contact-us',
        destination: '/contact',
        permanent: true,
      },
    ]
  },
  transpilePackages: ["@workspace/ui"],
}

export default nextConfig
