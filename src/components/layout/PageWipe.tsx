"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { canAnimate, gsap, scrollToTarget } from "@/lib/motion";

/** Liquid wipe between pages (0.7s in all). Works for every internal link without wrapping them. */
export function PageWipe() {
  const router = useRouter();
  const path = usePathname();
  const el = useRef<SVGSVGElement>(null);
  const covering = useRef(false);
  const draw = (top: number, bottom: number) => {
    const bend = (v: number) => Math.sin((Math.max(0, Math.min(100, v)) / 100) * Math.PI) * 22;
    el.current!.querySelector("path")!.setAttribute("d", `M0 ${top}Q50 ${top - bend(top)} 100 ${top}V${bottom}Q50 ${bottom - bend(bottom)} 0 ${bottom}Z`);
  };
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a");
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) {
        if (url.hash) { e.preventDefault(); scrollToTarget(url.hash); document.querySelector<HTMLElement>(url.hash)?.focus({ preventScroll: true }); }
        return;
      }
      if (!canAnimate()) return;
      e.preventDefault();
      if (covering.current) return;
      covering.current = true;
      const s = { v: 100 };
      gsap.to(s, { v: 0, duration: 0.33, ease: "power2.in", onUpdate: () => draw(s.v, 100), onComplete: () => router.push(url.pathname + url.search + url.hash) });
    };
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [router]);
  useEffect(() => {
    if (!covering.current) return;
    covering.current = false;
    const s = { v: 100 };
    gsap.to(s, { v: 0, duration: 0.36, ease: "power2.out", onUpdate: () => draw(0, s.v), onComplete: () => draw(0, 0) });
  }, [path]);
  return <svg ref={el} aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none fixed inset-0 z-[80] size-full"><path fill="#F58A0B" d="" /></svg>;
}
