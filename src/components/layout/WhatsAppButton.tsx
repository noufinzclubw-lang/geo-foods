"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { useEnquiryItems } from "@/components/enquiry/EnquiryProvider";
import { getProduct } from "@/content/products";
import { track } from "@/lib/track";
import { waLink } from "@/lib/whatsapp";

const pages: Record<string, string> = { "/our-story": "Our Story", "/products": "Products", "/bulk-order": "Bulk & Export", "/contact": "Contact" };

/** Floating button on larger screens; "Bulk quote" and "WhatsApp" bar on mobile. */
export function WhatsAppButton() {
  const path = usePathname();
  const count = useEnquiryItems().length;
  const [past, setPast] = useState(false);
  const [form, setForm] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => setForm(e.isIntersecting)));
    document.querySelectorAll("[data-enquiry-form]").forEach((f) => io.observe(f));
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); setForm(false); };
  }, [path]);

  const product = path.startsWith("/products/") ? getProduct(path.split("/")[2]) : undefined;
  const text = product ? `Hello Geo Foods, I'm looking at ${product.name} (${product.format}) and would like to know more.`
    : pages[path] ? `Hello Geo Foods, I'm on your ${pages[path]} page and have a question.` : "Hello Geo Foods, I'd like to know more about your products.";
  const wa = { href: waLink(text), target: "_blank", rel: "noopener noreferrer", onClick: () => track("whatsapp_click", { page: path }), "aria-label": "Chat with Geo Foods sales on WhatsApp" };
  const show = past && !form;
  return (
    <>
      <a {...wa} className="group pulse-once fixed bottom-6 right-6 z-40 hidden size-15 place-items-center rounded-full bg-[#25D366] text-ink shadow-lg transition-transform hover:scale-105 md:grid">
        <MessageCircle size={28} aria-hidden />
        <span aria-hidden className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-base text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">Chat with sales</span>
      </a>
      <div inert={!show} className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 bg-geo-paper p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_#0002] transition-transform duration-300 md:hidden ${show ? "" : "translate-y-[120%]"}`}>
        <Link href="/bulk-order" data-enquiry-target className="btn btn-red !min-h-12 !px-3">Bulk quote{count > 0 && <span className="grid size-6 place-items-center rounded-full bg-pineapple text-sm text-ink" aria-label={`${count} in your enquiry`}>{count}</span>}</Link>
        <a {...wa} aria-label="WhatsApp: chat with Geo Foods sales" className="btn btn-wa !min-h-12 !px-3"><MessageCircle size={20} aria-hidden />WhatsApp</a>
      </div>
    </>
  );
}
