
export default function WelcomeSection() {
  return (
    <section className="w-full px-8 py-10 border-b border-[var(--border)]">
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Watch History
          </h1>

          <p className="text-sm md:text-base text-[var(--muted)]">
            Keep track of the videos you've watched and pick up where you left off.
          </p>
        </div>
    </section>
  );
}
