"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/motion";

/** One pointer listener for tilt, magnetic buttons and the juice-drop cursor. Fine pointers only. */
export function Interactions() {
  const drop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const d = drop.current!, label = d.querySelector("span")!;
      const x = gsap.quickTo(d, "x", { duration: 0.35, ease: "power3.out" }), y = gsap.quickTo(d, "y", { duration: 0.35, ease: "power3.out" });
      let tilt: HTMLElement | null = null, mag: HTMLElement | null = null, lx = 0, ly = 0;
      const blob = d.firstElementChild as HTMLElement;
      const rest = gsap.delayedCall(0.12, () => gsap.to(blob, { scaleX: 1, scaleY: 1, duration: 0.3 })).pause();
      const move = (e: PointerEvent) => {
        const t = e.target as Element;
        if (!t.closest) return;
        x(e.clientX); y(e.clientY);
        const dx = e.clientX - lx, dy = e.clientY - ly;
        lx = e.clientX; ly = e.clientY;
        const word = t.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
        const big = Boolean(word);
        label.textContent = word;
        const stretch = big ? 0 : Math.min(Math.hypot(dx, dy) / 60, 0.7);
        gsap.to(d, { autoAlpha: 1, duration: 0.2 });
        gsap.to(blob, { width: big ? 76 : 14, height: big ? 76 : 14, rotation: big ? 0 : (Math.atan2(dy, dx) * 180) / Math.PI, scaleX: 1 + stretch, scaleY: 1 - stretch * 0.4, duration: 0.25, overwrite: true });
        rest.restart(true);

        const nt = t.closest<HTMLElement>("[data-tilt]");
        if (tilt && tilt !== nt) { tilt.style.removeProperty("--rx"); tilt.style.removeProperty("--ry"); }
        tilt = nt;
        if (nt) {
          const r = nt.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height, m = Number(nt.dataset.tilt) || 8;
          nt.style.setProperty("--rx", `${(0.5 - py) * 2 * m}deg`); nt.style.setProperty("--ry", `${(px - 0.5) * 2 * m}deg`);
          nt.style.setProperty("--mx", `${px * 100}%`); nt.style.setProperty("--my", `${py * 100}%`);
        }
        const nm = t.closest<HTMLElement>("[data-magnetic]");
        if (mag && mag !== nm) gsap.to(mag, { x: 0, y: 0, duration: 0.4, ease: "power3.out" });
        mag = nm;
        if (nm) { const r = nm.getBoundingClientRect(); gsap.to(nm, { x: (e.clientX - r.left - r.width / 2) * 0.12, y: (e.clientY - r.top - r.height / 2) * 0.2, duration: 0.3 }); }
      };
      const leave = () => gsap.to(d, { autoAlpha: 0, duration: 0.2 });
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => { window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
    });
    return () => mm.revert();
  }, []);
  return (
    <div ref={drop} aria-hidden="true" className="pointer-events-none invisible fixed left-0 top-0 z-[95] size-0">
      <div className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-mango/90" />
      <span className="absolute -translate-x-1/2 -translate-y-1/2 text-base font-bold text-ink" />
    </div>
  );
}
