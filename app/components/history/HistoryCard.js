import Image from "next/image";
import Link from "next/link";
import { Clock3, CheckCircle2 } from "lucide-react";

export default function HistoryCard({ video }) {
  const progress = video.duration_seconds
    ? Math.min(
        (video.last_position_seconds / video.duration_seconds) * 100,
        100,
      )
    : 0;

  const watchedAt = new Date(video.last_watched_at).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    },
  );

  return (
    <Link
      href={`/watch/${video.id}`}
      className="group flex gap-4 rounded-xl border border-[var(--border)] bg-[var(--glass)] p-4 transition-colors hover:bg-[var(--glass-hover)]"
    >
      <div className="relative w-40 sm:w-48 shrink-0 aspect-video overflow-hidden rounded-lg">
        <Image
          src={video.thumbnail_url}
          alt={video.title}
          fill
          sizes="(max-width: 640px) 160px, 192px"
          className="object-cover"
        />

        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
          <div
            className="h-full bg-red-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
        <div>
          <h3 className="font-medium line-clamp-2 group-hover:text-[var(--foreground)]">
            {video.title}
          </h3>

          <p className="text-sm text-[var(--muted)] mt-1">
            {video.channel_title}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 text-xs text-[var(--muted)]">
          <span>{watchedAt}</span>

          <span className="flex items-center gap-1.5 shrink-0">
            {video.is_completed ? (
              <>
                <CheckCircle2 size={14} />
                Completed
              </>
            ) : (
              <>
                <Clock3 size={14} />
                In progress
              </>
            )}
          </span>
        </div>
      </div>
    </Link>
  );
}