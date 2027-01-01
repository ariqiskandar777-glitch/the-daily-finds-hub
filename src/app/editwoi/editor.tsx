"use client";
import ImageField from "./image-field";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { categories } from "@/lib/categories";
import { homeDefaults, type Entry, type Product, type Section } from "@/lib/editor";
import { save } from "./actions";

type Row=Omit<Section,"products">&{key:string; products:(Product&{key:string})[]};
function Field({label,name,value,area=false,type="text"}:{label:string;name:string;value?:string;area?:boolean;type?:string}){
  if(name.endsWith("image")) return <ImageField label={label} name={name} value={value}/>;
  return <label>{label}{area?<textarea rows={5} name={name} defaultValue={value??""}/>:<input name={name} defaultValue={value??""} type={type} required={name==="title"}/>}</label>
}
export default function Editor({entry,home=false}:{entry?:Entry;home?:boolean}){
  const b=entry?.body;
  const defaults=home&&!entry?homeDefaults:undefined;
  const [rows,setRows]=useState<Row[]>(()=> (b?.sections??[{products:[]}]).map((s,i)=>({...s,key:"s"+i,products:s.products.map((p,j)=>({...p,key:"p"+i+"-"+j}))})));
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  function change(row:Row,products:Row["products"]){
    setRows(rows.map(r=>r===row?{...r,products}:r));
  }
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const button=(e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement|null;
    const intent=button?.value||"draft";
    if(intent==="draft"&&entry?.status==="published"&&!confirm("Unpublish this story? Existing links will be unavailable until you publish again.")) return;
    if(intent==="trash"&&!confirm("Remove this entry from the site? You can restore it as a draft.")) return;
    if(e.currentTarget.querySelector("[data-uploading]")) {setError("Wait for image uploads to finish.");return;}
    const form=new FormData(e.currentTarget);
    form.set("intent",intent);
    setBusy(true);
    setError("");
    try{setError(await save(form)||"");}catch{setError("Could not save. Check your connection and try again.");}
    finally{setBusy(false);}
  }
  return <main className="desk"><Link href="/editwoi">← All content</Link>
    <h1>{home?"Homepage":entry?"Edit story":"New story"}</h1>
    <form method="post" onSubmit={submit}>
      <input type="hidden" name="id" value={entry?.id??""}/>
      <input type="hidden" name="revision" value={entry?.revision??0}/>
      {home?<input type="hidden" name="category" value="site"/>:
        <label>Category<select name="category" defaultValue={entry?.category} disabled={!!entry}>{categories.map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>}
      {!home&&entry&&<input type="hidden" name="category" value={entry.category}/>}
      <Field label={home?"Headline":"Story title"} name="title" value={entry?.title??defaults?.title}/>
      {!home&&<><Field label="URL slug · leave blank to generate from title" name="slug" value={entry?.slug}/>
        {entry&&<p>Keep this slug to preserve existing Pinterest links.</p>}
        <Field label="Background" type="color" name="palette" value={b?.palette??"#d6c3a1"}/></>}
      <Field label="Eyebrow" name="mood" value={b?.mood??defaults?.mood}/>
      <Field label="Cover image URL · HTTPS" type="url" name="image" value={b?.image}/>
      <Field label="Introduction" name="description" area value={b?.description??defaults?.description}/>
      {home?<>{(["accent","banner","intro","journal","footer"] as const).map((k,i)=><Field key={k} label={["Headline second line","Announcement","Latest stories heading","Journal paragraph","Footer tagline"][i]} name={k} value={b?.[k]??defaults?.[k]} area={k==="journal"}/>)}</>:<>
        {rows.map((r,i)=><fieldset key={r.key}>
          <legend>Section {i+1}</legend>
          <input type="hidden" name="section" value={r.key}/>
          <Field label="Heading" name={r.key+"-heading"} value={r.heading}/>
          <Field label="Body" area name={r.key+"-text"} value={r.text}/>
          <Field label="Section image URL" type="url" name={r.key+"-image"} value={r.image}/>
          {r.products.map((p,j)=><div key={p.key} className="product">
            <input type="hidden" name={r.key+"-item"} value={p.key}/>
            <Field label={"Product "+(j+1)} name={p.key+"-title"} value={p.title}/>
            <Field label="Category" name={p.key+"-category"} value={p.category}/>
            <Field label="Affiliate URL" type="url" name={p.key+"-link"} value={p.link}/>
            <Field label="Product image URL" type="url" name={p.key+"-image"} value={p.image}/>
            <Field label="Note" name={p.key+"-note"} value={p.note}/>
            <button type="button" onClick={()=>change(r,r.products.filter(x=>x!==p))}>Remove product</button>
          </div>)}
          <button type="button" onClick={()=>change(r,[...r.products,{title:"",key:crypto.randomUUID()}])}>+ Product</button>
          <button type="button" onClick={()=>confirm("Remove section and its products?")&&setRows(rows.filter(x=>x!==r))}>Remove section</button>
        </fieldset>)}
        <button type="button" onClick={()=>setRows([...rows,{key:crypto.randomUUID(),products:[]}])}>+ Section / look</button>
      </>}
      <div className="tools">
        {error&&<p role="alert">{error}</p>}
        {entry?.status==="trash"?<button disabled={busy} value="restore" formNoValidate>Restore as draft</button>:<>
          {!home&&<button disabled={busy} value="draft">{entry?.status==="published"?"Unpublish to draft":"Save draft"}</button>}
          <button disabled={busy} className="primary" value="publish">{busy?"Saving…":home?"Update homepage":entry?.status==="published"?"Update live story":"Publish"}</button>
          {entry&&!home&&<button disabled={busy} value="trash" formNoValidate>Move to trash</button>}
        </>}
      </div>
    </form>
  </main>
}
