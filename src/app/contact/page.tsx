import { mapQuery, site } from "@/content/site";
import { ContactForm } from "@/components/enquiry/ContactForm";
import { JsonLd } from "@/components/layout/JsonLd";
import { PageHead } from "@/components/layout/PageHead";
import { CallLink } from "@/components/layout/TrackedLink";
import { breadcrumbs, meta } from "@/lib/seo";
export const metadata = meta("Contact", "Call, email or visit Geo Food Products at Adooparambu, Muvattupuzha, Ernakulam District, Kerala. Sales: +91 89433 38872.", "/contact");
export default function Page() {
  const a = site.address;
  return (
    <>
      <JsonLd data={breadcrumbs(["Contact", "/contact"])} />
      <PageHead title="Talk to us in Muvattupuzha." art="passion" />
      <section className="wrap grid gap-14 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="h-sec text-geo-red-deep">Call</h2>
          <ul className="mt-4">{Object.values(site.phones).map((p) => <li key={p.tel} className="border-b-2 border-ink/10"><CallLink tel={p.tel} className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 py-3 text-ink hover:text-geo-red-deep"><span>{p.label}</span><span className="display text-2xl">{p.display}</span></CallLink></li>)}</ul>
          <h2 className="mt-12 text-3xl text-ink">Email</h2><ul className="mt-2">{site.emails.map((e) => <li key={e}><a href={`mailto:${e}`} className="link link-on inline-flex min-h-11 items-center">{e}</a></li>)}</ul>
          <h2 className="mt-12 text-3xl text-ink">Visit</h2><address className="mt-3 not-italic">{site.name}<br />{a.street}<br />{a.district}, {a.region}<br />{a.country}, PIN {a.pin}</address>
          <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer" className="link link-on mt-2 inline-flex min-h-11 items-center">Open in Google Maps</a>
        </div>
        <div className="lg:col-span-6"><h2 className="h-sec mb-6 text-ink">Write</h2><ContactForm /></div>
      </section>
      <iframe title="Map showing Geo Food Products in Muvattupuzha" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[420px] w-full border-0" />
    </>
  );
}
