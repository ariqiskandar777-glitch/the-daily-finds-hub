"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function CompleteSignIn() {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    async function complete() {
      try {
        const params = new URLSearchParams(window.location.hash.slice(1));
        const access_token = params.get("access_token");
        const refresh_token = params.get("refresh_token");
        window.history.replaceState(null, "", "/auth/complete");
        const supabase = createClient();
        if (access_token && refresh_token) {
          const { error } = await supabase.auth.setSession({ access_token, refresh_token });
          if (error) throw error;
        }
        const { data: { user }, error } = await supabase.auth.getUser();
        if (!user || error) throw new Error("Invalid link");
        window.location.replace("/editwoi");
      } catch { setFailed(true); }
    }
    void complete();
  }, []);
  return <main className="min-h-screen bg-[#f8f6f1] p-10 text-[#1d1d1b]"><h1 className="font-serif text-4xl">{failed ? "Let’s try a fresh sign-in link." : "Opening your editing room…"}</h1>{failed && <><p className="my-6">This link may have expired or already been used. Request a new link and open it in the same browser.</p><Link className="underline" href="/editwoi/login">Back to sign in</Link></>}</main>;
}
