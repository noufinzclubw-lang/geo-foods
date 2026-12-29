import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { site } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/our-story", "/products", ...products.map((p) => `/products/${p.slug}`), "/bulk-order", "/contact", "/privacy"].map((p) => ({ url: site.url + p }));
}
