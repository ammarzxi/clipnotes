"use server";

import { createClient } from "@/app/lib/server";
import { revalidatePath } from "next/cache";

export async function getAllCollections(supabase, userId) {
  const { data, error } = await supabase
    .from("collections")
    .select(`
      id,
      title,
      description,
      created_at,
      collection_videos(count)
    `)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data.map((collection) => ({
    ...collection,
    video_count: collection.collection_videos[0]?.count ?? 0,
  }));
}

export async function createCollection({ title, description }) {
  const supabase = await createClient();

  const { data: { user }, } = await supabase.auth.getUser();

  if (!user) return;

  const { error } = await supabase.from("collections").insert({
    title,
    description,
    user_id: user.id,
  });

  if (error) {
    console.error(error);
    return;
  }

  revalidatePath("/collections");
}