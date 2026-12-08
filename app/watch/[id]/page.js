import { createClient } from "@/app/lib/server";
import { notFound, redirect } from "next/navigation";
import WatchContent from "@/app/components/watch/WatchContent";
import {
    getVideo,
    getWatchHistory,
    getSummary,
    getNote,
    getNotes
} from "./utils";

export default async function WatchPage({ params }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect("/login");

    const [
        { data: video, error },
        { data: watchHistory },
        { data: summary },
        { data: note },
        { data: notes },
    ] = await Promise.all([
        getVideo(supabase, id, user.id),
        getWatchHistory(supabase, id, user.id),
        getSummary(supabase, id),
        getNote(supabase, id),
        getNotes(supabase, id),
    ]);

    if (error || !video) notFound();

    return (
        <main className="w-full px-8 py-10">
            <div className="mx-auto max-w-7xl">
                <div className="mb-6">
                    <h1 className="text-xl font-semibold tracking-tight">
                        {video.title}
                    </h1>

                    <p className="mt-1 text-sm text-[var(--muted)]">
                        {video.channel_title}
                    </p>
                </div>

                <WatchContent
                    video={video}
                    watchHistory={watchHistory}
                    summary={summary}
                    note={note}
                    notes={notes}
                />
            </div>
        </main>
    );
}