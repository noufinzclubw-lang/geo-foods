import Link from "next/link";
import { copy } from "@/content/site";
import { products } from "@/content/products";
import { AddButton } from "@/components/enquiry/AddButton";
import { ProductImage } from "@/components/products/ProductImage";
import { LayeredFallback } from "@/components/scroll/LayeredFallback";
import { ScrollFilm } from "@/components/scroll/ScrollFilm";
import { WaveDivider } from "@/components/scroll/WaveDivider";
import { scrub } from "@/lib/scrub";

const bottle = products[0], carton = products[3];
const go = (from: object, to: object, at = 0, dur = 1) => ({ at, dur, from, to });

export function HeroFilm() {
  const { lines, sub, mid } = copy.hero;
  return (
    <ScrollFilm sequence="hero-pour" length={300} label="Introduction" className="bg-geo-red text-white"
      fallback={<LayeredFallback eager background="linear-gradient(155deg,#A90C25 0%,#C8102E 28%,#ED1A3B 62%,#840607 130%)" layers={[
        { art: "swirl", className: "left-[-10%] top-[18%] w-[190%] md:left-[4%] md:top-[4%] md:w-[105%] opacity-95", steps: [go({ xPercent: 26, yPercent: 24, rotation: -14, scale: .8 }, { xPercent: -8, yPercent: -6, rotation: 12, scale: 1.15 })] },
        { art: "ring", className: "right-[4%] top-[14%] w-[24vw] md:w-[13vw]", steps: [go({ y: 0, rotation: -20, scale: .8 }, { y: "-46vh", x: "8vw", rotation: 150, scale: 1.5 })] },
        { art: "pineapple", photo: undefined, className: "right-[-6%] bottom-[2%] w-[62vw] max-w-[540px] md:right-[7%] md:bottom-[-10%] md:w-[33vw]", steps: [go({ rotation: 10, scale: 1, y: 0 }, { rotation: -8, scale: 1.18, y: "-5vh" }, 0, .5), { at: .5, dur: .25, to: { rotation: -24, scale: .5, y: "70vh" } }] },
        { art: "ring", className: "left-[52%] bottom-[8%] w-[30vw] md:left-[46%] md:w-[15vw]", steps: [go({ y: "24vh", rotation: 0, scale: .7 }, { y: "-64vh", x: "-14vw", rotation: 220, scale: 1.25 })] },
        { art: "ring", className: "left-[4%] bottom-[-22%] w-[44vw] md:w-[24vw]", steps: [go({ y: "30vh", rotation: 30 }, { y: "-26vh", rotation: -120, scale: 1.2 })] },
        { art: "drop", className: "left-[40%] top-[12%] w-[34px] md:w-[56px]", steps: [go({ y: 0 }, { y: "60vh", scale: 1.8 })] },
        { art: "drop", className: "right-[38%] top-[56%] w-[24px] md:w-[40px]", steps: [go({ y: 0 }, { y: "-40vh", scale: 2 })] },
      ]} />}
      overlay={
        <>
          <div className="wrap absolute inset-0 flex flex-col justify-center pb-[12svh] pt-20 motion-reduce:relative motion-reduce:py-40">
            <h1 className="h-hero relative">
              {lines.map((l, i) => <span key={l} className="block origin-left whitespace-nowrap max-[380px]:text-[2.85rem]" {...scrub({ at: .02 + i * .03, dur: .24, from: { x: 0, scale: 1, autoAlpha: 1 }, to: { x: i ? "18vw" : "-22vw", y: "-16vh", scale: 2.2, autoAlpha: 0 } })}>{l}</span>)}
            </h1>
            <div className="relative" {...scrub({ at: 0, dur: .1, from: { autoAlpha: 1, y: 0 }, to: { autoAlpha: 0, y: -60 } })}>
              <p className="mt-6 max-w-[26ch] text-[1.4rem] font-semibold leading-snug md:max-w-[34ch] md:text-2xl">{sub}</p>
              <div className="mt-8 flex flex-wrap gap-3"><Link href="/bulk-order" data-magnetic className="btn btn-white">Get a bulk quote</Link><Link href="/products" data-magnetic className="btn btn-ink">See the range</Link></div>
            </div>
          </div>
          <div className="wrap pointer-events-none absolute inset-0 flex items-center motion-reduce:relative motion-reduce:pb-32" {...scrub({ at: .32, dur: .12, from: { autoAlpha: 0, y: "30vh", scale: .8 }, to: { autoAlpha: 1, y: 0, scale: 1 } }, { at: .58, dur: .12, to: { autoAlpha: 0, y: "-30vh", scale: 1.3 } })}>
            <p className="display h-page max-w-none">{mid[0]}<br />{mid[1]}</p>
          </div>
          <div className="absolute inset-0 grid place-items-center motion-reduce:relative motion-reduce:pb-40" {...scrub({ at: .66, dur: .24, from: { autoAlpha: 0, y: "70vh", rotation: -14 }, to: { autoAlpha: 1, y: 0, rotation: 0 } })}>
            <div className="relative grid place-items-center">
              <div aria-hidden className="absolute size-[130vmin] max-h-[820px] max-w-[820px] rounded-full bg-[radial-gradient(closest-side,#fffbe8,#ffd35c_38%,#f58a0b80_62%,transparent)]" />
              <ProductImage product={bottle} className="relative h-[62svh]" priority />
            </div>
          </div>
          <WaveDivider color="#FAFAFA" />
        </>
      } />
  );
}

