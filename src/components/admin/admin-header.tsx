"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminHeader() {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function signOut() {
    setSigningOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      router.replace("/admin/login");
      router.refresh();
    }
  }

  return (
    <header className="border-b border-deep-green/10 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/admin" className="flex min-w-0 items-center gap-3">
          <Image
            src="/logo-mark.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 object-contain"
          />
          <span className="min-w-0">
            <span className="block truncate text-sm font-extrabold text-deep-green">
              Touchpoint admin
            </span>
            <span className="block truncate text-[11px] text-slate-500">
              Before &amp; after projects
            </span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            href="/#results"
            className="hidden rounded-full px-3 py-2 text-xs font-bold text-deep-green transition hover:bg-mint sm:inline-flex"
          >
            View site
          </Link>
          <button
            type="button"
            onClick={signOut}
            disabled={signingOut}
            className="rounded-full border border-deep-green/15 px-3.5 py-2 text-xs font-bold text-deep-green transition hover:border-deep-green hover:bg-deep-green hover:text-white disabled:opacity-60"
          >
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </div>
    </header>
  );
}
