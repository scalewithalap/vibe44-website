import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {},
  typescript: {
    ignoreBuildErrors: false,
  },
  allowedDevOrigins: process.env.NEXT_PUBLIC_APP_URL
    ? [new URL(process.env.NEXT_PUBLIC_APP_URL).hostname, "192.168.0.*"]
    : [],
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**", // This allows any path under the hostname
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.ctfassets.net",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.shields.io",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.producthunt.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "peerlist.io",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "assets.dang.ai",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "findly.tools",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "twelve.tools",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.openhunts.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "startupfa.me",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "dododirectory.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.foundrlist.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "boilerplates4saas.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "trylaunch.ai",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.turbo0.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "peerlist.io",
        port: "",
        pathname: "/**",
      },
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
  },
  output: "standalone",
  serverExternalPackages: ["@modelcontextprotocol/sdk"],
  transpilePackages: ["motion"],
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  webpack: (config, { dev }) => {
    if (dev && process.env.DISABLE_HMR === "true") {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default withMDX(nextConfig);
