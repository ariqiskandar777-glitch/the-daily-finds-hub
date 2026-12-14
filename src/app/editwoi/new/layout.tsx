import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export default async function NewOutfitLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!process.env.ADMIN_EMAIL || user?.email?.toLowerCase() !== process.env.ADMIN_EMAIL.toLowerCase()) redirect("/editwoi/login");
  return children;
}
