
import { createClient } from "@/app/lib/server";
import { notFound, redirect } from "next/navigation";
import YouTubePlayer from "@/app/components/watch/YoutubePlayer";

export default async function WatchPage({ params }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    const { data: video, error } = await supabase
        .from("videos")
        .select("id, youtube_id, title, description, channel_title")
        .eq("id", id)
        .eq("user_id", user.id)
        .single();

    if (error || !video) {
        notFound();
    }

    const { data: watchHistory } = await supabase
    .from("watch_history")
    .select("last_position_seconds, is_completed")
    .eq("user_id", user.id)
    .eq("video_id", id)
    .maybeSingle();

    return (
        <main className="w-full px-8 py-10">
            <div className="max-w-7xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-xl font-semibold tracking-tight">
                        {video.title}
                    </h1>

                    <p className="text-sm text-[var(--muted)] mt-1">
                        {video.channel_title}
                    </p>
                </div>

                <YouTubePlayer
                youtubeId={video.youtube_id}
                videoId={video.id}
                lastPositionSeconds={watchHistory?.last_position_seconds ?? 0}
                isCompleted={watchHistory?.is_completed ?? false}
                />
            </div>
        </main>
    );
}
