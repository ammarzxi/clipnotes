export default function WelcomeSection({ onCreate }) {
  return (
    <section className="w-full px-8 py-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--foreground)]">
            Your Collections
          </h1>

          <p className="text-sm text-[var(--muted)] mt-2">
            Organize your saved videos into collections.
          </p>
        </div>

        <button
          onClick={onCreate}
          className="rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)]"
        >
          Create collection
        </button>
      </div>
    </section>
  );
}