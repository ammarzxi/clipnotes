"use client";

import { Clock3, CircleCheck, List } from "lucide-react";

const filters = [
  {
    label: "All",
    value: "all",
    icon: List,
  },
  {
    label: "In Progress",
    value: "in-progress",
    icon: Clock3,
  },
  {
    label: "Completed",
    value: "completed",
    icon: CircleCheck,
  },
];

export default function HistoryFilters({ activeFilter, setActiveFilter }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {filters.map((filter) => {
        const Icon = filter.icon;
        const active = activeFilter === filter.value;

        return (
          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm border transition-colors ${
              active
                ? "bg-[var(--glass-hover)] border-[var(--border)] text-[var(--foreground)]"
                : "border-transparent text-[var(--muted)] hover:bg-[var(--glass)]"
            }`}
          >
            <Icon size={15} />
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}