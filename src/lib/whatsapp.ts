import { site } from "@/content/site";
import { getProduct } from "@/content/products";
import type { Contact, Enquiry } from "./schema";

export const waLink = (message: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

const label = (slug: string) => {
  const p = getProduct(slug);
  return p ? `${p.name} (${p.format})` : slug;
};
export function enquiryMessage(e: Enquiry) {
  const lines = [
    `Name: ${e.name}`,
    `Business: ${e.business} (${e.type})`,
    "Products:",
    ...e.items.map((i) => `- ${label(i.slug)}: ${i.unit === "not sure yet" ? "quantity not sure yet" : `${i.qty} ${i.unit}`}`),
    `Deliver to: ${e.city}, ${e.country}`,
    `Needed: ${e.timeline}`,
    `Phone: ${e.code} ${e.phone}`,
    e.email && `Email: ${e.email}`,
    e.message && `Note: ${e.message}`,
  ].filter(Boolean);
  return `Hello Geo Foods, I'd like a bulk quote.\n\n${lines.join("\n")}`;
}
export const contactMessage = (c: Contact) =>
  `Hello Geo Foods.\n\nName: ${c.name}\nPhone: ${c.code} ${c.phone}\nMessage: ${c.message}`;
