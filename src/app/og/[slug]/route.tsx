import { ImageResponse } from "next/og";
import { getProduct, products } from "@/content/products";
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => ["home", ...products.map((p) => p.slug)].map((slug) => ({ slug }));
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  const bg = p?.color ?? "#C8102E", fg = p && !p.dark ? "#1D1B1A" : "#fff";
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: bg, color: fg }}>
      <div style={{ fontSize: 44, fontWeight: 700 }}>Geo Foods</div>
      <div style={{ display: "flex", flexDirection: "column" }}><div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -4, maxWidth: 1000 }}>{p?.name ?? "Make your day fruitful."}</div><div style={{ fontSize: 38, marginTop: 28 }}>{p?.format ?? "Fruit drinks and processed fruit from Muvattupuzha, Kerala"}</div></div>
      <div style={{ position: "absolute", right: -110, top: -110, width: 340, height: 340, borderRadius: 340, border: "80px solid #F6C326", display: "flex" }} />
    </div>, { width: 1200, height: 630 });
}
