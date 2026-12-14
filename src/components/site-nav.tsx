"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/lib/categories";

export default function SiteNav() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (open) dialog.current?.showModal(); else dialog.current?.close();
    const previous = document.body.style.overflow;
    if (open) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);
  return <>
    <nav className="mx-auto flex w-[min(1240px,calc(100%-48px))] items-center justify-between py-7" aria-label="Main navigation">
      <Link href="/" className="font-serif text-2xl font-bold leading-[.72] tracking-[-.1em]">The Daily<br />Finds Hub</Link>
      <div className="hidden gap-7 text-[11px] uppercase tracking-[.14em] md:flex"><Link href="/fashion">Fashion</Link><Link href="/travel">Travel</Link><Link href="/tech">Tech</Link><Link href="/sports">Sports</Link></div>
      <button onClick={() => setOpen(true)} aria-expanded={open} aria-controls="site-menu" className="border border-current px-4 py-2 text-[11px] uppercase tracking-[.14em]">Menu ☰</button>
    </nav>
    <dialog ref={dialog} id="site-menu" onCancel={() => setOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }} onClose={() => setOpen(false)} className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-[min(440px,100%)] max-w-none bg-[#f8f6f1] p-8 text-[#1d1d1b] backdrop:bg-black/50" aria-label="Explore The Daily Finds Hub">
      <div className="flex items-center justify-between border-b border-[#d8d4ca] pb-6"><p className="text-xs uppercase tracking-widest">Explore the hub</p><button onClick={() => setOpen(false)} className="p-2" aria-label="Close menu">Close ✕</button></div>
      <div className="mt-5 flex flex-col">{categories.map((category) => <Link onClick={() => setOpen(false)} className="border-b border-[#d8d4ca] py-4 font-serif text-3xl" key={category.slug} href={category.href}>{category.name}<span className="float-right text-sm">↗</span></Link>)}</div>
      <div className="mt-8 flex gap-6 text-xs uppercase tracking-widest"><Link onClick={() => setOpen(false)} href="/#discover">Discover</Link><Link onClick={() => setOpen(false)} href="/#journal">Journal</Link><Link onClick={() => setOpen(false)} href="/#about">About</Link></div>
    </dialog>
  </>;
}
