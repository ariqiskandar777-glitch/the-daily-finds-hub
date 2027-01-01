import Link from "next/link";
import { admin } from "@/lib/entries";
import { signOut } from "./actions";
import type { Entry } from "@/lib/editor";

export default async function Dashboard({searchParams}:{searchParams:Promise<{saved?:string}>}){
  const db=await admin();
  const {data,error}=await db.from("editor_entries").select("id,title,status,slug,category").neq("category","site").order("created_at",{ascending:false});
  if(error) throw error;
  const entries=data as Entry[];
  return <main className="desk">
    <form className="float-right" action={signOut}><button>Sign out</button></form>
    <Link href="/">The Daily Finds Hub ↗</Link>
    <h1>Content desk</h1>
    {(await searchParams).saved&&<p role="status">Changes saved.</p>}
    <Link className="primary" href="/editwoi/new">+ New story</Link>
    <Link href="/editwoi/homepage">Edit homepage</Link>
    {["published","draft","trash"].map(status=>{
      const list=entries.filter(e=>e.status===status);
      return <section key={status}><h2>{status} · {list.length}</h2>
        {list.map(e=><article key={e.id}>
          <div><small>{e.category}</small><h3>{e.title}</h3></div>
          {status==="published"&&<Link href={"/"+e.category+"/"+e.slug}>View ↗</Link>}
          <Link href={"/editwoi/"+e.id}>{status==="trash"?"Restore":"Edit"}</Link>
        </article>)}</section>
    })}
  </main>
}
