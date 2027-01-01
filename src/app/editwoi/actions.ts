"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { admin } from "@/lib/entries";
import { categories } from "@/lib/categories";
import { readForm } from "@/lib/editor";

export async function save(form:FormData){
  const db=await admin();
  const id=String(form.get("id")||"");
  const revision=Number(form.get("revision"));
  const category=String(form.get("category"));
  const home=category==="site";
  if(!home && !categories.some(c=>c.slug===category)) return "Select a category.";
  const intent=form.get("intent");
  let changes;
  if(intent==="trash"||intent==="restore"){
    if(!id || home) return "Invalid action.";
    changes={status:intent==="trash"?"trash":"draft"};
  }else{
    try{
      changes={...readForm(form,home),category,status:home||intent==="publish"?"published":"draft"};
    }catch(e){return e instanceof Error?e.message:"Check the form.";}
  }
  const table=db.from("editor_entries");
  const query=id?table.update({...changes,revision:revision+1}).eq("id",id).eq("revision",revision).eq("category",category):table.insert(changes);
  const {data,error}=await query.select("id").maybeSingle();
  if(error?.code==="23505") return "This URL already exists. Check Trash or choose a different slug.";
  if(error) return "Save failed. Check your connection and editor permissions.";
  if(!data) return "This entry changed elsewhere. Reload before saving.";
  revalidatePath("/","layout");
  redirect("/editwoi?saved=1");
}
export async function signOut(){
  const db=await admin();
  await db.auth.signOut({scope:"local"});
  redirect("/editwoi/login");
}
