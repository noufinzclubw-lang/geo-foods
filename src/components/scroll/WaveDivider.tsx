"use client";
import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/motion";

const shape = (a: number) => `M0 60C240 ${60 - a} 480 ${60 - a} 720 60S1200 ${60 + a} 1440 60V121H0Z`;
/** The liquid edge between sections. `color` is the section below; it flexes with scroll speed. */
export function WaveDivider({ color, className = "" }: { color: string; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const path = ref.current!.querySelector("path")!;
      const s = { a: 26 };
      const to = gsap.quickTo(s, "a", { duration: 0.7, ease: "power3.out", onUpdate: () => path.setAttribute("d", shape(s.a)) });
      let last = window.scrollY, on = false;
      const settle = gsap.delayedCall(0.15, () => to(26)).pause();
      const scroll = () => {
        const v = window.scrollY - last;
        last = window.scrollY;
        if (!on) return;
        to(gsap.utils.clamp(-54, 54, 26 + v * 1.4));
        settle.restart(true);
      };
      const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; });
      io.observe(ref.current!);
      window.addEventListener("scroll", scroll, { passive: true });
      return () => { io.disconnect(); window.removeEventListener("scroll", scroll); };
    });
  }, { scope: ref });
  return (
    <svg ref={ref} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" style={{ color }}
      className={`pointer-events-none absolute inset-x-0 bottom-[-1px] z-10 block h-[clamp(40px,8vw,120px)] w-full ${className}`}>
      <path d={shape(26)} fill="currentColor" />
    </svg>
  );
}
