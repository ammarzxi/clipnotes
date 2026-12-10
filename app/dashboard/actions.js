"use server";

import { createClient } from "../lib/server";
import { parseDuration } from "./utils";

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

export async function getVideoMetadata(videoId) {
    const api = process.env.YOUTUBE_API_KEY;
    const url = new URL("https://www.googleapis.com/youtube/v3/videos");

    url.searchParams.set("part", "snippet,contentDetails");
    url.searchParams.set("id", videoId);
    url.searchParams.set("key", api);

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch video metadata.");
    }

    const data = await response.json();

    if (!data.items || data.items.length === 0) {
        throw new Error("Video not found.");
    }

    const video = data.items[0];

    return {
        youtube_id: video.id,
        title: video.snippet.title,
        description: video.snippet.description,
        thumbnail_url: video.snippet.thumbnails.high?.url ||
            video.snippet.thumbnails.default?.url,
        channel_title: video.snippet.channelTitle,
        duration_seconds: video.contentDetails.duration,
    };
}

export async function importVideo(metadata) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error("You must be logged in to import videos.");
    
    const { data, error } = await supabase.from("videos").insert({
    user_id: user.id,
    youtube_id: metadata.youtube_id,
    title: metadata.title,
    description: metadata.description,
    thumbnail_url: metadata.thumbnail_url,
    channel_title: metadata.channel_title,
    duration_seconds: parseDuration(metadata.duration_seconds),
    }).select().single();

    if (error) throw error;
    return data;
}