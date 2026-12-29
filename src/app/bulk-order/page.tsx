import { copy } from "@/content/site";
import { LazyEnquiryForm } from "@/components/enquiry/LazyEnquiryForm";
import { JsonLd } from "@/components/layout/JsonLd";
import { PageHead } from "@/components/layout/PageHead";
import { breadcrumbs, meta } from "@/lib/seo";
export const metadata = meta("Bulk fruit pulp supplier in India", "Bulk orders and export of fruit drinks and pineapple, guava and mango pulp, in 50 kg and 65 kg packs. Send an enquiry to Geo Foods on WhatsApp.", "/bulk-order");
export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Bulk & Export", "/bulk-order"])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: copy.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHead title={copy.bulk.title} intro={copy.bulk.body} wave="#F6C326" />
      <section className="bg-pineapple py-16 text-ink md:py-24"><div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5"><h2 className="h-sec">How it works</h2>
          <ol className="mt-8 grid gap-7">{copy.steps.map((s, i) => <li key={s.title} className="grid grid-cols-[3.5rem_1fr]"><span aria-hidden className="display text-5xl text-geo-red-deep">{i + 1}</span><div><h3 className="text-2xl">{s.title}</h3><p className="mt-2 max-w-[38ch]">{s.body}</p></div></li>)}</ol>
          <p className="mt-10 max-w-[42ch] font-semibold">{copy.bulk.packing}</p></div>
        <div className="lg:col-span-7"><LazyEnquiryForm /></div>
      </div></section>
      <section className="wrap grid gap-8 py-20 md:py-32 lg:grid-cols-12"><h2 className="h-sec text-geo-red-deep lg:col-span-5">Questions buyers ask</h2>
        <div className="lg:col-span-7">{copy.faq.map((f) => <details key={f.q} className="group border-b-2 border-ink/15"><summary className="flex min-h-16 list-none items-center justify-between gap-4 py-4 text-xl font-bold text-ink [&::-webkit-details-marker]:hidden">{f.q}<span aria-hidden className="text-3xl text-geo-red-deep transition-transform group-open:rotate-45">+</span></summary><p className="pb-6">{f.a}</p></details>)}</div></section>
    </>
  );
}
