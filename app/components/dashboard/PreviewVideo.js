import { Play } from "lucide-react";

export default function VideoPreview({ metadata, onConfirm, onCancel, loading }) {
    if (!metadata) {
        return (
            <div className="w-full h-full min-h-64 aspect-video bg-[var(--glass)] border border-[var(--border)] rounded-xl flex flex-col items-center justify-center gap-2">
                <div className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center">
                    <Play size={18} className="text-[var(--muted)]" />
                </div>

                <p className="text-sm font-medium">
                    Your video preview
                </p>

                <p className="text-xs text-[var(--muted)]">
                    Import a YouTube video to see it here.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full h-full flex flex-col gap-4">
            <div className="aspect-video w-full rounded-lg overflow-hidden bg-[var(--glass)] border border-[var(--border)]">
                <img
                    src={metadata.thumbnail_url}
                    alt={metadata.title}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="flex flex-col gap-1 min-w-0">
                <h3 className="font-semibold text-sm line-clamp-2">
                    {metadata.title}
                </h3>

                <p className="text-xs text-[var(--muted)]">
                    {metadata.channel_title}
                </p>
            </div>

            <div className="flex items-center gap-2 mt-auto">
                <button
                    onClick={onCancel}
                    className="flex-1 px-4 py-2.5 rounded-lg border border-[var(--border)] text-sm font-medium hover:bg-[var(--glass)] transition"
                >
                    Cancel
                </button>

                <button
                    onClick={onConfirm}
                    disabled={loading}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-[var(--foreground)] text-[var(--background)] text-sm font-semibold hover:opacity-85 transition"
                >
                    {loading? "Importing video..." : "Import"}
                </button>
            </div>
        </div>
    );
}
