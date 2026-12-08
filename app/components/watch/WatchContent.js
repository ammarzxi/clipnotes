"use client"

import { useState } from "react";
import YouTubePlayer from "@/app/components/watch/YoutubePlayer";
import SummaryPanel from "@/app/components/watch/SummaryPanel";
import NoteInput from "@/app/components/watch/NoteInput";
import CurrentNotes from "./CurrentNotes";

export default function WatchContent({ video, watchHistory, summary, note, notes }) {
    const [currentTime, setCurrentTime] = useState(
        note?.timestamp_seconds ?? 0
    );

    return (
        <div className="flex flex-col gap-4">
            <YouTubePlayer
                youtubeId={video.youtube_id}
                videoId={video.id}
                lastPositionSeconds={watchHistory?.last_position_seconds ?? 0}
                isCompleted={watchHistory?.is_completed ?? false}
                onTimeUpdate={setCurrentTime}
            />

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <SummaryPanel
                    id={video.youtube_id}
                    videoId={video.id}
                    initialSummary={summary?.content ?? null}
                />

                <NoteInput
                    videoId={video.id}
                    initialContent={note?.content ?? ""}
                    initialTimestamp={currentTime}
                />
            </div>

            <CurrentNotes notes={notes ?? []} />
        </div>
    );
}