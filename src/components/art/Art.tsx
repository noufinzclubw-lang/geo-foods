const boxes = {
  pineapple: "0 0 300 460", mango: "0 0 300 260", apple: "0 0 280 290", guava: "0 0 280 280", passion: "0 0 280 280", ring: "0 0 280 280",
  drop: "0 0 100 130", splash: "0 0 800 420", swirl: "0 0 900 700",
  "bottle-mango-l": "0 0 334 426", "bottle-mango-s": "0 0 334 426", "bottle-apple": "0 0 334 426", carton: "0 0 334 426", trio: "0 0 334 426",
};
export type ArtKey = keyof typeof boxes;
type Props = React.ComponentProps<"img"> & { name: ArtKey; label?: string; eager?: boolean };
/** Pre-rendered artwork from public/art (vector source: assets/art/sprite.svg). Already sized and compressed. */
export function Art({ name, label, eager, style, ...rest }: Props) {
  const [, , w, h] = boxes[name].split(" ");
  // eslint-disable-next-line @next/next/no-img-element -- static, pre-sized art; one URL is shared by every use
  return <img src={`/art/${name}.webp`} alt={label ?? ""} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} style={{ aspectRatio: `${w} / ${h}`, ...style }} {...rest} />;
}
