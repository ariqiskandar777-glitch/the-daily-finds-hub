"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("Open the newest sign-in link in this same browser. If a previous link failed, request a fresh one below.");
  const [loading, setLoading] = useState(false);

  async function sendMagicLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
      setMessage("Check your email — your private sign-in link is on its way.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to send the sign-in link.");
    } finally {
      setLoading(false);
    }
  }

  return <main className="min-h-screen bg-[#f8f6f1] px-5 py-8 text-[#1d1d1b]">
    <header className="mx-auto flex w-full max-w-xl items-center justify-between"><Link href="/" className="font-serif text-2xl font-bold leading-[.72] tracking-[-.1em]">The Daily<br />Finds Hub</Link><span className="text-[10px] font-bold uppercase tracking-[.14em]">Private admin</span></header>
    <section className="mx-auto mt-24 max-w-xl border-y border-[#1d1d1b] py-12"><p className="text-[10px] font-bold uppercase tracking-[.16em]">Sign in</p><h1 className="mt-5 font-serif text-6xl leading-[.78] tracking-[-.09em]">Your editing<br /><em>room.</em></h1><p className="mt-7 max-w-md leading-7">Enter your email and we&apos;ll send a password-free sign-in link. Only the configured owner account can manage the lookbook.</p><form onSubmit={sendMagicLink} className="mt-10 flex flex-col gap-3 sm:flex-row"><input className="min-w-0 flex-1 border border-[#1d1d1b] bg-transparent px-4 py-3 text-sm outline-none" type="email" required placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} /><button className="bg-[#1d1d1b] px-5 py-3 text-[10px] font-bold uppercase tracking-[.13em] text-[#f8f6f1] disabled:opacity-60" disabled={loading}>{loading ? "Sending…" : "Send sign-in link"}</button></form>{message && <p className="mt-4 text-sm" aria-live="polite">{message}</p>}</section>
  </main>;
}

