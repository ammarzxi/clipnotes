
"use client"

import { useState } from "react";
import { Clock, StickyNote, Pencil, Trash2 } from "lucide-react";
import { deleteNotes } from "@/app/watch/[id]/actions";
import { useRouter } from "next/navigation";

export default function CurrentNotes({ notes = [], onEdit, videoId }) {
    const [expandedNotes, setExpandedNotes] = useState([]);
    const router = useRouter();

    async function handleDelete(noteId) {
        try {
            await deleteNotes(noteId, videoId);
            router.refresh();
        } catch (error) {
            console.error(error);
        }
    }

    function toggleNote(id) {
        if (!expandedNotes.includes(id)) {
            setExpandedNotes([...expandedNotes, id]);
        } else {
            setExpandedNotes(expandedNotes.filter(note => note !== id))
        }
    }

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--glass)] p-4">
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <StickyNote size={20} className="text-[var(--muted)]" />
                    <h3 className="font-medium text-[var(--foreground)]">
                        Current Notes
                    </h3>
                    <span className="text-xs text-[var(--muted)]">
                        {notes.length}
                    </span>
                </div>
            </div>

            {notes.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[var(--border)] px-4 py-8 text-center">
                    <StickyNote size={22} className="mx-auto mb-2 text-[var(--muted)]" />
                    <p className="text-sm text-[var(--muted)]">
                        No notes yet.
                    </p>
                </div>
            ) : (
                <div className="columns-1 gap-3 sm:columns-2 xl:columns-3">
                    {notes.map(note => (
                        <article
                            key={note.id}
                            className="mb-3 break-inside-avoid rounded-lg border border-[var(--border)] bg-[var(--glass)] p-3 transition-colors hover:bg-[var(--glass-hover)]"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <p className={`min-w-0 whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--foreground)] ${
                                    expandedNotes.includes(note.id) ? "" : "line-clamp-5"
                                }`}>
                                    {note.content}
                                </p>

                                <div className="flex shrink-0 items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={() => onEdit?.(note)}
                                        aria-label="Edit note"
                                        className="rounded-md p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--glass-hover)] hover:text-[var(--foreground)]"
                                    >
                                        <Pencil size={16} />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => handleDelete(note.id)}
                                        aria-label="Delete note"
                                        className="rounded-md p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--glass-hover)] hover:text-red-400"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            </div>

                            {note.content.length > 100 && (
                                <button
                                    type="button"
                                    onClick={() => toggleNote(note.id)}
                                    className="mt-2 text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                                >
                                    {expandedNotes.includes(note.id) ? "Show less" : "Read more"}
                                </button>
                            )}

                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
                                <span className="flex items-center gap-1">
                                    <Clock size={13} />
                                    {Math.floor(note.timestamp_seconds / 60)}:{String(note.timestamp_seconds % 60).padStart(2, "0")}
                                </span>

                                <span>
                                    {new Date(note.updated_at).toISOString().slice(0,10)}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}
