import { copy } from "@/content/site";
import { LazyEnquiryForm } from "@/components/enquiry/LazyEnquiryForm";
export function BulkSection() {
  const b = copy.bulk;
  return (
    <section className="bg-geo-red-deep py-24 text-white md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5"><div className="lg:sticky lg:top-28">
          <h2 className="h-sec">{b.title}</h2><p className="lede mt-6">{b.body}</p>
          <h3 className="mt-10 text-2xl">Who we supply</h3>
          <ul className="display mt-3 text-[clamp(1.6rem,2.6vw,2.5rem)] leading-[1.25] text-pineapple">{b.buyers.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="mt-8 max-w-[42ch]">{b.packing}</p>
        </div></div>
        <div className="lg:col-span-7"><LazyEnquiryForm /></div>
      </div>
    </section>
  );
}
