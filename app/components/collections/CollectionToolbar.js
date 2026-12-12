
"use client";

import { Plus, Search } from "lucide-react";

export default function CollectionToolbar({
  search,
  setSearch,
  videoCount,
  onAddVideos,
}) {
  return (
    <section className="w-full px-8 pt-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 w-full sm:w-64 rounded-lg border border-[var(--border)] bg-[var(--glass)] px-3 py-2">
            <Search size={16} className="text-[var(--muted)]" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search videos..."
              className="w-full bg-transparent text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]"
            />
          </div>

          <button
            onClick={onAddVideos}
            className="flex shrink-0 items-center gap-2 rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] transition-opacity hover:opacity-80"
          >
            <Plus size={16} />
            Add Videos
          </button>
        </div>
      </div>
    </section>
  );
}
