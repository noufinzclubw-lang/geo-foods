export type ArtName = "bottle-mango-l" | "bottle-mango-s" | "bottle-apple" | "carton" | "trio";
export type FruitName = "mango" | "apple" | "passion" | "guava" | "pineapple" | "ring";
export type Product = {
  slug: string; name: string; short: string; format: string;
  kind: "Bottles" | "Cartons" | "Bulk";
  /** File name (without extension) in assets/raw. Replace the file and run `npm run assets`. */
  image: string | null;
  gallery?: string[];
  /** Drawn stand-in, used only while the photo is missing. */
  art: ArtName;
  fruit: FruitName; word: string;
  color: string; dark?: boolean;
  line: string; body: string;
};
export const products: Product[] = [
  { slug: "mexica-mango-large", name: "Mexica Mango Drink", short: "Mexica Mango, large", format: "Large PET bottle", kind: "Bottles",
    image: "mangobot1", art: "bottle-mango-l", fruit: "mango", word: "Mango", color: "#F58A0B",
    line: "Thick, golden and unmistakably mango.", body: "The large Mexica bottle is made for sharing: family tables, canteens and shop shelves that move mango quickly." },
  { slug: "mexica-mango-small", name: "Mexica Mango Drink", short: "Mexica Mango, small", format: "Small PET bottle", kind: "Bottles",
    image: "mangobot2", gallery: ["mangobot3"], art: "bottle-mango-s", fruit: "mango", word: "Mango", color: "#F6A21C",
    line: "The same mango, sized for one hand.", body: "Our mango drink in a small bottle for chillers, counters and journeys." },
  { slug: "mexica-apple", name: "Mexica Apple Drink", short: "Mexica Apple", format: "Small PET bottle", kind: "Bottles",
    image: "appbot1", art: "bottle-apple", fruit: "apple", word: "Apple", color: "#F6C326",
    line: "Crisp apple, poured cold.", body: "A light apple drink in a small bottle. Serve it straight from the chiller." },
  { slug: "planters-passion", name: "Planter's Passion", short: "Planter's Passion", format: "Carton with straw", kind: "Cartons",
    image: "passionbot", art: "carton", fruit: "passion", word: "Passion", color: "#1E2A78", dark: true,
    line: "Sharp, sweet and full of the tropics.", body: "A passion fruit beverage in a carton that comes with its own straw, ready for lunch boxes, counters and catering trays." },
  { slug: "mexica-pulp-blend", name: "Mexica pulp and juice blend", short: "Mexica pulp blend", format: "50 kg / 65 kg bulk", kind: "Bulk",
    image: null, art: "trio", fruit: "guava", word: "Pulp", color: "#F2796B",
    line: "Pineapple, guava and mango pulp, packed for business. 50 kg and 65 kg.", body: "A blend of pineapple, guava and mango pulp and juice for food manufacturers, caterers and exporters. Supplied in 50 kg and 65 kg bulk packing." },
];
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const rangeSlugs = ["mexica-mango-large", "mexica-apple", "planters-passion", "mexica-pulp-blend"];
