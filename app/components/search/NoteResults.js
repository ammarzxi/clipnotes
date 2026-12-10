
"use client";

import { useRouter } from "next/navigation";
import { StickyNote } from "lucide-react";

export default function NoteResults({ notes = [], loading, hasSearched }) {
    const router = useRouter();
    function formatTimestamp(timestamp) {
    if (timestamp == null) return "No timestamp";

    const minutes = Math.floor(timestamp / 60);
    const seconds = timestamp % 60;

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
}


    if (notes.length === 0) return null;

    return (
        <section className="mb-10">
            <div className="mb-5">
                <h2 className="text-xl font-semibold tracking-tight">
                    Notes
                </h2>

                <p className="text-sm text-[var(--muted)] mt-1">
                    {notes.length} results
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {notes.map((note) => (
                    <div
                        key={note.id}
                        onClick={() => router.push(`/watch/${note.video_id}`)}
                        className="group min-w-0 cursor-pointer rounded-xl p-4 border border-[var(--border)] bg-[var(--glass)] transition-all duration-200 hover:bg-[var(--glass-hover)]"
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <StickyNote
                                size={15}
                                className="text-[var(--muted)] shrink-0"
                            />

                            <p className="text-xs text-[var(--muted)] truncate">
                                {note.videos?.title || "Untitled video"}
                            </p>
                        </div>

                        <p className="text-sm text-[var(--foreground)] line-clamp-5 whitespace-pre-wrap">
                            {note.content}
                        </p>

                        <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-[var(--border)]">
                            <span className="text-xs text-[var(--muted)]">
                                {formatTimestamp(note.timestamp_seconds)}
                            </span>

                            <span className="text-xs text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors">
                                View video →
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

