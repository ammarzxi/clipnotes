import Link from "next/link";

export default function Grid({ collections = [] }) {
  if (!collections.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-lg font-medium text-[var(--foreground)]">
          No collections yet
        </h2>

        <p className="text-sm text-[var(--muted)] mt-2">
          Create a collection to organize your videos.
        </p>
      </div>
    );
  }

  return (
    <section className="w-full px-8 pb-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {collections.map((collection) => (
          <Link
            key={collection.id}
            href={`/collections/${collection.id}`}
            className="rounded-xl border border-[var(--border)] bg-[var(--glass)] hover:bg-[var(--glass-hover)] transition p-5"
          >
            <h2 className="text-base font-medium text-[var(--foreground)]">
              {collection.title}
            </h2>

            <p className="text-sm text-[var(--muted)] mt-2 line-clamp-2">
              {collection.description || "No description"}
            </p>

            <p className="text-xs text-[var(--muted)] mt-5">
              {collection.video_count} {collection.video_count === 1 ? "video" : "videos"}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}