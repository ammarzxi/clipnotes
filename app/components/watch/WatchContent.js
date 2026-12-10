"use client"

import { useState } from "react";
import YouTubePlayer from "@/app/components/watch/YoutubePlayer";
import SummaryPanel from "@/app/components/watch/SummaryPanel";
import NoteInput from "@/app/components/watch/NoteInput";
import CurrentNotes from "./CurrentNotes";

export default function WatchContent({ video, watchHistory, summary, notes }) {
    const [currentTime, setCurrentTime] = useState(0);
    const [selectedNote, setSelectedNote] = useState(null);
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
                    initialSummary={summary?.summary ?? null}
                />

                <NoteInput
                    videoId={video.id}
                    note={selectedNote}
                    initialContent={selectedNote?.content ?? ""}
                    initialTimestamp={
                        selectedNote?.timestamp_seconds ?? currentTime
                    }
                    onCancel={() => setSelectedNote(null)}
                    onSaved={() => setSelectedNote(null)}
                />
            </div>

            <CurrentNotes
                notes={notes ?? []}
                videoId={video.id}
                onEdit={setSelectedNote}
            />
        </div>
    );
}