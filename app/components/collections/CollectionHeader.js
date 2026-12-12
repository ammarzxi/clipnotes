export default function CollectionHeader({ collection }) {
  return (
    <section className="w-full px-8 py-10 border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-[var(--foreground)]">
            Your Collection
          </h1>

          <p className="text-sm md:text-base text-[var(--muted)] mt-2">
            Manage and revisit the videos saved in this collection.
          </p>
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-[var(--foreground)]">
            {collection.title}
          </h2>

          {collection.description && (
            <p className="text-sm text-[var(--muted)] mt-2">
              {collection.description}
            </p>
          )}

          <p className="text-xs text-[var(--muted)] mt-3">
            {
                !collection.video_count ? "No videos in this collection." : collection.video_count === 1 ? "1 video" : `${collection.video_count} videos`
            }
          </p>
        </div>
      </div>
    </section>
  );
}