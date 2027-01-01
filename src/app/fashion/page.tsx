import SiteFooter from "@/app/site-footer";
import { published } from "@/lib/entries";
import Stories from "@/components/stories";
import SiteNav from "@/components/site-nav";


export const metadata = { title: "Outfit Lookbook — The Daily Finds Hub", description: "Fashion outfits to save, style and shop." };

export default async function FashionLookbook() {
  const outfits = await published("fashion");
  return <><main className="min-h-screen bg-[#f8f6f1] text-[#1d1d1b]"><SiteNav /><section className="mx-auto w-[min(1180px,calc(100%-40px))] border-y border-[#1d1d1b] py-16"><p className="mb-5 text-[10px] font-bold uppercase tracking-[.16em]">Fashion lookbook / Volume 01</p><h1 className="max-w-4xl font-serif text-[clamp(56px,9vw,130px)] leading-[.75] tracking-[-.1em]">Outfits to<br /><em>save for later.</em></h1><p className="mt-9 max-w-md text-base leading-7">Every look is a useful starting point. Open an outfit to see every item in one place, then shop the pieces you love.</p></section><section className="mx-auto grid w-[min(1180px,calc(100%-40px))] gap-8 py-16">{outfits.length === 0 ? <div className="md:col-span-3 border-y border-[#d8d4ca] py-12"><p className="font-serif text-4xl leading-none">The first edit is being curated.</p><p className="mt-4 max-w-md text-sm leading-6">Come back soon for shoppable looks, thoughtfully collected in one place.</p></div> : <Stories entries={outfits}/>}</section></main><SiteFooter/></>;
}
