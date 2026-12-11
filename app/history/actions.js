
"use server";

import { createClient } from "../lib/server";

async function fetchHistory(supabase, userId, offset = 0) {
  const { data, error } = await supabase
    .from("watch_history")
    .select(
      `last_watched_at, last_position_seconds, is_completed, videos (
        id,
        title,
        thumbnail_url,
        channel_title,
        duration_seconds
      )`,
    )
    .eq("user_id", userId)
    .order("last_watched_at", { ascending: false })
    .range(offset, offset + 19);

  if (error) throw error;

  return data.map((item) => ({
  ...item.videos,
  last_watched_at: item.last_watched_at,
  last_position_seconds: item.last_position_seconds,
  is_completed: item.is_completed,
}));
}

export async function getHistory(supabase, userId) {
  const [history, total, inProgress, completed] = await Promise.all([
    fetchHistory(supabase, userId),
    supabase
      .from("watch_history")
      .select("video_id", { count: "exact", head: true })
      .eq("user_id", userId),
    supabase
      .from("watch_history")
      .select("video_id", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("is_completed", false),
    supabase
      .from("watch_history")
      .select("video_id", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("is_completed", true),
  ]);

  if (total.error) throw total.error;
  if (inProgress.error) throw inProgress.error;
  if (completed.error) throw completed.error;

  return {
    history,
    stats: {
      total: total.count ?? 0,
      inProgress: inProgress.count ?? 0,
      completed: completed.count ?? 0,
    },
  };
}

export async function loadMoreHistory(offset) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return [];

  return fetchHistory(supabase, user.id, offset);
}
