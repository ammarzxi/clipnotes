"use client"

import { createNotes, updateNotes } from "@/app/watch/[id]/actions";
import { Clock, Plus, StickyNote } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function NoteInput({
    initialContent,
    note,
    videoId,
    initialTimestamp,
    onCancel,
    onSaved
}) {
    const router = useRouter();

    const [content, setContent] = useState(initialContent);
    const [loading, setLoading] = useState(false);

    const textareaRef = useRef(null);
   useEffect(() => {
    setContent(note?.content ?? "");

    if (note?.id) {
        textareaRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        textareaRef.current?.focus();
    }
}, [note?.id, note?.content]);

    async function generateNotes() {

        setLoading(true);

        try {
            const timestamp = note?.timestamp_seconds ?? initialTimestamp;

            if (note) {
                await updateNotes(
                    content,
                    Math.floor(timestamp),
                    note.id,
                    videoId
                );
            } else {
                await createNotes(
                    content,
                    Math.floor(timestamp),
                    videoId
                );
            }

            router.refresh();
            onSaved?.();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    const timestamp = note?.timestamp_seconds ?? initialTimestamp;
    const minutes = Math.floor(timestamp / 60);
    const seconds = Math.floor(timestamp % 60);

    return (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--glass)] p-4">
            <div className="mb-4 flex items-center gap-2">
                <StickyNote size={22} className="text-[var(--muted)]" />

                <h3 className="text-md font-medium text-[var(--foreground)]">
                    {note ? "Edit note" : "Add a note"}
                </h3>
            </div>

            <div className="mb-3 flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5">
                <Clock size={15} className="text-[var(--muted)]" />

                <span className="text-sm text-[var(--muted)]">
                    Video timestamp
                </span>

                <span className="ml-auto text-xs text-[var(--muted)]">
                    {minutes}:{String(seconds).padStart(2, "0")}
                </span>
            </div>

            <textarea
                ref={textareaRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write something worth remembering..."
                rows={4}
                className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--muted)]"
            />

            <div className="mt-3 flex justify-end gap-2">
                {note && (
                    <button
                        onClick={onCancel}
                        type="button"
                        className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm"
                    >
                        Cancel
                    </button>
                )}

                <button
                    onClick={generateNotes}
                    type="button"
                    disabled={loading || !content.trim()}
                    className="flex items-center gap-2 rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] transition hover:opacity-90 disabled:opacity-50"
                >
                    <Plus size={15} />
                    {loading ? "Saving..." : note ? "Save Changes" : "Add Note"}
                </button>
            </div>
        </div>
    );
}