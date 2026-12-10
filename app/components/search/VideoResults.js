"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

export default function VideoResults({ videos = [], loading, hasSearched }) {
    const router = useRouter();

    return (
        <section className="mb-10">
            {
               videos.length !== 0 && !loading && (
            <div className="mb-5">
                    <h2 className="text-xl font-semibold tracking-tight">
                    Videos
                </h2>
                <p className="text-sm text-[var(--muted)] mt-1">
                    {videos.length} results
                </p>
            </div>
                )
                }

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {videos.map((video) => (
                    <div
                        key={video.id}
                        onClick={() => router.push(`/watch/${video.id}`)}
                        className="group min-w-0 cursor-pointer rounded-xl p-2 -m-2 transition-all duration-200 hover:-translate-y-1 hover:bg-[var(--glass-hover)]"
                    >
                        <div className="relative aspect-video overflow-hidden rounded-xl bg-[var(--glass)] border border-[var(--border)]">
                            <img
                                src={video.thumbnail_url}
                                alt={video.title}
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                        </div>

                        <div className="mt-3">
                            <h3 className="text-sm font-medium leading-5 line-clamp-2">
                                {video.title}
                            </h3>

                            <p className="text-xs text-[var(--muted)] mt-2 truncate">
                                {video.channel_title}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}