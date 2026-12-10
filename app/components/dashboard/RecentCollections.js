
import { Folder } from "lucide-react";

export default function RecentCollections({ collections = [] }) {
    return (
        <section className="w-full px-8 py-8 border-b border-[var(--border)]">
            <div className="mb-6">
                <h2 className="text-lg font-semibold">
                    Your collections
                </h2>

                <p className="text-sm text-[var(--muted)] mt-1">
                    Recently created collections in your library.
                </p>
            </div>

            <div className="flex flex-col gap-4">
                {collections.map((collection) => (
                    <div
                        key={collection.id}
                        className="flex items-center gap-4"
                    >
                        <div className="w-11 h-11 shrink-0 rounded-lg bg-[var(--glass)] border border-[var(--border)] flex items-center justify-center">
                            <Folder size={19} className="text-[var(--muted)]" />
                        </div>

                        <div className="flex flex-col gap-1 min-w-0">
                            <h3 className="text-sm font-medium truncate">
                                {collection.title}
                            </h3>

                            <p className="text-xs text-[var(--muted)] truncate">
                                {collection.description || "No description"}
                            </p>

                            <p className="text-xs text-[var(--muted)]">
                                Created: 
                                {new Date(collection.created_at).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                ))}

                {collections.length === 0 && (
                    <p className="text-sm text-[var(--muted)]">
                        No collections created yet.
                    </p>
                )}
            </div>
        </section>
    );
}
