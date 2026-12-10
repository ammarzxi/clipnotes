export async function getAllVideos(supabase, userId) {
  const { data, error } = await supabase
    .from("videos")
    .select(
      "id, title, thumbnail_url, channel_title, created_at, updated_at, youtube_id",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) return error;

  return data;
}

export async function getVideoCount(supabase, userId) {
  const { count, error } = await supabase
    .from("videos")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);

  if (error) throw error;

  return count;
}

export async function getAllCollections(supabase, userId) {
  const { data, error } = await supabase
    .from("collections")
    .select("*")
    .eq("user_id", userId);

  if (error) return error;

  return data;
}
