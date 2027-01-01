import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";
import type { Entry } from "./editor";

export async function admin() {
  const db=await createClient();
  const {data:{user}}=await db.auth.getUser();
  const owner=process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if(!owner || !user?.email_confirmed_at || user.email?.toLowerCase()!==owner) redirect("/editwoi/login");
  return db;
}
export async function published(category?:string,slug?:string):Promise<Entry[]>{
  if(!process.env.NEXT_PUBLIC_SUPABASE_URL) return [];
  const db=await createClient();
  let q=db.from("editor_entries").select("*").eq("status","published").order("created_at",{ascending:false});
  q=category?q.eq("category",category):q.neq("category","site").limit(3);
  if(slug) q=q.eq("slug",slug);
  const {data,error}=await q;
  if(error) throw error;
  return data as Entry[];
}
