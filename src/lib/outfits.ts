import { createClient } from "@/lib/supabase/server";

export type Product = {
  id: string;
  title: string;
  category: string | null;
  note: string | null;
  affiliate_url: string | null;
  image_url: string | null;
};

export type Outfit = {
  id: string;
  slug: string;
  title: string;
  mood: string | null;
  description: string | null;
  image_url: string | null;
  palette: string | null;
  status: "draft" | "published";
  created_at: string;
  outfit_items?: { position: number; products: Product | null }[];
};

const publicSelect = `
  id, slug, title, mood, description, image_url, palette, status, created_at,
  outfit_items(position, products(id, title, category, note, affiliate_url, image_url))
`;

export async function getPublishedOutfits() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return [] as Outfit[];
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("outfits")
    .select(publicSelect)
    .eq("status", "published")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as Outfit[];
}

export async function getPublishedOutfit(slug: string) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return null;
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("outfits")
    .select(publicSelect)
    .eq("slug", slug)
    .eq("status", "published")
    .single();
  if (error && error.code !== "PGRST116") throw error;
  return data as Outfit | null;
}

export async function getAdminOutfits() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("outfits")
    .select("id, slug, title, mood, status, created_at, outfit_items(count)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

