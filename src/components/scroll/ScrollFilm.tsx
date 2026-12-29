"use client";
import { useRef, type ReactNode } from "react";
import manifest from "../../../public/frames/manifest.json";
import { createFilm } from "@/lib/film";
import { buildScrub, gsap, MOTION, useGSAP } from "@/lib/motion";

type Props = {
  sequence: string;
  /** Total height of the scene in vh, including the pinned screen. */
  length: number;
  captions?: { title: string; body: string }[];
  /** Layered scene, shown while this sequence is not in the manifest. */
  fallback: ReactNode;
  overlay?: ReactNode;
  className?: string;
  id?: string;
  label: string;
};
export function ScrollFilm({ sequence, length, captions, fallback, overlay, className = "", id, label }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const counts = (manifest as Record<string, { d: number; m: number }>)[sequence];

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const film = counts && canvas.current ? createFilm(canvas.current, sequence, counts) : null;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: () => film?.draw(tl.progress()),
        scrollTrigger: { trigger: stage.current, start: "top top", end: () => `+=${(window.innerHeight * (length - 100)) / 100}`, pin: true, scrub: 0.6 },
      });
      tl.set({}, {}, 1); // fixes the timeline length at 1
      buildScrub(tl, stage.current!);
      // vh/vw steps are resolved to pixels once, so record them again when the width changes.
      let width = window.innerWidth;
      const resized = () => { if (window.innerWidth !== width) { width = window.innerWidth; tl.invalidate(); } };
      window.addEventListener("resize", resized);
      const off = () => window.removeEventListener("resize", resized);
      if (!film) return off;
      const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) film.load(); }, { rootMargin: "150% 0px" });
      const far = new IntersectionObserver(([e]) => { if (!e.isIntersecting) film.release(); }, { rootMargin: "300% 0px" });
      near.observe(root.current!);
      far.observe(root.current!);
      return () => { off(); near.disconnect(); far.disconnect(); film.destroy(); };
    });
  }, { scope: root });

  const n = captions?.length ?? 0;
  return (
    <div ref={root} id={id}>
      <section ref={stage} aria-label={label} className={`film relative h-svh min-h-[560px] overflow-hidden ${className}`}>
        {counts ? (
          <>
            <picture>
              <source media="(max-width: 767px)" srcSet={`/frames/${sequence}/m/0001.webp`} />
              <img src={`/frames/${sequence}/d/0001.webp`} alt="" className="absolute inset-0 size-full object-cover" />
            </picture>
            <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25" />
          </>
        ) : fallback}
        {overlay}
        {captions && (
          <ol className="wrap pointer-events-none absolute inset-x-0 bottom-[max(6rem,13svh)] h-52 motion-reduce:relative motion-reduce:inset-auto motion-reduce:grid motion-reduce:h-auto motion-reduce:gap-8 motion-reduce:pb-24 motion-reduce:pt-[60svh]">
            {captions.map((c, i) => {
              const at = i / n, fade = 0.22 / n;
              const steps = [{ at: i ? at : 0, dur: fade, from: { autoAlpha: i ? 0 : 1, y: i ? 50 : 0 }, to: { autoAlpha: 1, y: 0 } },
                ...(i < n - 1 ? [{ at: at + 1 / n - fade, dur: fade, to: { autoAlpha: 0, y: -50 } }] : [])];
              return (
                <li key={c.title} data-scrub={JSON.stringify(steps)} className="film-caption inset-x-[clamp(1.25rem,4vw,4rem)] bottom-0 flex items-end gap-5 md:gap-8">
                  <span aria-hidden className="display text-[clamp(4.5rem,13vw,12rem)] leading-[.75] text-pineapple">{i + 1}</span>
                  <div><h3 className="h-sec text-white">{c.title}</h3><p className="lede mt-3 max-w-[38ch] text-white">{c.body}</p></div>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
}
