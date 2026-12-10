"use server";

import { createClient } from "@/app/lib/server";

export async function searchContent(query) {
    const supabase = await createClient();

    const { data: { claims }, error } = await supabase.auth.getClaims();

    if (error || !claims?.sub) {
        throw new Error("Unauthorized");
    }

const userId = claims.sub;
    const searchTerm = query.trim();

    if (!searchTerm) {
        return {
            videos: [],
            notes: [],
            summaries: []
        };
    }

    const pattern = `%${searchTerm}%`;

    const [videos, notes, summaries] = await Promise.all([
        supabase
            .from("videos")
            .select("id, title, description, thumbnail_url, channel_title, duration_seconds")
            .eq("user_id", userId)
            .or(
                `title.ilike.${pattern},description.ilike.${pattern},channel_title.ilike.${pattern}`
            )
            .limit(20),

        supabase
            .from("notes")
            .select(`
                id,
                content,
                timestamp_seconds,
                video_id,
                videos!inner (
                    id,
                    user_id,
                    title,
                    thumbnail_url
                )
            `)
            .eq("videos.user_id", userId)
            .ilike("content", pattern)
            .limit(20),

        supabase
            .from("summaries")
            .select(`
                *,
                videos!inner (
                    user_id,
                    title
                )
            `)
            .eq("videos.user_id", userId)
            .ilike("summary", pattern)
            .limit(20)
    ]);

    if (videos.error) throw videos.error;
    if (notes.error) throw notes.error;
    if (summaries.error) throw summaries.error;

    return {
        videos: videos.data,
        notes: notes.data,
        summaries: summaries.data
    };
}
