"use client";

import { Search, X } from "lucide-react";

export default function HistorySearch({ search, setSearch }) {
  return (
    <div className="relative w-full sm:max-w-sm">
      <Search
        size={17}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
      />

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search your history..."
        className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--glass)] text-sm outline-none focus:border-[var(--muted)]"
      />

      {search && (
        <button
          onClick={() => setSearch("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--foreground)]"
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}