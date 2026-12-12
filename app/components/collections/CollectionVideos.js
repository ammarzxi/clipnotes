
"use client";

import useLibraryActions from "@/app/library/utils.js";

export default function CollectionVideos({ videos = [] }) {
  const { handleWatch } = useLibraryActions();

  if (videos.length === 0) {
    return (
      <section className="w-full px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-[var(--muted)]">
            No videos in this collection yet.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full px-8 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              onClick={() => handleWatch(video.id)}
              className="group min-w-0 cursor-pointer rounded-xl p-2 -m-2 transition-all duration-200 hover:-translate-y-1 hover:bg-[var(--glass-hover)]"
            >
              <div className="aspect-video overflow-hidden rounded-xl bg-[var(--glass)] border border-[var(--border)]">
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
      </div>
    </section>
  );
}
