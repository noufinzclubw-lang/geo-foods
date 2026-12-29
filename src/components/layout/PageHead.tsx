import { WaveDivider } from "@/components/scroll/WaveDivider";
import { Art, type ArtKey } from "@/components/art/Art";
export function PageHead({ title, intro, art, wave = "#FAFAFA" }: { title: string; intro?: string; art?: ArtKey; wave?: string }) {
  return (
    <header className="relative overflow-hidden bg-[linear-gradient(155deg,#A90C25,#C8102E_45%,#ED1A3B_110%)] pb-36 pt-36 text-white md:pb-52 md:pt-48">
      {art && <Art name={art} className="absolute -right-[12%] top-[18%] w-[46vw] rotate-12 opacity-95 max-md:-right-[22%] max-md:top-[58%] md:-right-[3%] md:w-[27vw]" />}
      <div className="wrap relative"><h1 className="h-page max-w-[12ch]">{title}</h1>{intro && <p className="lede mt-7 max-w-[44ch] max-md:max-w-[30ch]">{intro}</p>}</div>
      <WaveDivider color={wave} />
    </header>
  );
}
