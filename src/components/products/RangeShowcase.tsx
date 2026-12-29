"use client";
import Link from "next/link";
import { useRef } from "react";
import { getProduct, rangeSlugs, type Product } from "@/content/products";
import { AddButton } from "@/components/enquiry/AddButton";
import { Art } from "@/components/art/Art";
import { DESKTOP, gsap, useGSAP } from "@/lib/motion";
import { TiltImage } from "./TiltImage";

const range = rangeSlugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));
const bits = [["left-[4%] top-[16%] w-[22vw] lg:w-[11vw]", 1.5], ["right-[3%] top-[12%] w-[17vw] lg:w-[8vw]", -1], ["right-[8%] bottom-[7%] w-[26vw] lg:w-[14vw]", 2.2]] as const;

/** Pinned horizontal scroll on desktop with a morphing background; stacked cards that snap over each other on mobile. */
export function RangeShowcase() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      const stage = root.current!.firstElementChild as HTMLElement;
      const n = range.length;
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stage, pin: true, scrub: 0.6, start: "top top", end: () => `+=${window.innerWidth * (n - 1)}`, invalidateOnRefresh: true } });
      tl.to(track.current, { x: () => -window.innerWidth * (n - 1), duration: n - 1 }, 0);
      range.slice(1).forEach((p, i) => tl.to(stage, { backgroundColor: p.color, duration: 0.5 }, i + 0.25));
      gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((panel, i) => {
        panel.querySelectorAll<HTMLElement>("[data-depth]").forEach((b) => {
          const d = Number(b.dataset.depth) * 9;
          tl.fromTo(b, { x: `${d}vw`, rotation: -20 }, { x: `${-d}vw`, rotation: 25, duration: 2, immediateRender: false }, i - 1);
        });
        tl.fromTo(panel.querySelector("[data-word]"), { x: "24vw" }, { x: "-24vw", duration: 2, immediateRender: false }, i - 1);
      });
    });
  }, { scope: root });
  return (
    <div ref={root}>
      <section aria-label="The range" className="lg:motion-safe:h-svh lg:motion-safe:overflow-hidden" style={{ backgroundColor: range[0].color }}>
        <div ref={track} className="lg:motion-safe:flex lg:motion-safe:h-full lg:motion-safe:w-max">
          {range.map((p) => (
            <article key={p.slug} data-panel data-product style={{ "--panel": p.color, "--stroke": p.dark ? "#ffffff66" : "#ffffffb3" } as React.CSSProperties}
              className={`relative grid min-h-svh content-center overflow-hidden bg-[var(--panel)] py-20 max-lg:motion-safe:sticky max-lg:motion-safe:top-0 lg:w-full lg:motion-safe:w-screen lg:motion-safe:overflow-visible lg:motion-safe:bg-transparent ${p.dark ? "text-white" : "text-ink"}`}>
              <span data-word aria-hidden className="outline-word display pointer-events-none absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[34vw] lg:top-1/2 lg:text-[30vw]">{p.word}</span>
              {bits.map(([c, d], i) => <div key={i} data-depth={d} className={`absolute ${c}`}><Art name={p.fruit} className="h-auto w-full" /></div>)}
              <div className="wrap relative grid items-center gap-6 lg:grid-cols-12">
                <div className="lg:order-2 lg:col-span-5 lg:col-start-5"><TiltImage product={p} className="h-[40svh] lg:h-[66svh]" /></div>
                <div className="lg:order-1 lg:col-span-4 lg:row-start-1"><h2 className="text-[clamp(2.1rem,4.4vw,4.5rem)]">{p.name}</h2><p className="mt-2 font-bold">{p.format}</p></div>
                <div className="lg:order-3 lg:col-span-3 lg:col-start-10"><p className="lede font-semibold">{p.line}</p>
                  <div className="mt-5 flex flex-wrap gap-3 lg:flex-col lg:items-start"><AddButton slug={p.slug} className={p.dark ? "btn-white" : "btn-ink"} /><Link href={`/products/${p.slug}`} className="btn btn-line">View details</Link></div></div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