export function ProcessFilm() {
  return (
    <ScrollFilm id="process" sequence="orchard-to-pulp" length={350} label="From farm to pack" captions={copy.process} className="bg-geo-maroon text-white"
      fallback={<LayeredFallback background="radial-gradient(120% 90% at 72% 18%,#F58A0B 0%,#C8102E 38%,#840607 72%,#4a0304 100%)" layers={[
        { art: "swirl", className: "left-[-30%] top-[30%] w-[230%] md:left-[-6%] md:top-[2%] md:w-[120%]", steps: [go({ yPercent: 90, scale: .6, rotation: 20 }, { yPercent: -12, scale: 1.5, rotation: -10 }, .3, .7)] },
        { art: "mango", className: "right-[6%] top-[20%] w-[56vw] md:right-[14%] md:top-[16%] md:w-[30vw]", steps: [go({ rotation: -10, y: "8vh" }, { rotation: 16, y: "-6vh", scale: 1.1 }, 0, .55), { at: .55, dur: .3, to: { scale: .3, rotation: 90, y: "30vh", autoAlpha: 0 } }] },
        { art: "guava", photo: "Guava-PNG-Pic", className: "left-[6%] top-[13%] w-[38vw] md:left-[34%] md:top-[12%] md:w-[17vw]", steps: [go({ y: "10vh", rotation: 0 }, { y: "-4vh", rotation: 60 }, 0, .6), { at: .6, dur: .25, to: { scale: .3, y: "34vh", autoAlpha: 0 } }] },
        { art: "pineapple", className: "left-[34%] top-[26%] w-[38vw] md:left-[52%] md:top-[30%] md:w-[19vw]", steps: [go({ y: "14vh", rotation: 14 }, { y: 0, rotation: -14 }, 0, .5), { at: .5, dur: .3, to: { scale: .3, rotation: -90, y: "30vh", autoAlpha: 0 } }] },
        { art: "ring", className: "right-[10%] top-[18%] w-[40vw] md:right-[24%] md:w-[20vw]", steps: [go({ scale: 0, rotation: 0 }, { scale: 1, rotation: 120 }, .5, .5)] },
        { art: "ring", className: "left-[12%] top-[30%] w-[26vw] md:left-[44%] md:top-[36%] md:w-[13vw]", steps: [go({ scale: 0, rotation: 0 }, { scale: 1, rotation: -160 }, .58, .42)] },
      ]} />}
      overlay={<><div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#3d0203] via-[#3d0203bf] to-transparent" /><h2 className="wrap absolute inset-x-0 top-24 text-2xl md:text-4xl">From farm to pack</h2><WaveDivider color="#F6C326" className="!h-[clamp(30px,5vw,80px)]" /></>} />
  );
}

export function PassionFilm() {
  return (
    <ScrollFilm sequence="passion-splash" length={180} label="Planter's Passion" className="bg-passion-blue text-white"
      fallback={<LayeredFallback background="radial-gradient(90% 80% at 68% 50%,#4055C8 0%,#1E2A78 68%)" layers={[
        { art: "splash", photo: "pas_splash", className: "right-[-22%] bottom-[8%] w-[144vw] md:right-[-4%] md:bottom-[6%] md:w-[66vw]", steps: [go({ scaleY: .15, scaleX: .7, yPercent: 30, transformOrigin: "50% 100%" }, { scaleY: 1, scaleX: 1, yPercent: 0 }, 0, .65)] },
        { art: "passion", className: "right-[44%] top-[34%] w-[34vw] md:right-[48%] md:top-[14%] md:w-[17vw]", steps: [go({ x: "14vw", rotation: 60 }, { x: "-3vw", y: "-4vh", rotation: -20 })] },
        { art: "passion", className: "right-[2%] top-[38%] w-[30vw] md:right-[5%] md:top-[18%] md:w-[15vw]", steps: [go({ x: "-16vw", rotation: -40 }, { x: "2vw", y: "-6vh", rotation: 40 })] },
      ]} />}
      overlay={
        <div data-product className="wrap absolute inset-0 grid content-between gap-6 pb-[16svh] pt-24 motion-reduce:relative md:grid-cols-2 md:content-center md:items-center md:py-0">
          <div className="relative z-10"><h2 className="h-sec md:max-w-[9ch] md:text-[clamp(3rem,6vw,6rem)]">{copy.passion.title}</h2><p className="lede mt-5 max-w-[34ch]">{copy.passion.body}</p>
            <div className="mt-7 flex flex-wrap gap-3 max-md:hidden"><AddButton slug={carton.slug} className="btn-white" /><Link href={`/products/${carton.slug}`} className="btn btn-line">View details</Link></div></div>
          <div className="relative grid place-items-center" {...scrub({ at: .15, dur: .5, from: { y: "-90vh", rotation: -26 }, to: { y: 0, rotation: 5 } })}>
            <div aria-hidden className="absolute size-[90vmin] max-h-[640px] max-w-[640px] rounded-full bg-[radial-gradient(closest-side,#fffdf2,#ffe9a8a6_50%,transparent)]" />
            <ProductImage product={carton} className="relative h-[40svh] md:h-[58svh]" />
          </div>
          <div className="relative z-10 md:hidden"><AddButton slug={carton.slug} className="btn-white w-full" /></div>
        </div>
      } />
  );
}
