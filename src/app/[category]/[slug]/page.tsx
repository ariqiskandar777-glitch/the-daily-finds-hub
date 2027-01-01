import SiteFooter from "@/app/site-footer";
import { notFound } from "next/navigation";
import { cache } from "react";
import SiteNav from "@/components/site-nav";
import { published } from "@/lib/entries";
import { categories } from "@/lib/categories";

type Props={params:Promise<{category:string;slug:string}>};
const load=cache(async(category:string,slug:string)=>{
  if(!categories.some(c=>c.slug===category)) notFound();
  const [entry]=await published(category,slug);
  if(!entry) notFound();
  return entry;
});
export async function generateMetadata({params}:Props){
  const {category,slug}=await params;
  const {title,body}=await load(category,slug);
  return {title:title+" — The Daily Finds Hub",description:body.description?.slice(0,160),openGraph:{images:body.image?[body.image]:[]}};
}
export default async function Story({params}:Props){
  const {category,slug}=await params;
  const {title,body}=await load(category,slug);
  return <><main className="min-h-screen bg-[#f8f6f1] text-[#1d1d1b]"><SiteNav/>
    <article className="mx-auto max-w-5xl px-6 py-12 wrap-anywhere">
      <header className="mb-12">
        <p className="text-xs uppercase tracking-widest">{body.mood||category}</p>
        <h1 className="my-7 font-serif text-5xl leading-none tracking-tight md:text-8xl">{title}</h1>
        <p className="max-w-2xl whitespace-pre-line text-lg leading-8">{body.description}</p>
        {body.image&&<img src={body.image} alt={title} className="mt-8 max-h-[85vh] w-full object-contain" style={{backgroundColor:body.palette}}/>}
      </header>
      {body.sections.map((section,i)=><section key={i} className="border-t py-10">
        {section.heading&&<h2 className="mb-6 font-serif text-4xl">{section.heading}</h2>}
        {section.image&&<img src={section.image} alt={section.heading||""} className="mb-6 max-h-[85vh] w-full object-contain"/>}
        <p className="max-w-2xl whitespace-pre-line leading-8">{section.text}</p>
        {section.products.length>0&&<div className="mt-8 bg-[#1d1d1b] p-6 text-white">
          <h3 className="font-serif text-3xl">Shop the edit</h3>
          <p className="my-4 text-sm">As an Amazon Associate I earn from qualifying purchases.</p>
          {section.products.map((p,j)=><div key={j} className="flex flex-wrap items-center gap-4 border-t border-white/30 py-5">
            {p.image&&<img src={p.image} alt="" className="size-20 object-contain"/>}
            <div className="min-w-44 flex-1"><h4 className="font-serif text-2xl">{p.title}</h4>
              <p className="text-sm">{[p.category,p.note].filter(Boolean).join(" · ")}</p></div>
            {p.link?.startsWith("https://")&&<a href={p.link} rel="nofollow sponsored noopener" target="_blank" className="border px-5 py-3 text-sm">Shop item ↗</a>}
          </div>)}
        </div>}
      </section>)}
    </article></main><SiteFooter/></>
}
