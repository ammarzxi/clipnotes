
"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { getVideoMetadata} from "@/app/dashboard/actions";
import { getYoutubeVideoId } from "@/app/dashboard/utils";

export default function ImportVideo({ setMetadata, setLoading, loading }) {
    const [url, setUrl] = useState("");
    const [error, setError] = useState("");

    async function handleImport() {
        setError("");
        setLoading(true);
        
        if (!url.trim()) {
            setError("Please enter a YouTube URL.");
            return;
        }

        try {
            const videoId = getYoutubeVideoId(url);
            const metadata = await getVideoMetadata(videoId);

            setMetadata(metadata);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="w-full max-w-xl">
            <div className="flex items-center gap-3">
                <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste a YouTube URL..."
                    className="flex-1 min-w-0 px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--glass)] text-sm outline-none focus:border-[var(--foreground)]"
                />

                <button
                    onClick={handleImport}
                    disabled={loading}
                    className="flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--foreground)] text-[var(--background)] text-sm font-medium hover:opacity-85 transition disabled:opacity-50"
                >
                    <Plus size={17} />
                    Import
                </button>
            </div>

            {error && (
                <p className="text-sm text-red-500 mt-2">
                    {error}
                </p>
            )}
        </div>
    );
}
