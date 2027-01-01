import { notFound } from "next/navigation";
import { admin } from "@/lib/entries";
import Editor from "../editor";
export default async function Edit({params}:{params:Promise<{id:string}>}){
  const db=await admin();
  const {id}=await params;
  const home=id==="homepage";
  const q=db.from("editor_entries").select("*");
  const {data,error}=await (home?q.eq("category","site").eq("slug","homepage"):q.eq("id",id).neq("category","site")).maybeSingle();
  if(error) throw error;
  if(!home&&!data) notFound();
  return <Editor entry={data??undefined} home={home}/>
}
