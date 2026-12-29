import { site } from "@/content/site";
import { PageHead } from "@/components/layout/PageHead";
import { meta } from "@/lib/seo";
export const metadata = meta("Privacy", "What the Geo Food Products enquiry forms collect, why, and how to ask for your details to be removed.", "/privacy");
const parts = [
  ["What we collect", "The bulk enquiry form asks for your name, business name and type, WhatsApp number, delivery place, the products and quantities you want, and when you need them. Email and message are optional. The contact form asks for your name, number and message."],
  ["Why we collect it", "We use these details to reply to your enquiry and prepare a quote. We contact you only if you tick the box that allows it."],
  ["Where it goes", "Your enquiry may be passed to the system our sales team uses to manage enquiries. If you tap \"Send on WhatsApp\", the message is sent through WhatsApp, whose own privacy policy applies."],
  ["What stays on your device", "While you fill in the form, your entries are kept in your browser tab so that you do not lose them. They are cleared when you close the tab."],
  ["Measurement and maps", "If analytics are switched on, Google Analytics or Meta Pixel may record visits and button taps. The contact page loads a Google map."],
];
export default function Page() {
  return (<><PageHead title="Privacy, in plain words." /><section className="wrap max-w-4xl py-16 md:py-24">
    <p className="mb-10 rounded-2xl bg-pineapple p-5 font-bold text-ink">Draft for review by Geo Food Products before launch.</p>
    {parts.map(([t, b]) => <div key={t} className="mb-9"><h2 className="text-3xl text-ink">{t}</h2><p className="mt-3">{b}</p></div>)}
    <h2 className="text-3xl text-ink">Ask us to remove your details</h2><p className="mt-3">Write to <a className="link link-on" href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a> and tell us which enquiry you mean.</p></section></>);
}
