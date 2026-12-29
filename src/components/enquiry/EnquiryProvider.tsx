"use client";
import { useSyncExternalStore } from "react";
import type { Item } from "@/lib/schema";
import { canAnimate, gsap } from "@/lib/motion";

/** Shared list of products being enquired about. Lives in sessionStorage; no React context needed. */
const KEY = "geo-enquiry-items";
const EMPTY: Item[] = [];
let items: Item[] = EMPTY;
let loaded = false;
const subs = new Set<() => void>();

export function readSession<T>(key: string): T | null {
  try { return JSON.parse(sessionStorage.getItem(key) ?? "null") as T | null; } catch { return null; }
}
export function writeSession(key: string, value: unknown) {
  try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode or full: carry on without saving */ }
}
function snapshot() {
  if (!loaded) { loaded = true; const s = readSession<Item[]>(KEY); if (Array.isArray(s)) items = s; }
  return items;
}
export function setItems(next: Item[]) {
  items = next; loaded = true;
  writeSession(KEY, next);
  subs.forEach((f) => f());
}
export const addItem = (slug: string) => {
  if (!snapshot().some((i) => i.slug === slug)) setItems([...items, { slug, qty: "", unit: "cases" }]);
};
export const removeItem = (slug: string) => setItems(snapshot().filter((i) => i.slug !== slug));
export const updateItem = (slug: string, patch: Partial<Item>) => setItems(snapshot().map((i) => (i.slug === slug ? { ...i, ...patch } : i)));
export const useEnquiryItems = () =>
  useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, snapshot, () => EMPTY);

/** Sends the pack's picture along an arc to whichever enquiry button is visible. */
export function flyToEnquiry(slug: string, near: Element) {
  window.dispatchEvent(new Event("show-header"));
  if (!canAnimate()) return;
  const src = (near.closest("[data-product]") ?? document).querySelector<SVGElement | HTMLImageElement>(`[data-pack="${slug}"]`);
  const target = [...document.querySelectorAll<HTMLElement>("[data-enquiry-target]")].find((t) => t.offsetWidth > 0);
  if (!src || !target) return;
  const a = src.getBoundingClientRect(), b = target.getBoundingClientRect();
  const ghost = src.cloneNode(true) as HTMLElement;
  ghost.removeAttribute("data-pack");
  ghost.setAttribute("aria-hidden", "true");
  Object.assign(ghost.style, { position: "fixed", left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, zIndex: "90", pointerEvents: "none", margin: "0" });
  document.body.append(ghost);
  const x = b.left + b.width / 2 - a.left - a.width / 2;
  const y = Math.max(20, b.top > window.innerHeight ? window.innerHeight - 40 : b.top + b.height / 2) - a.top - a.height / 2;
  gsap.timeline({ onComplete: () => { ghost.remove(); gsap.fromTo(target, { scale: 1.12 }, { scale: 1, duration: 0.4, ease: "power3.out", clearProps: "scale" }); } })
    .to(ghost, { x, duration: 0.8, ease: "power1.in" }, 0)
    .to(ghost, { y, duration: 0.8, ease: "power3.out" }, 0)
    .to(ghost, { scale: 0.08, rotation: 30, duration: 0.8, ease: "power2.in" }, 0);
}
