"use client";
import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/motion";
export function JuiceWordmark() {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.fromTo("[data-juice]", { y: 260, x: -400 }, { y: 0, x: 0, duration: 2, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 92%" } });
    });
  }, { scope: ref });
  const text = <text x="600" y="205" textAnchor="middle" fontSize="238" fontWeight="800" letterSpacing="-12" fontFamily="var(--font-display)">Geo Foods</text>;
  return (
    <svg ref={ref} viewBox="0 0 1200 250" aria-hidden="true" className="mt-10 block w-full">
      <defs><linearGradient id="g-juice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFD94F" /><stop offset=".55" stopColor="#FBA81C" /><stop offset="1" stopColor="#EE7A0E" /></linearGradient><clipPath id="wordmark">{text}</clipPath></defs>
      <g fill="#4d4b48">{text}</g>
      <g clipPath="url(#wordmark)"><path data-juice d="M-400 12q100-40 200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0t200 0V260H-400Z" fill="url(#g-juice)" /></g>
    </svg>
  );
}
