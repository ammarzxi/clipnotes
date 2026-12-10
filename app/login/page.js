
import Link from "next/link";
import { login } from "./login";

export default function Login() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-md">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold tracking-tight">
            Welcome back
          </h1>

          <p className="text-[var(--muted)] text-sm mt-3">
            Sign in to continue to your workspace.
          </p>
        </div>

        <form action={login} className="bg-[var(--glass)] border border-[var(--border)] rounded-2xl p-6 md:p-8 space-y-5">

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm text-[var(--muted)]">
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              className="w-full bg-[var(--background)] border border-[var(--border)] rounded-lg px-4 py-3 text-sm outline-none focus:border-[var(--muted)] transition"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm text-[var(--muted)]">
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              required
              className="w-full bg-[var(--background)] border border-[var(--border)] rounded-lg px-4 py-3 text-sm outline-none focus:border-[var(--muted)] transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[var(--foreground)] text-[var(--background)] rounded-lg py-3 text-sm font-semibold hover:opacity-85 transition"
          >
            Sign in
          </button>

          <p className="text-center text-sm text-[var(--muted)]">
            Don't have an account?
            <Link
              href="/signup"
              className="text-[var(--foreground)] hover:underline"
            >
              Create one
            </Link>
          </p>

        </form>
      </div>
    </section>
  );
}
