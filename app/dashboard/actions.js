// USER STATS

export async function getVideoCount(supabase, userId) {
    const { count, error } = await supabase
        .from("videos")
        .select("*", { count: "exact", head: true })
        .eq("user_id", userId);

    if (error) throw error;

    return count;
}

export async function getCollectionCount(supabase, userId) {
    const { count, error } = await supabase
        .from("collections")
        .select("*", { count: "exact", head: true })
        .eq("user_id", userId);

    if (error) throw error;

    return count;
}

export async function getNoteCount(supabase, userId) {
    const { count, error } = await supabase
        .from("notes")
        .select("id, videos!inner(user_id)", {
            count: "exact",
            head: true,
        })
        .eq("videos.user_id", userId);

    if (error) throw error;

    return count;
}

export async function getSummaryCount(supabase, userId) {
    const { count, error } = await supabase
        .from("summaries")
        .select("id, videos!inner(user_id)", {
            count: "exact",
            head: true,
        })
        .eq("videos.user_id", userId);

    if (error) throw error;

    return count;
}

// USER ACTIONS

export async function getRecentVideos(supabase, userId) {
    const { data, error } = await supabase
        .from("videos")
        .select("id, title, thumbnail_url, channel_title, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5);

    if (error) throw error;

    return data;
}

export async function getRecentCollections(supabase, userId) {
    const { data, error } = await supabase
        .from("collections")
        .select("id, title, description, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5);

    if (error) throw error;

    return data;
}

export async function getRecentNotes(supabase, userId) {
    const { data, error } = await supabase
        .from("notes")
        .select(`
            id,
            content,
            timestamp_seconds,
            created_at,
            video_id,
            videos!inner(id, title, user_id)
        `)
        .eq("videos.user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5);

    if (error) throw error;

    return data;
}

export async function getRecentHistory(supabase, userId) {
    const { data, error } = await supabase
        .from("watch_history")
        .select(`
            id,
            last_watched_at,
            last_position_seconds,
            watch_count,
            videos!inner(id, title, thumbnail_url, channel_title)
        `)
        .eq("user_id", userId)
        .order("last_watched_at", { ascending: false })
        .limit(5);

    if (error) throw error;

    return data;
}
