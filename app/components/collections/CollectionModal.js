"use client";

import { useState } from "react";

export default function CollectionModal({ isOpen, onClose, onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    onCreate({
      title: title.trim(),
      description: description.trim(),
    });

    setTitle("");
    setDescription("");
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Create collection
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label className="text-sm text-[var(--foreground)]">
              Title
            </label>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Web Development"
              maxLength={60}
              required
              className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--glass)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--muted)]"
            />
          </div>

          <div>
            <label className="text-sm text-[var(--foreground)]">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this collection about?"
              maxLength={200}
              rows={3}
              className="mt-2 w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--glass)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--muted)]"
            />
          </div>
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
            type="submit"
            disabled={!title.trim()}
            className="rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] transition disabled:opacity-40"
          >
            Create collection
          </button>
        </div>
      </form>
    </div>
  );
}