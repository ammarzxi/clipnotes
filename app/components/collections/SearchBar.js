"use client";

export default function SearchBar({ search, setSearch, onSubmit }) {
  return (
    <section className="w-full px-8">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="max-w-7xl mb-12 mx-auto flex gap-2"
      >
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search collections..."
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--glass)] px-4 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--muted)]"
        />

        <button
          type="submit"
          className="rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)]"
        >
          Search
        </button>
      </form>
    </section>
  );
}