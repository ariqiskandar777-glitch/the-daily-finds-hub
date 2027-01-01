import Link from "next/link";
import type { Entry } from "@/lib/editor";

export default function Stories({entries}:{entries:Entry[]}){
  return <div className="grid gap-8 md:grid-cols-3">{entries.map(({id,category,slug,body,title})=>
    <Link key={id} href={"/"+category+"/"+slug} className="group">
      <div className="mb-5 aspect-[2/3] overflow-hidden" style={{backgroundColor:body.palette||"#d6c3a1"}}>
        {body.image?<img src={body.image} alt="" className="size-full object-cover transition duration-500 group-hover:scale-105"/>:
          <div className="grid h-full place-items-center font-serif text-8xl italic">{title.slice(0,1)}</div>}
      </div>
      <p className="text-xs uppercase tracking-widest">{body.mood||category}</p>
      <h3 className="mt-3 border-b border-black pb-5 font-serif text-3xl leading-none">{title} ↗</h3>
    </Link>)}</div>
}
