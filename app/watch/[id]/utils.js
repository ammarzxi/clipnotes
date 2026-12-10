export async function getVideo(supabase, videoId, userId) {
    const { data, error } = await supabase
        .from("videos")
        .select("id, youtube_id, title, description, channel_title")
        .eq("id", videoId)
        .eq("user_id", userId)
        .single();

    return { data, error };
}

export async function getWatchHistory(supabase, videoId, userId) {
    const { data, error } = await supabase
        .from("watch_history")
        .select("last_position_seconds, is_completed")
        .eq("user_id", userId)
        .eq("video_id", videoId)
        .maybeSingle();

    return { data, error };
}

export async function getSummary(supabase, videoId) {
    const { data, error } = await supabase
        .from("summaries")
        .select("summary")
        .eq("video_id", videoId)
        .maybeSingle();

    return { data, error };
}

export async function getNote(supabase, videoId) {
    const { data, error } = await supabase
        .from("notes")
        .select("content, timestamp_seconds, updated_at")
        .eq("video_id", videoId)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

    return { data, error };
}

export async function getNotes(supabase, videoId) {
    const { data, error } = await supabase
        .from("notes")
        .select("id, content, timestamp_seconds, updated_at")
        .eq("video_id", videoId)
        .order("created_at", { ascending: false })

    return { data, error };
}