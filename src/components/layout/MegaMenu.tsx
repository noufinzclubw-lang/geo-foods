"use client";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/content/products";
import { ProductImage } from "@/components/products/ProductImage";

export function MegaMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  const [active, setActive] = useState(products[0]);
  return (
    <div id="mega" inert={!open} style={{ backgroundColor: active.color, color: active.dark ? "#fff" : "#1D1B1A" }}
      className={`absolute inset-x-0 top-full overflow-hidden transition-[clip-path,background-color,visibility] duration-500 ease-out ${open ? "visible [clip-path:ellipse(140%_130%_at_50%_0%)]" : "invisible [clip-path:ellipse(70%_0%_at_50%_0%)]"}`}>
      <ul className="wrap grid grid-cols-5 gap-4 py-8">
        {products.map((p) => (
          <li key={p.slug}>
            <Link href={`/products/${p.slug}`} onClick={onNavigate} onMouseEnter={() => setActive(p)} onFocus={() => setActive(p)} className="group block rounded-2xl p-3">
              <span className="relative grid h-44 place-items-center">
                <span aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,#ffffffe6,transparent)]" />
                <ProductImage product={p} decorative className="relative h-40 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105" />
              </span>
              <span className="mt-3 block font-bold leading-tight">{p.name}</span><span className="block text-base">{p.format}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
