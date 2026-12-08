
"use client"

import { createNotes } from "@/app/watch/[id]/actions";
import { updateNotes } from "@/app/watch/[id]/actions";
import { Clock, Plus, StickyNote } from "lucide-react";
import { useState } from "react";

export default function NoteInput({ initialContent, note, videoId, initialTimestamp }) {
    const [content, setContent] = useState(initialContent);
    const [loading, setLoading] = useState(false);

    async function generateNotes(content, timestamp, videoId) {
        setLoading(true);
        try {
            if (note) {
                await updateNotes(content, Math.floor(timestamp), note.id, videoId)
            } else {
                await createNotes(content, Math.floor(timestamp), videoId)
            }
            setContent(content)
        } catch (error) {
            console.log(error);
            return;
        } finally {
            setLoading(false);
        }
    }

    const minutes = Math.floor((initialTimestamp || 0) / 60);
    const seconds = Math.floor((initialTimestamp || 0) % 60);

    return (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--glass)] p-4">
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <StickyNote size={22} className="text-[var(--muted)]" />
                    <h3 className="text-md font-medium text-[var(--foreground)]">
                        Add a note
                    </h3>
                </div>
            </div>

            <div className="mb-3 flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5">
                <Clock size={15} className="text-[var(--muted)]" />

                <span className="text-sm text-[var(--muted)]">
                    Video timestamp
                </span>

                <span className="ml-auto text-xs text-[var(--muted)]">
                    {minutes} : {seconds}
                </span>
            </div>

            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write something worth remembering..."
                rows={4}
                className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--muted)]"
            />

            <div className="mt-3 flex items-center justify-between">
                <button
                    onClick={() => generateNotes(content, initialTimestamp, videoId)}
                    type="button"
                    disabled={loading}
                    className="ml-auto flex items-center gap-2 rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] transition hover:opacity-90 disabled:opacity-50"
                >
                    <Plus size={15} />
                    {loading ? "Adding Note..." : "Add Note"}
                </button>
            </div>
        </div>
    );
}
