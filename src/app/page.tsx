import { published } from "@/lib/entries";
import Stories from "@/components/stories";
import {homeDefaults} from "@/lib/editor";
import Link from "next/link";
import SiteNav from "@/components/site-nav";
import { categories } from "@/lib/categories";

export default async function Home() {
  const [[home],stories]=await Promise.all([published("site","homepage"),published()]);
  const copy={...homeDefaults,...home?.body};
  return <main className="overflow-hidden bg-[#f8f6f1] text-[#1d1d1b]">
    <div className="bg-[#1d1d1b] px-4 py-3 text-center text-[10px] uppercase tracking-[.14em] text-[#f8f6f1]">{copy.banner} <Link href="/fashion" className="ml-3 text-[#d9e179]">Explore the edit ↓</Link></div>
    <SiteNav />
    <section id="top" className="mx-auto grid min-h-[600px] w-[min(1240px,calc(100%-48px))] grid-cols-1 gap-12 py-12 md:grid-cols-2 md:items-center md:gap-[8%] md:py-16">
      <div><p className="mb-5 text-[10px] font-bold uppercase tracking-[.16em]">{copy.mood}</p><h1 className="font-serif text-[clamp(68px,9vw,120px)] leading-[.75] tracking-[-.1em]">{home?.title??homeDefaults.title}<br /><em>{copy.accent}</em></h1><p className="mt-10 max-w-sm text-base leading-7">{copy.description}</p><Link href="/fashion" className="mt-7 inline-block border-b border-black pb-2 text-[11px] font-bold uppercase tracking-[.13em]">Open lookbook&nbsp; ↘</Link></div>
      {home?.body.image?<img src={home.body.image} alt={home.title} className="w-full max-h-[720px] object-cover"/>:<div role="img" aria-label="Abstract fashion editorial" className="relative min-h-[420px] overflow-hidden bg-[#d8c5a4] md:min-h-[495px]"><div className="absolute left-[12%] top-[9%] aspect-square w-[37%] rounded-full bg-[#ef8b70]" /><div className="absolute bottom-[-15%] right-[7%] h-[71%] w-[44%] rounded-t-full bg-[#49656d] -rotate-[8deg]" /><div className="absolute bottom-[-22%] right-[29%] h-[80%] w-[34%] rounded-t-full bg-[#292522] rotate-[7deg] before:absolute before:left-[22%] before:top-[-12%] before:h-[24%] before:w-[58%] before:rounded-full before:bg-[#e4b398] after:absolute after:left-[12%] after:top-[-18%] after:h-[20%] after:w-[75%] after:rounded-[45%] after:bg-[#28221f]" /><p className="absolute right-[10%] top-[9%] font-serif text-2xl leading-[.86]">New<br />season<br />notes</p><span className="absolute bottom-[6%] left-[8%] text-[11px] tracking-[.2em]">01</span></div>}
    </section>
    <div className="mx-auto flex w-[min(1240px,calc(100%-48px))] gap-7 overflow-auto border-y border-[#d8d4ca] py-5 text-[10px] uppercase tracking-[.14em]">{categories.map((category) => <Link key={category.slug} href={category.href}>{category.name}</Link>)}</div>
    <section id="discover" className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="mb-12 font-serif text-6xl tracking-tight">{copy.intro}</h2>
      {stories.length?<Stories entries={stories}/>:<Link href="/fashion">Explore the lookbook ↗</Link>}
    </section>
    <section id="journal" className="bg-[#ef8b70] py-24"><div className="mx-auto w-[min(1240px,calc(100%-48px))]"><p className="mb-10 text-[10px] font-bold uppercase tracking-[.16em]">A daily point of view</p><p className="font-serif text-[clamp(68px,10vw,150px)] leading-[.72] tracking-[-.1em]">Less <em>more.</em><br />More <em>you.</em></p><p className="ml-auto mt-12 max-w-sm text-sm leading-6">{copy.journal}</p></div></section>
    <section id="soon" className="mx-auto w-[min(1240px,calc(100%-48px))] py-24"><p className="mb-10 text-[10px] font-bold uppercase tracking-[.16em]">Explore more</p>{["Travel", "Technology", "Sport"].map((item, i) => <Link href={item === "Technology" ? "/tech" : item === "Sport" ? "/sports" : "/travel"} className="flex items-center justify-between border-t border-black py-4 last:border-b" key={item}><h2 className="font-serif text-[clamp(50px,7vw,88px)] leading-none tracking-[-.08em]">{item}</h2><span className="text-[11px] tracking-[.16em]">0{i + 2}</span></Link>)}</section>
    <footer id="about" className="bg-[#1d1d1b] py-12 text-[#f8f6f1]"><div className="mx-auto flex w-[min(1240px,calc(100%-48px))] flex-col gap-7 md:flex-row md:items-end md:justify-between"><p className="font-serif text-3xl font-bold leading-[.72] tracking-[-.1em]">The Daily<br />Finds Hub</p><p className="text-[10px] uppercase tracking-[.13em]">{copy.footer}</p><p className="text-[10px] uppercase tracking-[.13em]">© {new Date().getFullYear()}</p></div></footer>
  </main>;
}
