import type { Product } from "@/content/products";
import { ProductImage } from "./ProductImage";
/** Pack on a light glow (soft-edged cut-outs look bad on dark), tilting with the pointer. */
export function TiltImage({ product, className = "", priority }: { product: Product; className?: string; priority?: boolean }) {
  return (
    <div data-tilt="10" data-cursor="View" className="relative grid place-items-center">
      <div aria-hidden className="absolute inset-[-12%] rounded-full bg-[radial-gradient(closest-side,#fffffff2,#fff6d8b3_45%,transparent)]" />
      <div className="tilt relative"><ProductImage product={product} className={className} priority={priority} /></div>
    </div>
  );
}
