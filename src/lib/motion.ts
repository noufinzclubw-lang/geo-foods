"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import type Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });
export { gsap, ScrollTrigger, SplitText, useGSAP };

export const MOTION = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = `${MOTION} and (min-width: 1024px)`;
export const canAnimate = () => window.matchMedia(MOTION).matches;

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { lenis = l; };
export const getLenis = () => lenis;
export function scrollToTarget(target: string | number, immediate = false) {
  if (lenis) return lenis.scrollTo(target, { immediate, force: true });
  if (typeof target === "number") window.scrollTo(0, target);
  else document.querySelector(target)?.scrollIntoView();
}

/** Declarative scrubbed steps, read by ScrollFilm. Times run 0 to 1 over the film. */
export type Step = { at: number; dur: number; from?: gsap.TweenVars; to: gsap.TweenVars };
export function buildScrub(tl: gsap.core.Timeline, root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-scrub]").forEach((el) => {
    (JSON.parse(el.dataset.scrub!) as Step[]).forEach((s, i) => {
      const to = { ...s.to, duration: s.dur };
      if (s.from) tl.fromTo(el, s.from, { ...to, immediateRender: i === 0 }, s.at);
      else tl.to(el, to, s.at);
    });
  });
}
