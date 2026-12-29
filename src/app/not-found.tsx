import Link from "next/link";
import { Art } from "@/components/art/Art";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <section className="relative grid min-h-svh items-center overflow-hidden bg-[linear-gradient(155deg,#A90C25,#C8102E_50%,#ED1A3B_115%)] py-32 text-white">
      <Art name="ring" className="absolute -bottom-[14%] -right-[8%] w-[60vw] md:w-[38vw]" />
      <div className="wrap relative"><h1 className="h-page max-w-[10ch]">This one&apos;s been squeezed dry.</h1><p className="lede mt-6">The page you wanted is not here.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn btn-white">Go home</Link><Link href="/products" className="btn btn-ink">See the range</Link></div></div>
    </section>
  );
}
