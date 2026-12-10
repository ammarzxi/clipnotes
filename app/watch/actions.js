"use server"

import { createClient } from "../lib/server";

export async function getYourCollections(supabase, userId) {
    const { data, error } = await supabase.from("collections").select("id, title, description, created_at").eq("user_id", userId);

    if (error) throw error;

    return data;
}

export async function getRecentlyAdded(supabase, userId) {
    const { data, error } = await supabase.from("videos").select("id, title, description, created_at, thumbnail_url, channel_title").eq("user_id", userId).order("created_at", { ascending: false }).limit(6)

    if (error) throw error;

    return data;
}

export async function getRecentlyWatched(supabase, userId) {
    const { data, error } = await supabase.from("watch_history").select(`last_watched_at, last_position_seconds, is_completed, videos (
                id,
                title,
                thumbnail_url,
                channel_title,
                duration_seconds
            )`).eq("user_id", userId).order("last_watched_at", { ascending: false }).limit(6);

    if (error) throw error;

    return data.filter((item) => item.videos).map((item => ({
        ...item.videos,
        last_watched_at: item.last_watched_at,
        last_position_seconds: item.last_position_seconds,
        is_completed: item.is_completed
    })))
}

export async function updateWatchHistory(videoId, currentTime, isCompleted) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase.from("watch_history").upsert({
        user_id: user.id,
        video_id: videoId,
        last_watched_at: new Date().toISOString(),
        last_position_seconds: currentTime,
        is_completed: isCompleted,
    }, {
        onConflict: "user_id, video_id"
    })

    if (error) throw error;
}

export async function getContinueWatching(supabase, userId) {
    const { data, error } = await supabase.from("watch_history").select(`last_watched_at, last_position_seconds, is_completed, videos (
                id,
                title,
                thumbnail_url,
                channel_title,
                duration_seconds
            )`).eq("user_id", userId).eq("is_completed", false).order("last_watched_at", { ascending: false }).limit(6);

    if (error) throw error;

    return data.filter((item) => item.videos).map((item => ({
        ...item.videos,
        last_watched_at: item.last_watched_at,
        last_position_seconds: item.last_position_seconds,
        is_completed: item.is_completed
    })))
}

export async function updateSummaries(summary, videoId) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase.from("summaries").upsert({
        summary: summary,
        video_id: videoId,
        updated_at: new Date().toISOString(),
    }, {
        onConflict: "video_id"
    });

    if (error) throw error;
};

export async function updateNotes(content, timestamp, videoId) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase.from("notes").upsert({
        content: content,
        video_id: videoId,
        timestamp_seconds: timestamp,
        updated_at: new Date().toISOString(),
    }, {
        onConflict: "video_id"
    })

    if (error) throw error;
};