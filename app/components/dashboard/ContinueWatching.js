
export default function ContinueWatching({ videos = [] }) {
    return (
        <section className="w-full px-8 py-8 border-b border-[var(--border)]">
            <div className="mb-6">
                <h2 className="text-lg font-semibold">
                    Continue watching
                </h2>

                <p className="text-sm text-[var(--muted)] mt-1">
                    Pick up where you last left off.
                </p>
            </div>

            <div className="flex flex-col gap-4">
                {videos.map((video) => (
                    <div
                        key={video.id}
                        className="flex items-center gap-4"
                    >
                        <div className="w-36 aspect-video shrink-0 rounded-lg bg-[var(--glass)] border border-[var(--border)] overflow-hidden">
                            {video.videos.thumbnail_url && (
                                <img
                                    src={video.videos.thumbnail_url}
                                    alt={video.videos.title}
                                    className="w-full h-full object-cover"
                                />
                            )}
                        </div>

                        <div className="flex flex-col gap-1 min-w-0">
                            <h3 className="text-sm font-medium truncate">
                                {video.videos.title}
                            </h3>

                            <p className="text-xs text-[var(--muted)]">
                                {video.videos.channel_title}
                            </p>

                            <p className="text-xs text-[var(--muted)]">
                                Last watched: 
                                {new Date(video.last_watched_at).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                ))}

                {videos.length === 0 && (
                    <p className="text-sm text-[var(--muted)]">
                        No recently watched videos yet.
                    </p>
                )}
            </div>
        </section>
    );
}
