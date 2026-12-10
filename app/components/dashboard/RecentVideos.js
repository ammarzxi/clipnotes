
export default function RecentVideos({ videos = [] }) {
    return (
        <section className="w-full px-8 py-8 border-b border-[var(--border)]">
            <div className="mb-6">
                <h2 className="text-lg font-semibold">
                    Recently added
                </h2>

                <p className="text-sm text-[var(--muted)] mt-1">
                    Your latest videos added to ClipNotes.
                </p>
            </div>

            <div className="flex flex-col gap-4">
                {videos.map((video) => (
                    <div
                        key={video.id}
                        className="flex items-center gap-4"
                    >
                        <div className="w-36 aspect-video shrink-0 rounded-lg bg-[var(--glass)] border border-[var(--border)] overflow-hidden">
                            {video.thumbnail_url && (
                                <img
                                    src={video.thumbnail_url}
                                    alt={video.title}
                                    className="w-full h-full object-cover"
                                />
                            )}
                        </div>

                        <div className="flex flex-col gap-1 min-w-0">
                            <h3 className="text-sm font-medium truncate">
                                {video.title}
                            </h3>

                            <p className="text-xs text-[var(--muted)]">
                                {video.channel_title}
                            </p>

                            <p className="text-xs text-[var(--muted)]">
                                Added: 
                                {new Date(video.created_at).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                ))}

                {videos.length === 0 && (
                    <p className="text-sm text-[var(--muted)]">
                        No videos added yet.
                    </p>
                )}
            </div>
        </section>
    );
}
