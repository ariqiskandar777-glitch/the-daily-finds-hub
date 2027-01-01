export type Product = { title:string; category?:string; note?:string; image?:string; link?:string };
export type Section = { heading?:string; text?:string; image?:string; products:Product[] };
export type Body = {
  mood?:string; description?:string; image?:string; palette?:string; sections:Section[];
  banner?:string; accent?:string; intro?:string; journal?:string; footer?:string;
};
export type Entry = {
  id:string; revision:number; category:string; title:string; slug:string;
  status:"draft"|"published"|"trash"; body:Body;
};
export const homeDefaults = {
  title:"Find what", accent:"feels like you.", mood:"Issue 01 — Fashion",
  banner:"The Daily Finds Hub is now in its fashion era",
  description:"A considered guide to the pieces, places and people making everyday style more interesting.",
  intro:"Worth a closer look.", journal:"The Daily Finds Hub is a growing collection of good things, thoughtfully gathered. We’re starting with fashion—because how you get dressed can change how the whole day feels.",
  footer:"Good things, found daily."
};
export function readForm(form:FormData, home:boolean) {
  const field=(key:string)=>String(form.get(key)??"").trim();
  function url(key:string) {
    const value=field(key);
    if (!value) return "";
    const parsed=URL.parse(value);
    if (!parsed || parsed.protocol!=="https:" || parsed.username || parsed.password)
      throw new Error("Use a valid https:// address for each image and link.");
    return parsed.href;
  }
  const title=field("title");
  if (!title) throw new Error("Enter a title.");
  const slug=home?"homepage":(field("slug")||title).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  if (!slug || slug.length>150) throw new Error("Enter a short URL slug with letters or numbers.");
  const body:Body={mood:field("mood"),description:field("description"),image:url("image"),sections:[]};
  if(home){
    Object.assign(body,{banner:field("banner"),accent:field("accent"),intro:field("intro"),journal:field("journal"),footer:field("footer")});
  } else {
    body.palette=field("palette")||"#d6c3a1";
    if(!/^#[a-f0-9]{6}$/i.test(body.palette)) throw new Error("Choose a background colour.");
    for(const key of form.getAll("section").map(String)){
      const products=form.getAll(key+"-item").map(String).map(k=>{
        const name=field(k+"-title");
        if(!name) throw new Error("Name each product or remove the empty row.");
        return {title:name,category:field(k+"-category"),image:url(k+"-image"),link:url(k+"-link"),note:field(k+"-note")};
      });
      body.sections.push({heading:field(key+"-heading"),text:field(key+"-text"),image:url(key+"-image"),products});
    }
  }
  return {title,slug,body};
}
