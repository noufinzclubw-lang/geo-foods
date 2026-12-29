import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getProduct, products } from "@/content/products";
import { site } from "@/content/site";
import { Art } from "@/components/art/Art";
import { AddButton } from "@/components/enquiry/AddButton";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { JsonLd } from "@/components/layout/JsonLd";
import { WaLink } from "@/components/layout/TrackedLink";
import { photo, ProductImage } from "@/components/products/ProductImage";
import { TiltImage } from "@/components/products/TiltImage";
import { WaveDivider } from "@/components/scroll/WaveDivider";
import { breadcrumbs, meta } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P) {
  const p = getProduct((await params).slug);
  return p ? meta(`${p.name}, ${p.format}`, `${p.line} ${p.format} from Geo Food Products, Kerala. Ask for a bulk quote.`, `/products/${p.slug}`, p.slug) : {};
}
export default async function Page({ params }: P) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const next = products[(products.indexOf(p) + 1) % products.length];
  const gallery = (p.gallery ?? []).map(photo).filter((x) => x !== undefined);
  return (
    <>
      <JsonLd data={breadcrumbs(["Products", "/products"], [p.name, `/products/${p.slug}`])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: `${p.name}, ${p.format}`, description: p.body, category: p.kind, url: `${site.url}/products/${p.slug}`, image: `${site.url}/og/${p.slug}`, brand: { "@type": "Brand", name: p.name.startsWith("Mexica") ? "Mexica" : "Planter's Passion" }, manufacturer: { "@type": "Organization", name: site.name } }} />
      <section data-product style={{ backgroundColor: p.color, "--stroke": p.dark ? "#ffffff55" : "#ffffffb3" } as React.CSSProperties} className={`relative overflow-hidden pb-32 pt-28 lg:min-h-svh lg:pb-40 lg:pt-32 ${p.dark ? "text-white" : "text-ink"}`}>
        <span aria-hidden className="outline-word display pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[32vw]">{p.word}</span>
        <Art name={p.fruit} className="absolute left-[43%] bottom-[12%] w-[24vw] -rotate-12 max-lg:hidden lg:w-[8vw]" /><Art name={p.fruit} className="absolute -right-[4%] top-[14%] w-[26vw] rotate-12 lg:w-[12vw]" />
        <div className="wrap relative grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-6"><TiltImage product={p} priority className="h-[46svh] min-h-[300px] lg:h-[70svh]" />
            {p.image && !photo(p.image) && <p className="mx-auto mt-4 text-center text-base font-semibold">Illustration. The actual pack looks different.</p>}</div>
          <div className="lg:order-1 lg:col-span-6">
            <h1 className="h-page">{p.name}</h1><p className="mt-4 text-xl font-bold">{p.format}</p>
            <p className="lede mt-6 max-w-[40ch] font-semibold">{p.line}</p><p className="mt-4 max-w-[48ch]">{p.body}</p>
            <p className="mt-4 font-semibold">Ask for case sizes and availability.</p>
            <div className="mt-8 flex flex-wrap gap-3"><EnquireLink slug={p.slug} className={p.dark ? "btn-white" : "btn-ink"} /><WaLink href={waLink(`Hello Geo Foods, I'd like a quote for ${p.name} (${p.format}).`)} className="btn btn-wa"><MessageCircle size={20} aria-hidden />WhatsApp</WaLink><AddButton slug={p.slug} className="btn-line" /></div>
          </div>
        </div>
        <WaveDivider color={gallery.length ? "#FAFAFA" : next.color} />
      </section>
      {gallery.length > 0 && <section className="wrap flex justify-center py-20">{gallery.map((g) => <Image key={g.src} src={g.src} width={g.width} height={g.height} alt={`${p.name}, another view`} className="h-[420px] w-auto" />)}</section>}
      <Link href={`/products/${next.slug}`} data-cursor="View" style={{ backgroundColor: next.color }} className={`group block overflow-hidden ${next.dark ? "text-white" : "text-ink"}`}>
        <div className="wrap flex items-center justify-between gap-6 py-14 md:py-20">
          <div><p className="font-bold">Next product</p><p className="display h-sec mt-2">{next.name}</p><p className="mt-3 flex items-center gap-2 font-bold">{next.format}<ArrowRight aria-hidden className="transition-transform group-hover:translate-x-2" /></p></div>
          <div className="relative shrink-0"><div aria-hidden className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,#ffffffe6,transparent)]" /><ProductImage product={next} decorative className="relative h-40 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-6 md:h-72" /></div>
        </div>
      </Link>
    </>
  );
}
