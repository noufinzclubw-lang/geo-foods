import { Art, type ArtKey } from "@/components/art/Art";
import { photo } from "@/components/products/ProductImage";
import type { Step } from "@/lib/motion";
import Image from "next/image";

export type Layer = { art: ArtKey; /** real cut-out used instead of the drawing when it exists */ photo?: string; className: string; steps: Step[] };
/** Parallax scene that stands in for a film: same scroll progress, separate layers in depth. */
export function LayeredFallback({ background, layers, eager }: { background: string; layers: Layer[]; eager?: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden" style={{ background }}>
      {layers.map((l, i) => {
        const img = photo(l.photo);
        return (
          <div key={i} data-scrub={JSON.stringify(l.steps)} className={`absolute will-change-transform ${l.className}`}>
            {img ? <Image src={img.src} width={img.width} height={img.height} alt="" sizes="50vw" className="h-auto w-full" /> : <Art name={l.art} eager={eager} className="h-auto w-full" />}
          </div>
        );
      })}
    </div>
  );
}
