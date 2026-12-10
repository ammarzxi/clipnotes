
"use client";

const tabs = ["All", "Recent", "Oldest", "Recently Updated", "Collections"];

export default function FilterTabs({ activeTab, onChange }) {
    return (
        <div className="flex items-center gap-2 overflow-x-auto">
            {tabs.map((tab) => (
                <button
                    key={tab}
                    type="button"
                    onClick={() => onChange(tab)}
                    className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors border ${
                        activeTab === tab
                            ? "bg-[var(--glass-hover)] border-[var(--border)] text-[var(--foreground)]"
                            : "border-transparent text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--glass)]"
                    }`}
                >
                    {tab}
                </button>
            ))}
        </div>
    );
}
