
import { Video, Clock3, CircleCheck } from "lucide-react";

export default function HistoryStats({ stats = {} }) {
  const items = [
    {
      label: "Total Watched",
      count: stats.total ?? 0,
      icon: Video,
    },
    {
      label: "In Progress",
      count: stats.inProgress ?? 0,
      icon: Clock3,
    },
    {
      label: "Completed",
      count: stats.completed ?? 0,
      icon: CircleCheck,
    },
  ];

  return (
    <section className="w-full max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-[var(--border)] bg-[var(--glass)] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[var(--muted)]">
                  {item.label}
                </p>

                <Icon size={18} className="text-[var(--muted)]" />
              </div>

              <p className="text-2xl font-semibold tracking-tight mt-3">
                {item.count}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
