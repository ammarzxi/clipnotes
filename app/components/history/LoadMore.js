
"use client";

import { LoaderCircle } from "lucide-react";

export default function LoadMore({ onLoadMore, loading, hasMore }) {
  if (!hasMore) return null;

  return (
    <div className="flex justify-center py-8">
      <button
        onClick={onLoadMore}
        disabled={loading}
        className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--glass)] text-sm text-[var(--muted)] hover:bg-[var(--glass-hover)] hover:text-[var(--foreground)] transition-colors disabled:opacity-50"
      >
        {loading && <LoaderCircle size={16} className="animate-spin" />}
        {loading ? "Loading..." : "Load More"}
      </button>
    </div>
  );
}
