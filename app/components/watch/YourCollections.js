
import Link from "next/link";
import { Folder } from "lucide-react";

export default function YourCollections({ collections = [] }) {
    return (
        <section className="w-full px-8 py-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight">
                            Your Collections
                        </h2>

                        <p className="text-sm text-[var(--muted)] mt-1">
                            Organize your saved videos into collections.
                        </p>
                    </div>

                    <Link
                        href="/collections"
                        className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                    >
                        View all
                    </Link>
                </div>

                {collections.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <Folder
                            size={24}
                            className="text-[var(--muted)] mb-3"
                        />

                        <p className="text-sm font-medium">
                            No collections yet
                        </p>

                        <p className="text-sm text-[var(--muted)] mt-1">
                            Create a collection to organize your videos.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {collections.map((collection) => (
                            <Link
                                key={collection.id}
                                href={`/collections/${collection.id}`}
                                className="group rounded-xl border border-[var(--border)] bg-[var(--glass)] p-5 transition-colors hover:bg-[var(--glass-hover)]"
                            >
                                <Folder
                                    size={20}
                                    className="text-[var(--muted)] mb-4"
                                />

                                <h3 className="text-sm font-medium truncate">
                                    {collection.title}
                                </h3>

                                <p className="text-xs text-[var(--muted)] mt-1">
                                    {collection.video_count ?? 0} videos
                                </p>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
