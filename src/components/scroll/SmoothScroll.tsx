"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { getLenis, gsap, MOTION, ScrollTrigger, scrollToTarget, setLenis } from "@/lib/motion";

export function SmoothScroll() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
      const tick = (t: number) => lenis.raf(t * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
      return () => { gsap.ticker.remove(tick); lenis.destroy(); setLenis(null); };
    });
    if (document.fonts.status !== "loaded") void document.fonts.ready.then(() => { if (document.readyState === "complete") ScrollTrigger.refresh(); });
    return () => mm.revert();
  }, []);
  useEffect(() => {
    const hash = window.location.hash;
    const initial = first.current;
    first.current = false;
    // GSAP measures by itself on first load.
    if (initial && !hash) return;
    if (!hash) scrollToTarget(0, true);
    // Pinned sections change the page height, so jump once they have been measured.
    const t = setTimeout(() => { getLenis()?.resize(); ScrollTrigger.refresh(); getLenis()?.resize(); if (hash) scrollToTarget(hash, true); }, 250);
    return () => clearTimeout(t);
  }, [path]);
  return null;
}
