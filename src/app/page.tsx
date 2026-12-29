import { HeroFilm, PassionFilm, ProcessFilm } from "@/components/home/Films";
import { BulkSection } from "@/components/home/BulkSection";
import { PineappleSection } from "@/components/home/PineappleSection";
import { StoryStrip } from "@/components/home/StoryStrip";
import { Loader } from "@/components/layout/Loader";
import { RangeShowcase } from "@/components/products/RangeShowcase";
import { meta } from "@/lib/seo";
export const metadata = { ...meta("Fruit drink manufacturer in Kerala | Geo Foods", "Geo Food Products makes fruit drinks and processed fruit in Muvattupuzha, Kerala, since 1987. Mango, apple and passion fruit drinks, and bulk fruit pulp.", "/"), title: { absolute: "Fruit drink manufacturer in Kerala | Geo Foods" } };
export default function Home() {
  return <><Loader /><HeroFilm /><StoryStrip /><RangeShowcase /><ProcessFilm /><PineappleSection /><PassionFilm /><BulkSection /></>;
}
