
import { NotebookPen } from "lucide-react";

export default function RecentNotes({ notes = [] }) {
    return (
        <section className="w-full px-8 py-8 border-b border-[var(--border)]">
            <div className="mb-6">
                <h2 className="text-lg font-semibold">
                    Recent notes
                </h2>

                <p className="text-sm text-[var(--muted)] mt-1">
                    Your latest notes from saved videos.
                </p>
            </div>

            <div className="flex flex-col gap-4">
                {notes.map((note) => (
                    <div
                        key={note.id}
                        className="flex items-start gap-4"
                    >
                        <div className="w-11 h-11 shrink-0 rounded-lg bg-[var(--glass)] border border-[var(--border)] flex items-center justify-center">
                            <NotebookPen
                                size={19}
                                className="text-[var(--muted)]"
                            />
                        </div>

                        <div className="flex flex-col gap-1 min-w-0">
                            <p className="text-sm line-clamp-2">
                                {note.content}
                            </p>

                            <p className="text-xs text-[var(--muted)]">
                                {note.videos.title}
                            </p>

                            <p className="text-xs text-[var(--muted)]">
                                Added: 
                                {new Date(note.created_at).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                ))}

                {notes.length === 0 && (
                    <p className="text-sm text-[var(--muted)]">
                        No notes created yet.
                    </p>
                )}
            </div>
        </section>
    );
}
