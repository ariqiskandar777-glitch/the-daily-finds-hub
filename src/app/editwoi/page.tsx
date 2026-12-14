import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getAdminOutfits } from "@/lib/outfits";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.email?.toLowerCase() !== process.env.ADMIN_EMAIL?.toLowerCase()) redirect("/editwoi/login");
  const outfits = await getAdminOutfits();
  return <main className="min-h-screen bg-[#f8f6f1] px-5 py-8 text-[#1d1d1b]"><header className="mx-auto flex w-full max-w-5xl items-center justify-between"><Link href="/" className="font-serif text-2xl font-bold leading-[.72] tracking-[-.1em]">The Daily<br />Finds Hub</Link><p className="text-right text-[10px] uppercase tracking-[.13em]">Signed in as<br />{user.email}</p></header><section className="mx-auto mt-16 max-w-5xl"><div className="flex flex-col justify-between gap-6 border-y border-[#1d1d1b] py-8 sm:flex-row sm:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[.16em]">Private dashboard</p><h1 className="mt-3 font-serif text-6xl leading-[.78] tracking-[-.09em]">The fashion<br /><em>edit.</em></h1></div><Link href="/editwoi/new" className="w-fit bg-[#1d1d1b] px-5 py-3 text-[10px] font-bold uppercase tracking-[.13em] text-[#f8f6f1]">Add an outfit</Link></div><div className="divide-y divide-[#d8d4ca]">{outfits.length === 0 ? <p className="py-10 text-sm">No outfits yet. Add your first Pinterest-ready look.</p> : outfits.map((outfit) => <div key={outfit.id} className="flex items-center justify-between gap-5 py-6"><div><p className="text-[10px] font-bold uppercase tracking-[.13em] text-[#68655e]">{outfit.status} · {outfit.mood || "Fashion"}</p><h2 className="mt-2 font-serif text-3xl leading-none">{outfit.title}</h2></div><span className="text-[10px] uppercase tracking-[.13em]">{outfit.outfit_items?.[0]?.count ?? 0} items</span></div>)}</div></section></main>;
}

