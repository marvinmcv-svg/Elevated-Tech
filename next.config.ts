import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Cloudflare Workers has no built-in image optimizer; the images in /public are already sized webp.
  images: { unoptimized: true },
  async redirects() {
    // URLs from the short-lived English rebuild (Dec 2026), sent to their closest page here.
    return [
      { source: "/book", destination: "/es/contacto", permanent: true },
      { source: "/book/", destination: "/es/contacto", permanent: true },
      { source: "/process", destination: "/es/servicios", permanent: true },
      { source: "/process/", destination: "/es/servicios", permanent: true },
      { source: "/work", destination: "/es/proyectos", permanent: true },
      { source: "/work/:path*", destination: "/es/proyectos", permanent: true },
    ];
  },
};

export default nextConfig;

// Lets `next dev` read Cloudflare bindings (D1, secrets) through getCloudflareContext.
if (process.env.NODE_ENV === "development") {
  import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev()).catch(() => {});
}
