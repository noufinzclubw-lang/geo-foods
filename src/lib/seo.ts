import type { Metadata } from "next";
import { site } from "@/content/site";
export function meta(title: string, description: string, path: string, og = "home"): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "en_IN", type: "website", images: [{ url: `/og/${og}`, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [`/og/${og}`] },
  };
}
export const breadcrumbs = (...items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })),
});
