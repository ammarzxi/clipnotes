
"use client";

import { useState } from "react";

export default function VideosModal({ isOpen, onClose, videos, onAdd, collectionId, collectionVideo }) {
  const [selectedVideoIds, setSelectedVideoIds] = useState([]);

  if (!isOpen) return null;

  const availableVideos = videos.filter((video) => !collectionVideo.some((collectionVideo) => collectionVideo.id === video.id)
);
  function toggleVideo(videoId) {
  if (!selectedVideoIds.includes(videoId)) {
    setSelectedVideoIds([...selectedVideoIds, videoId]);
  } else {
    setSelectedVideoIds(
      selectedVideoIds.filter((id) => id !== videoId)
    );
  }
}

  async function handleSubmit() {
    try {
      await onAdd(collectionId,selectedVideoIds);
      setSelectedVideoIds([]);
      onClose();
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Add videos
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 max-h-96 space-y-3 overflow-y-auto">
          {availableVideos.map((video) => (
            <label
              key={video.id}
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-[var(--border)] p-3 hover:bg-[var(--glass-hover)]"
            >
              <input
                type="checkbox"
                checked={selectedVideoIds.includes(video.id)}
                onChange={() => toggleVideo(video.id)}
              />

              <img
                src={video.thumbnail_url}
                alt=""
                className="h-14 w-24 rounded-md object-cover"
              />

              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[var(--foreground)]">
                  {video.title}
                </p>
                <p className="text-xs text-[var(--muted)]">
                  {video.channel_title}
                </p>
              </div>
            </label>
          ))}

          {videos.length === 0 && (
            <p className="py-8 text-center text-sm text-[var(--muted)]">
              No videos available to add.
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm text-[var(--muted)] hover:bg-[var(--glass-hover)]"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={selectedVideoIds.length === 0}
            className="rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] transition disabled:opacity-40"
          >
            Add {selectedVideoIds.length} videos
          </button>
        </div>
      </div>
    </div>
  );
}
