"use client";
import { Flip } from "gsap/Flip";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { products } from "@/content/products";
import { canAnimate, gsap } from "@/lib/motion";
import { ProductCard } from "./ProductCard";
const filters = ["All", "Bottles", "Cartons", "Bulk"] as const;
export function ProductGrid() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const grid = useRef<HTMLDivElement>(null);
  const pick = (next: typeof f) => {
    if (next === f) return;
    if (!canAnimate()) return setF(next);
    gsap.registerPlugin(Flip);
    const cells = () => gsap.utils.toArray<HTMLElement>(grid.current!.children);
    const state = Flip.getState(cells());
    flushSync(() => setF(next));
    Flip.from(state, { targets: cells(), duration: 0.6, ease: "power3.out", scale: false, onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.45 }) });
  };
  const shown = products.filter((p) => f === "All" || p.kind === f);
  return (
    <>
      <div role="group" aria-label="Filter products" className="mb-10 flex flex-wrap gap-2">
        {filters.map((x) => <button key={x} type="button" aria-pressed={x === f} onClick={() => pick(x)} className={`btn !min-h-11 !px-5 !py-2 ${x === f ? "btn-red" : "btn-line"}`}>{x}</button>)}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} products shown</p>
      <div ref={grid} className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{shown.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
    </>
  );
}
