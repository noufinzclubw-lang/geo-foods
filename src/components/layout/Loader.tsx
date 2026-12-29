"use client";
import { useRef } from "react";
import manifest from "../../../public/frames/manifest.json";
import { filmProgress } from "@/lib/film";
import { gsap, useGSAP } from "@/lib/motion";

/** Pineapple that fills with juice. Follows hero frame loading when a film exists, fonts otherwise. 2.5s at most. */
export function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const html = document.documentElement;
    if (!html.classList.contains("loading")) return;
    const el = ref.current!;
    const hasFilm = "hero-pour" in manifest;
    let fonts = false;
    void document.fonts.ready.then(() => { fonts = true; });
    const start = performance.now();
    let shown = 0;
    const tick = () => {
      const t = (performance.now() - start) / 1000;
      const real = hasFilm ? filmProgress("hero-pour") : fonts ? 1 : 0.6;
      shown += (Math.min(real, t / 0.7) - shown) * 0.16;
      if (shown > 0.985 || t > 1.9) shown = Math.max(shown, 0.985);
      gsap.set("[data-level]", { y: 460 - 470 * shown, x: -120 * shown });
      pct.current!.textContent = `${Math.round(shown > 0.98 ? 100 : shown * 100)}%`;
      if (shown < 0.985) return;
      gsap.ticker.remove(tick);
      const w = { v: 0 };
      gsap.timeline({ onComplete: () => html.classList.remove("loading") })
        .to("[data-core]", { y: -60, autoAlpha: 0, duration: 0.3, ease: "power2.in" })
        .to(w, { v: 1, duration: 0.6, ease: "power3.inOut", onUpdate: () => {
          const y = w.v * 125, a = Math.sin(w.v * Math.PI) * 14;
          el.style.clipPath = `polygon(${Array.from({ length: 21 }, (_, i) => `${i * 5}% ${(y - 12 + Math.sin(i / 3.2) * a).toFixed(1)}%`).join(",")},100% 110%,0% 110%)`;
        } }, 0.15);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, { scope: ref });
  const body = "M150 160c68 0 108 60 108 146s-44 146-108 146S42 392 42 306S82 160 150 160Z";
  const top = "M150 164C120 130 70 120 40 124C74 104 104 104 122 114C96 82 82 50 84 20C108 40 122 64 134 90C132 56 140 26 150 2C160 26 168 56 166 90C178 64 192 40 216 20C218 50 204 82 178 114C196 104 226 104 260 124C230 120 180 130 150 164Z";
  return (
    <div ref={ref} className="loader fixed inset-0 z-[100] place-items-center bg-geo-red-deep text-white" aria-hidden="true">
      <div data-core className="grid justify-items-center gap-5">
        <svg viewBox="0 0 300 460" className="h-[38svh]">
          <defs><linearGradient id="g-loader" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFD94F" /><stop offset=".55" stopColor="#FBA81C" /><stop offset="1" stopColor="#EE7A0E" /></linearGradient><clipPath id="pine-clip"><path d={body} /><path d={top} /></clipPath></defs>
          <g clipPath="url(#pine-clip)"><path data-level transform="translate(0 460)" d="M-60 10q40-20 80 0t80 0t80 0t80 0t80 0t80 0t80 0V520H-60Z" fill="url(#g-loader)" /></g>
          <path d={body} fill="none" stroke="#fff" strokeWidth="6" /><path d={top} fill="none" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
        </svg>
        <span ref={pct} className="display text-4xl tabular-nums">0%</span>
      </div>
    </div>
  );
}
