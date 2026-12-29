import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Art } from "@/components/art/Art";
import { JsonLd } from "@/components/layout/JsonLd";
import { PageHead } from "@/components/layout/PageHead";
import { photo } from "@/components/products/ProductImage";
import { breadcrumbs, meta } from "@/lib/seo";
export const metadata = meta("Our story: pineapple processing in Muvattupuzha", "Founded in 1987 by George Varghese, Geo Food Products specialises in pineapple and makes, supplies and exports processed fruit from Muvattupuzha, Kerala.", "/our-story");
export default function Page() {
  const pour = photo("midslider");
  return (
    <>
      <JsonLd data={breadcrumbs(["Our Story", "/our-story"])} />
      <PageHead title="It began with pineapples." intro={`${site.founder} founded ${site.name} in ${site.founded}, in Kerala.`} art="pineapple" />
      <section className="wrap grid gap-10 py-20 md:py-32 lg:grid-cols-12">
        <p className="display text-[clamp(7rem,22vw,20rem)] leading-[.8] text-geo-red lg:col-span-7">1987</p>
        <div className="grid content-end gap-5 lg:col-span-4 lg:col-start-9">
          <p className="lede">Mr. George Varghese started the company with the fruit his part of Kerala is known for.</p>
          <p>Today Geo Food Products is a manufacturer, supplier and exporter of processed fruit products in India. We still work from Adooparambu in Muvattupuzha, Ernakulam District.</p>
        </div>
      </section>
      <section className="relative overflow-hidden bg-pineapple py-24 text-ink md:py-36">
        {pour ? <Image src={pour.src} width={pour.width} height={pour.height} alt="A stream of fruit juice being poured" sizes="50vw" className="absolute inset-y-0 right-0 h-full w-1/2 object-cover max-lg:relative max-lg:mb-10 max-lg:h-72 max-lg:w-full" />
          : <Art name="swirl" className="absolute -right-[18%] top-[-6%] w-[92vw] max-lg:opacity-40 lg:w-[66vw]" />}
        <div className="wrap relative"><div className="lg:max-w-[46%]">
          <h2 className="h-sec">The King of Fruits is our speciality.</h2>
          <p className="lede mt-6">We make several fruit products, and pineapple is the one we know best.</p>
          <p className="mt-4">The fruit is a source of vitamins A, B and C, of calcium, magnesium, potassium and iron, and of the enzyme bromelain.</p>
        </div></div>
      </section>
      <section className="wrap grid gap-x-10 gap-y-14 py-24 md:py-36 lg:grid-cols-12">
        <h2 className="h-sec text-geo-red-deep lg:col-span-8">Good fruit, watched all the way.</h2>
        <div className="lg:col-span-5 lg:col-start-2"><h3 className="text-3xl text-ink">Quality</h3><p className="mt-4">Fruit is hand-picked direct from farms. Agronomists and food technologists monitor safety and hygiene through production, packaging and logistics. Geo Food Products is FSSAI accredited.</p></div>
        <div className="lg:col-span-5 lg:mt-24"><h3 className="text-3xl text-ink">People</h3><p className="mt-4">Our modern production unit is run by food-processing specialists. When you call about an order, you speak to our own sales team in Muvattupuzha.</p></div>
        <div className="flex flex-wrap gap-3 lg:col-span-10 lg:col-start-2"><Link href="/products" className="btn btn-red">See the range</Link><Link href="/bulk-order" className="btn btn-line">Get a bulk quote</Link></div>
      </section>
    </>
  );
}
