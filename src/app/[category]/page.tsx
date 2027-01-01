import SiteFooter from "@/app/site-footer";
import { published } from "@/lib/entries";
import Stories from "@/components/stories";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteNav from "@/components/site-nav";
import { categories } from "@/lib/categories";

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const entry = categories.find((item) => item.slug === category && item.slug !== "fashion");
  if (!entry) notFound();
  const entries=await published(category);
  if(entries.length) return <><main className="min-h-screen bg-[#f8f6f1]"><SiteNav/><section className="mx-auto max-w-6xl px-6 py-12">
    <h1 className="mb-12 font-serif text-7xl">{entry.name}</h1><Stories entries={entries}/>
  </section></main><SiteFooter/></>
  return <><main className="min-h-screen bg-[#f8f6f1] text-[#1d1d1b]"><SiteNav /><section className="mx-auto w-[min(1180px,calc(100%-48px))] border-t border-black py-24"><p className="text-xs uppercase tracking-widest">On our radar · Coming soon</p><h1 className="my-8 font-serif text-[clamp(64px,12vw,150px)] leading-none tracking-[-.07em]">{entry.name}</h1><p className="max-w-md leading-7">Good finds take a little time. We’re gathering our favourite {entry.name.toLowerCase()} discoveries. Explore the fashion lookbook while this edit comes together.</p><Link className="mt-8 inline-block border-b border-black pb-2 text-sm" href="/fashion">Explore fashion ↗</Link><Link className="ml-8 inline-block text-sm underline" href="/">Back to the hub</Link></section></main><SiteFooter/></>;
}
