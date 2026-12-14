"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const adminEmail = process.env.ADMIN_EMAIL;

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function makeSlug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !adminEmail || user.email?.toLowerCase() !== adminEmail.toLowerCase()) {
    redirect("/editwoi/login");
  }
  return supabase;
}

export async function createOutfit(formData: FormData) {
  const supabase = await requireAdmin();
  const title = text(formData, "title");
  if (!title) throw new Error("An outfit title is required.");
  const slug = makeSlug(text(formData, "slug") || title);
  const status = text(formData, "status") === "published" ? "published" : "draft";
  const { data: outfit, error } = await supabase.from("outfits").insert({
    title, slug, status, mood: text(formData, "mood") || null,
    description: text(formData, "description") || null,
    image_url: text(formData, "image_url") || null,
    palette: text(formData, "palette") || "#d6c3a1",
  }).select("id").single();
  if (error) throw error;

  for (let position = 1; position <= 6; position += 1) {
    const productTitle = text(formData, `product_title_${position}`);
    if (!productTitle) continue;
    const { data: product, error: productError } = await supabase.from("products").insert({
      title: productTitle,
      category: text(formData, `product_category_${position}`) || null,
      note: text(formData, `product_note_${position}`) || null,
      affiliate_url: text(formData, `product_url_${position}`) || null,
      image_url: text(formData, `product_image_${position}`) || null,
    }).select("id").single();
    if (productError) throw productError;
    const { error: itemError } = await supabase.from("outfit_items").insert({ outfit_id: outfit.id, product_id: product.id, position });
    if (itemError) throw itemError;
  }
  revalidatePath("/"); revalidatePath("/fashion");
  redirect("/editwoi");
}

