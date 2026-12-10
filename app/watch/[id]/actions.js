"use server";

import { createClient } from "@/app/lib/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createNotes(content, timestamp, videoId) {
    const supabase = await createClient();
    const {data: {user}} = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    };

    const {error} = await supabase.from("notes").insert({
        content: content,
        timestamp_seconds: timestamp,
        updated_at: new Date().toISOString(),
        video_id: videoId,
    });

    
    if (error) throw error;
    revalidatePath(`/watch/${videoId}`);
} 

export async function updateNotes(content, timestamp, noteId, videoId) {
    const supabase = await createClient();
    const {data: {user}} = await supabase.auth.getUser();

    if (!user) {
        redirect("/login")
    };

    const {error} = await supabase.from("notes").update({
        content: content,
        timestamp_seconds: timestamp,
        updated_at: new Date().toISOString(),
    }).eq("id", noteId).eq("video_id", videoId);

    if (error) throw error;

    revalidatePath(`/watch/${videoId}`);
}

export async function deleteNotes(noteId, videoId) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { error } = await supabase
        .from("notes")
        .delete()
        .eq("id", noteId)
        .eq("video_id", videoId);

    if (error) throw error;

    revalidatePath(`/watch/${videoId}`);
}