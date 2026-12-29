"use client";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { copy } from "@/content/site";
import { Art } from "@/components/art/Art";
import { WaveDivider } from "@/components/scroll/WaveDivider";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/motion";

const Scene = dynamic(() => import("@/components/three/PineappleScene"), { ssr: false });
function capable() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if ((nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4 || nav.connection?.saveData) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch { return false; }
}
export function PineappleSection() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onUpdate: (s) => { progress.current = s.progress; }, onToggle: (s) => setVisible(s.isActive) });
      ScrollTrigger.create({ trigger: root.current, start: "top bottom+=60%", once: true, onEnter: () => setOn(capable()) });
      gsap.from("[data-callout]", { y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: "[data-callouts]", start: "top 85%", once: true } });
    });
  }, { scope: root });
  const { title, body, callouts } = copy.pineapple;
  return (
    <section ref={root} className="relative overflow-hidden bg-pineapple pb-40 pt-24 text-ink md:pb-56 md:pt-32">
      <div className="wrap grid items-center gap-x-10 gap-y-6 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:row-start-1"><h2 className="h-page">{title}</h2></div>
        <div className="relative mx-auto h-[62svh] min-h-[400px] w-full max-w-[560px] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:h-[82svh]">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(closest-side,#fff6c8,transparent)]" />
          <Art name="pineapple" className={`absolute inset-0 m-auto h-[86%] transition-opacity duration-500 ${ready ? "opacity-0" : ""}`} />
          {on && <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "" : "opacity-0"}`}><Scene progress={progress} visible={visible} onReady={() => setReady(true)} /></div>}
        </div>
        <div className="lg:col-span-6 lg:row-start-2">
          <p className="lede">{body}</p>
          <dl data-callouts className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {callouts.map((c) => <div key={c.name} data-callout className="border-t-[3px] border-ink pt-3"><dt className="display text-2xl">{c.name}</dt><dd className="mt-1">{c.body}</dd></div>)}
          </dl>
        </div>
      </div>
      <WaveDivider color="#1E2A78" />
    </section>
  );
}
