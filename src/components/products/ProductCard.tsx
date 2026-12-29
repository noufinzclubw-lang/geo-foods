import Link from "next/link";
import type { Product } from "@/content/products";
import { AddButton } from "@/components/enquiry/AddButton";
import { Art } from "@/components/art/Art";
import { ProductImage } from "./ProductImage";
const bits = [["left-[4%] top-[8%] w-[26%]", "-16px", "-14px"], ["right-[4%] top-[34%] w-[20%]", "18px", "-8px"], ["left-[8%] bottom-[8%] w-[17%]", "-16px", "14px"]];
export function ProductCard({ product: p }: { product: Product }) {
  return (
    <article data-product data-flip-id={p.slug} className="card flex flex-col">
      <Link href={`/products/${p.slug}`} data-tilt="8" data-cursor="View" className="block">
        <div className="tilt relative grid h-[400px] place-items-center overflow-hidden rounded-[1.75rem]" style={{ backgroundColor: p.color }}>
          <div aria-hidden className="absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,#fffffff2,#ffffff80_50%,transparent)]" />
          {bits.map(([c, dx, dy], i) => <div key={i} aria-hidden className={`card-bit absolute ${c}`} style={{ "--dx": dx, "--dy": dy } as React.CSSProperties}><Art name={p.fruit} className="h-auto w-full" /></div>)}
          <div aria-hidden className="card-shadow absolute bottom-[34px] h-5 w-36 rounded-full bg-black/35 blur-md" />
          <ProductImage product={p} decorative className="card-pack relative h-[320px]" />
          <div aria-hidden className="card-shine absolute inset-0" />
        </div>
        <h2 className="mt-5 text-3xl text-ink">{p.name}</h2><p className="mt-1">{p.format}</p>
      </Link>
      <div className="mt-4"><AddButton slug={p.slug} className="btn-red" /></div>
    </article>
  );
}
