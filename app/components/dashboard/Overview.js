
import { Play, NotebookPen, Folder, FileText } from "lucide-react";

export default async function Overview({ videoCount, noteCount, collectionCount, summaryCount }) {
const stats = [
    { title: "Videos", count: videoCount, icon: Play },
    { title: "Notes", count: noteCount, icon: NotebookPen },
    { title: "Collections", count: collectionCount, icon: Folder },
    { title: "Summaries", count: summaryCount, icon: FileText },
];
    return (
        <section className="w-full px-8 py-8 border-b border-[var(--border)]">
           <h2 className="text-lg font-semibold">
            Overview 
            </h2>

            <p className="text-sm text-[var(--muted)] mb-6">
                A quick look at your activity and saved content.
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="flex flex-col gap-4 p-5 rounded-xl border border-[var(--border)]"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-[var(--muted)]">
                                    {stat.title}
                                </p>

                                <Icon size={18} className="text-[var(--muted)]" />
                            </div>

                            <p className="text-3xl font-semibold tracking-tight">
                                {stat.count}
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
