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

export async function getCollection(supabase, userId, collectionId) {
  const { data: collection, error: collectionError } = await supabase
    .from("collections")
    .select("*, collection_videos(count)")
    .eq("id", collectionId)
    .eq("user_id", userId)
    .single();

  if (collectionError) throw collectionError;

  const { data: collectionVideos, error: videosError } = await supabase
    .from("collection_videos")
    .select(`
      videos (*)
    `)
    .eq("collection_id", collectionId);

  if (videosError) throw videosError;

  return {
    ...collection,
    video_count: collection.collection_videos?.[0]?.count ?? 0,
    videos: collectionVideos.map((item) => item.videos),
  };
}

export async function addVideos(collectionId, videoIds) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  const { error } = await supabase.from("collection_videos").insert(
    videoIds.map((videoId) => ({
      collection_id: collectionId,
      video_id: videoId,
    }))
  );

  if (error) throw error;

  revalidatePath(`/collections/${collectionId}`);
}