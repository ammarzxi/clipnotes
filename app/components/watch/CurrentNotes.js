
"use client"

import { useState } from "react";
import { Clock, StickyNote, MoreVertical } from "lucide-react";

export default function CurrentNotes({ notes = [] }) {
    const [expandedNotes, setExpandedNotes] = useState([]);

    function toggleNote(id) {
        if (expandedNotes.includes(id)) {
            setExpandedNotes(expandedNotes.filter(noteId => noteId !== id));
        } else {
            setExpandedNotes([...expandedNotes, id]);
        }
    }

    return (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--glass)] p-4">
            <div className="mb-4 flex items-center gap-2">
                <StickyNote size={22} className="text-[var(--muted)]" />
                <h3 className="text-md font-medium text-[var(--foreground)]">
                    Current Notes
                </h3>
                <span className="text-xs text-[var(--muted)]">
                    ({notes.length})
                </span>
            </div>

            {notes.length === 0 ? (
                <p className="text-sm text-[var(--muted)]">
                    No notes yet.
                </p>
            ) : (
                <div className="columns-1 sm:columns-2 xl:columns-3 gap-3">
                    {notes.map((note) => (
                        <div
                            key={note.id}
                            className="mb-3 break-inside-avoid rounded-lg border border-[var(--border)] p-3"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <p className={`whitespace-pre-wrap break-words text-sm text-[var(--foreground)] ${
                                        expandedNotes.includes(note.id) ? "" : "line-clamp-5"
                                    }`}>
                                        {note.content}
                                    </p>

                                    {note.content.length > 20 && (
                                        <button
                                            type="button"
                                            onClick={() => toggleNote(note.id)}
                                            className="mt-2 text-xs text-[var(--muted)] hover:text-[var(--foreground)]"
                                        >
                                            {expandedNotes.includes(note.id) ? "Show less" : "Read more"}
                                        </button>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    className="shrink-0 text-[var(--muted)] hover:text-[var(--foreground)]"
                                >
                                    <MoreVertical size={16} />
                                </button>
                            </div>

                            <div className="mt-3 flex items-center gap-3 text-xs text-[var(--muted)]">
                                <span className="flex items-center gap-1">
                                    <Clock size={13} />
                                    {Math.floor(note.timestamp_seconds / 60)}:{String(note.timestamp_seconds % 60).padStart(2, "0")}
                                </span>

                                <span>
                                    {new Date(note.updated_at).toISOString().slice(0, 10)}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
