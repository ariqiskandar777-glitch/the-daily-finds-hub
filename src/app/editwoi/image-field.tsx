"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ImageField({name,label,value}:{name:string;label:string;value?:string}){
  const [url,setUrl]=useState(value??"");
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  async function upload(file:File){
    setError("");
    if(file.size>8388608||!["image/jpeg","image/png","image/webp"].includes(file.type)){
      setError("Choose a JPEG, PNG or WebP file up to 8 MB.");
      return;
    }
    setLoading(true);
    try{
      const bucket=createClient().storage.from("editor-images");
      const path=crypto.randomUUID()+"."+file.type.split("/")[1];
      const result=await bucket.upload(path,file);
      if(result.error) throw result.error;
      setUrl(bucket.getPublicUrl(path).data.publicUrl);
    }catch{setError("Upload failed. Check the storage settings or paste a hosted image URL.");}
    finally{setLoading(false);}
  }
  return <div>
    <label>{label}<input name={name} value={url} type="url" readOnly={loading} onChange={e=>setUrl(e.target.value)}/></label>
    <label>Or upload a public image · up to 8 MB
      <input type="file" disabled={loading} accept="image/jpeg,image/png,image/webp" onChange={e=>{
        const file=e.target.files?.[0];
        e.target.value="";
        if(file) void upload(file);
      }}/>
    </label>
    {loading&&<p data-uploading role="status">Uploading…</p>}
    {error&&<p role="alert">{error}</p>}
    {url.startsWith("https://")&&<img src={url} className="max-h-44" alt="Image preview" referrerPolicy="no-referrer"/>}
  </div>
}
