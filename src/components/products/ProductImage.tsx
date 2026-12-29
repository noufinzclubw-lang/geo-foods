import Image from "next/image";
import images from "@/content/images.json";
import type { Product } from "@/content/products";
import { Art } from "@/components/art/Art";

type Entry = { src: string; width: number; height: number };
export const photo = (name?: string | null): Entry | undefined => (name ? (images as Record<string, Entry>)[name.toLowerCase()] : undefined);

/** The one place a pack is drawn: the photo if it exists, otherwise the illustration. Size it by height, up to 520px. */
export function ProductImage({ product: p, className = "", priority, decorative }: { product: Product; className?: string; priority?: boolean; decorative?: boolean }) {
  const img = photo(p.image);
  const alt = decorative ? "" : `${p.name}, ${p.format}`;
  const cls = `max-h-[520px] w-auto max-w-full object-contain ${className}`;
  if (img) return <Image src={img.src} width={img.width} height={img.height} alt={alt} sizes="(max-width: 768px) 70vw, 410px" priority={priority} className={cls} data-pack={p.slug} />;
  return <Art name={p.art} label={alt || undefined} eager={priority} className={cls} data-pack={p.slug} />;
}
