import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: __dirname },
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", statusCode: 301 },
      { source: "/about-us.html", destination: "/our-story", statusCode: 301 },
      { source: "/products.html", destination: "/products", statusCode: 301 },
      { source: "/contact-us.html", destination: "/contact", statusCode: 301 },
    ];
  },
  async headers() {
    return [{ source: "/frames/:seq/:set/:file", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] }];
  },
};
export default config;
