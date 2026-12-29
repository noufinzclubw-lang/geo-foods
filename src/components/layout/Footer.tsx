import Link from "next/link";
import { site } from "@/content/site";
import { products } from "@/content/products";
import { CallLink } from "./TrackedLink";
import { JuiceWordmark } from "./JuiceWordmark";

const L = "inline-flex min-h-11 items-center hover:text-pineapple";
export function Footer() {
  const { address: a, phones } = site;
  return (
    <footer className="relative overflow-hidden bg-geo-char pb-20 pt-20 text-white md:pb-0">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1.3fr_1.3fr_1.6fr]">
        <nav aria-label="Footer"><h2 className="mb-3 text-xl">Explore</h2><ul>
          {[["Our Story", "/our-story"], ["Products", "/products"], ["Process", "/#process"], ["Bulk & Export", "/bulk-order"], ["Contact", "/contact"], ["Privacy", "/privacy"]].map(([l, h]) => <li key={h}><Link className={L} href={h}>{l}</Link></li>)}
        </ul></nav>
        <div><h2 className="mb-3 text-xl">Products</h2><ul>{products.map((p) => <li key={p.slug}><Link className={L} href={`/products/${p.slug}`}>{p.short}</Link></li>)}</ul></div>
        <div><h2 className="mb-3 text-xl">Call or write</h2><ul>
          {[phones.sales, phones.care, phones.office].map((p) => <li key={p.tel}><CallLink tel={p.tel} className={L}>{p.label}: {p.display}</CallLink></li>)}
          {site.emails.map((e) => <li key={e}><a className={L} href={`mailto:${e}`}>{e}</a></li>)}
        </ul></div>
        <div><h2 className="mb-3 text-xl">Visit</h2>
          <address className="not-italic leading-relaxed">{site.name}<br />{a.street}<br />{a.district}, {a.region}<br />{a.country}, PIN {a.pin}</address>
          <p className="mt-4">FSSAI accredited{site.fssai && <>. Licence no. {site.fssai}</>}</p>
          {site.social.facebook && <a className={L} href={site.social.facebook}>Facebook</a>}
        </div>
      </div>
      <JuiceWordmark />
      <div className="bg-geo-maroon"><p className="wrap max-w-none py-4 text-base">© {new Date().getFullYear()} {site.name}</p></div>
    </footer>
  );
}
