
"use client";

import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange }) {
    return (
        <div className="flex items-center gap-3 w-full px-4 py-3 bg-[var(--glass)] border border-[var(--border)] rounded-xl transition-colors focus-within:bg-[var(--glass-hover)]">
            <Search size={18} className="text-[var(--muted)] shrink-0" />

            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search videos..."
                className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none"
            />

            {value && (
                <button
                    type="button"
                    onClick={() => onChange("")}
                    className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                >
                    <X size={16} />
                </button>
            )}
        </div>
    );
}
