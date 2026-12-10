
"use client";

import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange }) {
    return (
        <div className="flex items-center gap-3 w-full px-4 py-3 bg-[var(--glass)] border border-[var(--border)] rounded-xl transition-colors focus-within:bg-[var(--glass-hover)]">
            <button type="submit" aria-label="Search">
                <Search
                    size={18}
                    className="text-[var(--muted)] shrink-0 hover:text-[var(--foreground)] transition-colors"
                />
            </button>

            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search your content..."
                className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none"
            />

            {value && (
                <button
                    disabled={value.length === 0}
                    type="button"
                    onClick={() => onChange("")}
                    aria-label="Clear search"
                    className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                >
                    <X size={16} />
                </button>
            )}
        </div>
    );
}
