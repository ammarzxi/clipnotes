"use client";

import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";

export default function SummaryResults({ summaries = [], loading, hasSearched }) {
    const router = useRouter();

    if (summaries.length === 0) return null;

    return (
        <section className="mb-10">
            <div className="mb-5">
                <h2 className="text-xl font-semibold tracking-tight">
                    Summaries
                </h2>

                <p className="text-sm text-[var(--muted)] mt-1">
                    {summaries.length} results
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {summaries.map((summary) => (
                    <div
                        key={summary.id}
                        onClick={() => router.push(`/watch/${summary.video_id}`)}
                        className="group min-w-0 cursor-pointer rounded-xl p-4 border border-[var(--border)] bg-[var(--glass)] transition-all duration-200 hover:-translate-y-1 hover:bg-[var(--glass-hover)]"
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <FileText
                                size={15}
                                className="text-[var(--muted)] shrink-0"
                            />

                            <p className="text-xs text-[var(--muted)] truncate">
                                {summary.videos?.title || "Untitled video"}
                            </p>
                        </div>

                        <p className="text-sm text-[var(--foreground)] line-clamp-5 whitespace-pre-wrap">
                            {summary.summary}
                        </p>

                        <div className="flex justify-end mt-4 pt-3 border-t border-[var(--border)]">
                            <span className="text-xs text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors">
                                View video →
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}