
"use client";

import { useState } from "react";
import { handleGenerateSummary } from "@/app/watch/utils";
import { updateSummaries } from "@/app/watch/actions";
import { Sparkles, FileText } from "lucide-react";
import Markdown from "./Markdown";

export default function SummaryPanel({ id, videoId, initialSummary }) {
    const [summary, setSummary] = useState(initialSummary);
    const [loading, setLoading] = useState(false);

    async function generateSummary(ytId) {
        setLoading(true);

        try {
            const result = await handleGenerateSummary(ytId);
            await updateSummaries(result, videoId);
            setSummary(result);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--glass)] p-4">
            <div className="mb-2 flex items-center gap-2">
                <Sparkles size={22} className="text-[var(--muted)]" />
                <h2 className="text-md font-medium text-[var(--foreground)]">Summary</h2>
            </div>

            <p className="mb-4 text-sm text-[var(--muted)]">
                Get a breakdown of this video with AI.
            </p>

            <button
                onClick={() => generateSummary(id)}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--foreground)] px-4 py-2.5 text-sm font-medium text-[var(--background)] transition hover:opacity-90 disabled:opacity-50"
            >
                <Sparkles size={15} />
                {loading ? "Generating..." : "Generate summary"}
            </button>

            {summary ? (
                <div className="mt-4 max-h-80 overflow-y-auto pr-2">
                    <Markdown content={summary} />
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center gap-2 py-6 text-center">
                    <FileText size={24} className="text-[var(--muted)]" />

                    <p className="text-sm text-[var(--muted)]">
                        No summary yet
                    </p>
                </div>
            )}
        </section>
    );
}
