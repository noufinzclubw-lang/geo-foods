import { JsonLd } from "@/components/layout/JsonLd";
import { PageHead } from "@/components/layout/PageHead";
import { ProductGrid } from "@/components/products/ProductGrid";
import { breadcrumbs, meta } from "@/lib/seo";
export const metadata = meta("Fruit drinks and bulk pulp", "Mexica mango and apple drinks, Planter's Passion passion fruit beverage and bulk fruit pulp. Made in Kerala for retailers and mango drink distributors.", "/products");
export default function Page() {
  return (<><JsonLd data={breadcrumbs(["Products", "/products"])} /><PageHead title="Pick your fruit." intro="Bottles and cartons for the shelf, and pulp by the pack for business." art="mango" /><section className="wrap py-16 md:py-24"><ProductGrid /></section></>);
}
