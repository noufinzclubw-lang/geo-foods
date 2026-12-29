"use client";
import Link from "next/link";
import { useRef } from "react";
import { copy } from "@/content/site";
import { gsap, MOTION, SplitText, useGSAP } from "@/lib/motion";
export function StoryStrip() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const s = SplitText.create("[data-words]", { type: "words", aria: "none" });
      gsap.fromTo(s.words, { opacity: 0.22 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "[data-words]", start: "top 78%", end: "bottom 48%", scrub: 0.4 } });
      return () => s.revert();
    });
  }, { scope: ref });
  return (
    <section ref={ref} className="bg-geo-paper py-28 md:py-48">
      <div className="wrap">
        <p data-words className="display max-w-[21ch] text-[clamp(2.1rem,5.4vw,5.5rem)] leading-[1.04] text-geo-red-deep md:ml-[8%]">{copy.story}</p>
        <Link href="/our-story" className="link link-on mt-10 inline-flex min-h-11 items-center text-xl md:ml-[8%]">Read our story</Link>
      </div>
    </section>
  );
}
