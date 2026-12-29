"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { useEnquiryItems } from "@/components/enquiry/EnquiryProvider";
import { getProduct } from "@/content/products";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";

const links = [["Home", "/"], ["Our Story", "/our-story"], ["Products", "/products"], ["Process", "/#process"], ["Bulk & Export", "/bulk-order"], ["Contact", "/contact"]] as const;

export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const count = useEnquiryItems().length;
  const product = path.startsWith("/products/") ? getProduct(path.split("/")[2]) : undefined;
  const lightText = !solid && !mega && !(product && !product.dark);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 80);
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 160); last = y; if (y > 160) setMega(false); }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current!.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    const show = () => setHidden(false);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setMega(false); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("show-header", show);
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("show-header", show); window.removeEventListener("keydown", key); };
  }, []);

  return (
    <>
      <header onFocus={() => setHidden(false)} onMouseLeave={() => setMega(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color] duration-300 ${hidden && !mega ? "-translate-y-full" : ""} ${solid || mega ? "bg-geo-paper" : ""} ${lightText ? "text-white" : "text-ink"}`}>
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Link href="/" aria-label="Geo Foods, home" className={`display flex min-h-11 items-center text-[1.75rem] ${solid || mega ? "text-geo-red-deep" : ""}`}>Geo Foods</Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {links.map(([label, href]) => label === "Products" ? (
              <div key={href} className="flex items-center" onMouseEnter={() => setMega(true)}>
                <Link href={href} className="link pt-2" aria-current={path.startsWith(href) ? "page" : undefined} onClick={() => setMega(false)}>{label}</Link>
                <button type="button" aria-expanded={mega} aria-controls="mega" aria-label="Show products" onClick={() => setMega((v) => !v)} className="grid size-11 -mr-3 place-items-center">
                  <ChevronDown size={18} className={`transition-transform ${mega ? "rotate-180" : ""}`} />
                </button>
              </div>
            ) : <Link key={href} href={href} className="link pt-2" aria-current={path === href ? "page" : undefined} onMouseEnter={() => setMega(false)}>{label}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/bulk-order" data-magnetic data-enquiry-target className={`btn !min-h-11 !px-5 !py-2 max-lg:!hidden ${lightText ? "btn-white" : "btn-red"}`}>
              Get a bulk quote{count > 0 && <span className="grid size-6 place-items-center rounded-full bg-pineapple text-sm text-ink" aria-label={`${count} in your enquiry`}>{count}</span>}
            </Link>
            <button ref={burger} type="button" aria-label="Open menu" aria-expanded={mobile} onClick={() => setMobile(true)} className="-mr-2 grid size-12 place-items-center lg:hidden"><Menu size={28} /></button>
          </div>
        </div>
        <MegaMenu open={mega} onNavigate={() => setMega(false)} />
        <div ref={bar} aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-pineapple to-mango" />
      </header>
      <MobileMenu open={mobile} links={links} onClose={() => { setMobile(false); burger.current?.focus(); }} />
    </>
  );
}
