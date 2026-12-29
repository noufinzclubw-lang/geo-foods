"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { site } from "@/content/site";
import { getLenis } from "@/lib/motion";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/track";

type Props = { open: boolean; onClose: () => void; links: readonly (readonly [string, string])[] };
export function MobileMenu({ open, onClose, links }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const items = () => [...panel.current!.querySelectorAll<HTMLElement>("a,button")];
    items()[0].focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const all = items(), edge = e.shiftKey ? all[0] : all[all.length - 1];
      if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? all[all.length - 1] : all[0]).focus(); }
    };
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = ""; lenis?.start(); };
  }, [open, onClose]);
  return (
    <div ref={panel} role="dialog" aria-modal="true" aria-label="Menu" inert={!open} data-lenis-prevent
      className={`fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-geo-red-deep text-white transition-[clip-path,visibility] duration-700 ease-out lg:hidden ${open ? "visible [clip-path:ellipse(190%_150%_at_100%_0%)]" : "invisible [clip-path:ellipse(0%_0%_at_100%_0%)]"}`}>
      <div className="wrap flex h-[72px] shrink-0 items-center justify-between">
        <span className="display text-[1.75rem]">Geo Foods</span>
        <button type="button" aria-label="Close menu" onClick={onClose} className="-mr-2 grid size-12 place-items-center"><X size={30} /></button>
      </div>
      <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center py-6">
        {links.map(([label, href], i) => (
          <Link key={href} href={href} onClick={onClose} style={{ transitionDelay: open ? `${150 + i * 50}ms` : "0ms" }}
            className={`display py-2 text-[clamp(2.25rem,11vw,4rem)] transition duration-500 ${open ? "" : "translate-x-16 opacity-0"}`}>{label}</Link>
        ))}
      </nav>
      <div className="wrap grid shrink-0 grid-cols-2 gap-3 pb-8">
        <a className="btn btn-white" href={`tel:${site.phones.sales.tel}`} onClick={() => track("call_click", { place: "menu" })}><Phone size={20} aria-hidden />Call sales</a>
        <a className="btn btn-wa" href={waLink("Hello Geo Foods, I'd like to know more about your products.")} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { place: "menu" })}><MessageCircle size={20} aria-hidden />WhatsApp</a>
      </div>
    </div>
  );
}
