
import Link from "next/link";

export default function ContinueWatching({ videos = [] }) {
    if (!videos.length) {
        return null
    };

    return (
        <section className="w-full px-8 py-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-lg font-semibold tracking-tight">
                            Continue Watching
                        </h2>
                        <p className="text-sm text-[var(--muted)] mt-1">
                            Pick up where you left off.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {videos.map((video) => {
                        const progress = video.duration_seconds
                            ? (video.last_position_seconds / video.duration_seconds) * 100
                            : 0;

                        return (
                            <Link
                                key={video.id}
                                href={`/watch/${video.id}`}
                                className="group min-w-0"
                            >
                                <div className="relative aspect-video overflow-hidden rounded-xl bg-[var(--glass)] border border-[var(--border)]">
                                    {video.thumbnail_url && (
                                        <img
                                            src={video.thumbnail_url}
                                            alt={video.title}
                                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    )}

                                    <div className="absolute bottom-0 left-0 w-full h-1 bg-white/30">
                                        <div
                                            className="h-full bg-red-600"
                                            style={{
                                                width: `${Math.min(progress, 100)}%`
                                            }}
                                        />
                                    </div>
                                </div>

                                <div className="mt-3">
                                    <h3 className="text-sm font-medium line-clamp-2">
                                        {video.title}
                                    </h3>

                                    <p className="text-xs text-[var(--muted)] mt-2 truncate">
                                        {video.channel_title}
                                    </p>

                                    <p className="text-xs text-[var(--muted)] mt-1">
                                        Last watched: {new Date(video.last_watched_at).toLocaleDateString()}
                                    </p>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </section>
    );
}
