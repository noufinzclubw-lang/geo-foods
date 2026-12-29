import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Analytics } from "@/components/layout/Analytics";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Interactions } from "@/components/layout/Interactions";
import { JsonLd } from "@/components/layout/JsonLd";
import { PageWipe } from "@/components/layout/PageWipe";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SmoothScroll } from "@/components/scroll/SmoothScroll";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-bricolage" });
const body = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Geo Foods", template: "%s | Geo Foods" },
};
export const viewport: Viewport = { themeColor: "#C8102E" };

const org = {
  "@context": "https://schema.org", "@type": "Organization", name: site.name, alternateName: site.short, url: site.url, foundingDate: String(site.founded),
  founder: { "@type": "Person", name: site.founder }, telephone: site.phones.sales.tel, email: site.emails[0],
  address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: "Muvattupuzha", addressRegion: "Kerala", postalCode: "686661", addressCountry: "IN" },
  contactPoint: [site.phones.sales, site.phones.care].map((p) => ({ "@type": "ContactPoint", contactType: p.label.toLowerCase(), telephone: p.tel })),
};
// Decides before first paint whether the loader shows: home page, once per session, motion allowed.
const loaderScript = `try{if(location.pathname==='/'&&!location.hash&&!sessionStorage.getItem('geo-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('loading');sessionStorage.setItem('geo-seen','1')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
        <a href="#main" className="fixed left-4 top-3 z-[110] -translate-y-24 rounded-full bg-ink px-5 py-3 font-bold text-white focus:translate-y-0">Skip to content</a>
        <JsonLd data={org} />
        <SmoothScroll />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <WhatsAppButton />
        <PageWipe />
        <Interactions />
        <Analytics />
      </body>
    </html>
  );
}
