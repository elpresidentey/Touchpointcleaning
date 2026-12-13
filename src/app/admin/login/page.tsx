"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? "Could not sign in.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <Link href="/" className="mx-auto flex w-fit items-center gap-3">
          <Image
            src="/logo-mark.png"
            alt="Touchpoint Cleaning Hub"
            width={52}
            height={52}
            className="h-12 w-12 object-contain"
            priority
          />
          <span className="text-sm font-extrabold uppercase tracking-[0.14em] text-deep-green">
            Touchpoint
          </span>
        </Link>

        <div className="mt-8 rounded-2xl border border-deep-green/10 bg-white p-6 shadow-xl shadow-deep-green/5">
          <h1 className="text-xl font-extrabold text-deep-green">Client sign in</h1>
          <p className="mt-1 text-sm text-slate-500">
            Enter the admin password to manage the before &amp; after projects.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-green-ink"
              >
                Password
              </label>
              <div className="mt-2 flex rounded-xl border border-deep-green/15 bg-white shadow-sm transition focus-within:border-green-ink focus-within:ring-4 focus-within:ring-leaf-green/15">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                  autoFocus
                  className="min-w-0 flex-1 rounded-xl bg-transparent px-3.5 py-2.5 text-sm text-deep-green outline-none placeholder:text-slate-400"
                  placeholder="Admin password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="shrink-0 rounded-xl px-3 text-xs font-bold text-green-ink transition hover:text-deep-green"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-semibold text-red-700"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={busy}
              className="btn-primary w-full rounded-xl px-4 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          <Link href="/" className="font-bold text-green-ink hover:text-deep-green">
            ← Back to the website
          </Link>
        </p>
      </div>
    </div>
  );
}
