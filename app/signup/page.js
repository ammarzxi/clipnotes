"use client";

import Link from "next/link";
import { signup } from "./signup";

export default function Signup() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold tracking-tight">
            Create an account
          </h1>

          <p className="text-[var(--muted)] text-sm mt-3">
            Start building your personal learning workspace.
          </p>
        </div>

        <form
          action={signup}
          className="bg-[var(--glass)] border border-[var(--border)] rounded-2xl p-6 md:p-8 space-y-5"
        >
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
              placeholder="Create a password"
              required
              className="w-full bg-[var(--background)] border border-[var(--border)] rounded-lg px-4 py-3 text-sm outline-none focus:border-[var(--muted)] transition"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="confirmPassword"
              className="text-sm text-[var(--muted)]"
            >
              Confirm password
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Enter your password again"
              required
              className="w-full bg-[var(--background)] border border-[var(--border)] rounded-lg px-4 py-3 text-sm outline-none focus:border-[var(--muted)] transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[var(--foreground)] text-[var(--background)] rounded-lg py-3 text-sm font-semibold hover:opacity-85 transition"
          >
            Create account
          </button>

          <p className="text-center text-sm text-[var(--muted)]">
            Already have an account?
            <Link
              href="/login"
              className="text-[var(--foreground)] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
