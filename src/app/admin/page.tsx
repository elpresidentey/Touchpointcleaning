"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { isMissingSchemaError } from "@/lib/admin-project-input";
import type { Project } from "@/lib/project-types";

type ViewState = "loading" | "ready" | "unconfigured" | "error";

export default function AdminProjectsPage() {
  const router = useRouter();
  const [view, setView] = useState<ViewState>("loading");
  const [projects, setProjects] = useState<Project[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [setupNote, setSetupNote] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchProjects() {
      try {
        const response = await fetch("/api/admin/projects", { cache: "no-store" });

        if (cancelled) return;

        if (response.status === 401) {
          router.replace("/admin/login");
          return;
        }

        if (response.status === 503) {
          setSetupNote(null);
          setView("unconfigured");
          return;
        }

        const data = (await response.json().catch(() => ({}))) as {
          projects?: Project[];
          error?: string;
        };

        if (cancelled) return;

        if (!response.ok) {
          const error = data.error ?? "";

          if (isMissingSchemaError(error)) {
            setSetupNote(error);
            setView("unconfigured");
            return;
          }

          setMessage(error || "Could not load your projects.");
          setView("error");
          return;
        }

        setProjects(data.projects ?? []);
        setSetupNote(null);
        setView("ready");
      } catch {
        if (cancelled) return;
        setMessage("Could not reach the server. Check your connection and try again.");
        setView("error");
      }
    }

    void fetchProjects();

    return () => {
      cancelled = true;
    };
  }, [router, reloadKey]);

  async function move(id: string, direction: -1 | 1) {
    const index = projects.findIndex((project) => project.id === id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= projects.length) return;

    const next = [...projects];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);

    setProjects(next);
    setMessage(null);

    try {
      const response = await fetch("/api/admin/projects/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: next.map((project) => project.id) }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setMessage(data.error ?? "Could not reorder the projects.");
        setReloadKey((key) => key + 1);
      }
    } catch {
      setMessage("Could not reach the server. The new order may not be saved.");
      setReloadKey((key) => key + 1);
    }
  }

  async function togglePublished(project: Project) {
    setBusyId(project.id);
    setMessage(null);

    try {
      const form = new FormData();
      form.set("title", project.title);
      form.set("tag", project.tag);
      form.set("location", project.location);
      form.set("note", project.note);
      form.set("published", project.published ? "false" : "true");

      const response = await fetch(`/api/admin/projects/${project.id}`, {
        method: "PATCH",
        body: form,
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setMessage(data.error ?? "Could not update the project.");
        return;
      }

      setProjects((current) =>
        current.map((item) =>
          item.id === project.id ? { ...item, published: !item.published } : item,
        ),
      );
    } catch {
      setMessage("Could not reach the server. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  async function remove(project: Project) {
    const confirmed = window.confirm(
      `Delete “${project.title}”? The photos will be removed too. This cannot be undone.`,
    );
    if (!confirmed) return;

    setBusyId(project.id);
    setMessage(null);

    try {
      const response = await fetch(`/api/admin/projects/${project.id}`, { method: "DELETE" });
      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setMessage(data.error ?? "Could not delete the project.");
        return;
      }

      setProjects((current) => current.filter((item) => item.id !== project.id));
    } catch {
      setMessage("Could not reach the server. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <>
      <AdminHeader />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-deep-green sm:text-3xl">
              Projects
            </h1>
            <p className="mt-1 max-w-xl text-sm text-slate-600">
              These are the before &amp; after spaces shown on your homepage. Add a project,
              swap the photos, or hide one from visitors.
            </p>
          </div>

          {view === "ready" ? (
            <Link
              href="/admin/projects/new"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                +
              </span>
              Add project
            </Link>
          ) : null}
        </div>

        {message ? (
          <p
            role="alert"
            className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
          >
            {message}
          </p>
        ) : null}

        {view === "loading" ? (
          <div className="mt-8 grid gap-3" aria-busy="true">
            {[0, 1, 2].map((key) => (
              <div
                key={key}
                className="h-24 animate-pulse rounded-2xl border border-deep-green/10 bg-white"
              />
            ))}
            <span className="sr-only">Loading projects…</span>
          </div>
        ) : null}

        {view === "unconfigured" ? <SetupNotice note={setupNote} /> : null}

        {view === "error" ? (
          <div className="mt-8 rounded-2xl border border-deep-green/10 bg-white p-6">
            <p className="text-sm text-slate-600">
              The projects could not be loaded. Check your Supabase settings and try again.
            </p>
            <button
              type="button"
              onClick={() => {
                setView("loading");
                setReloadKey((key) => key + 1);
              }}
              className="mt-4 rounded-full border border-deep-green/15 px-4 py-2 text-sm font-bold text-deep-green transition hover:bg-mint"
            >
              Try again
            </button>
          </div>
        ) : null}

        {view === "ready" && projects.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-deep-green/20 bg-white p-10 text-center">
            <p className="text-base font-extrabold text-deep-green">No projects yet</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
              Add your first before &amp; after pair and it will appear on the homepage straight
              away.
            </p>
            <Link
              href="/admin/projects/new"
              className="btn-primary mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white"
            >
              Add your first project
            </Link>
          </div>
        ) : null}

        {view === "ready" && projects.length > 0 ? (
          <div className="mt-8 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
              {projects.length} {projects.length === 1 ? "project" : "projects"}
            </p>

            <ul className="space-y-3">
              {projects.map((project, index) => {
                const busy = busyId === project.id;

                return (
                  <li
                    key={project.id}
                    className={`flex flex-col gap-3 rounded-2xl border p-3 transition sm:flex-row sm:items-center ${
                      project.published
                        ? "border-deep-green/10 bg-white"
                        : "border-dashed border-deep-green/20 bg-white/60"
                    } ${busy ? "opacity-60" : ""}`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.after}
                        alt=""
                        className="h-16 w-24 shrink-0 rounded-xl border border-deep-green/10 bg-mint object-cover"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="truncate text-sm font-extrabold text-deep-green">
                            {project.title}
                          </h2>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              project.published
                                ? "bg-pale-lime text-green-ink"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {project.published ? "Live" : "Hidden"}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {[project.tag, project.location].filter(Boolean).join(" · ") || "—"}
                        </p>
                        <p className="mt-1 hidden line-clamp-1 text-xs text-slate-400 sm:block">
                          {project.note || "No description yet."}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:justify-end">
                      <div className="flex overflow-hidden rounded-full border border-deep-green/15">
                        <button
                          type="button"
                          onClick={() => void move(project.id, -1)}
                          disabled={index === 0 || busy}
                          aria-label={`Move ${project.title} up`}
                          className="px-2.5 py-2 text-xs font-bold text-deep-green transition hover:bg-mint disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          onClick={() => void move(project.id, 1)}
                          disabled={index === projects.length - 1 || busy}
                          aria-label={`Move ${project.title} down`}
                          className="border-l border-deep-green/15 px-2.5 py-2 text-xs font-bold text-deep-green transition hover:bg-mint disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          ↓
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => void togglePublished(project)}
                        disabled={busy}
                        className="rounded-full border border-deep-green/15 px-3 py-2 text-xs font-bold text-deep-green transition hover:bg-mint disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {project.published ? "Hide" : "Publish"}
                      </button>

                      <Link
                        href={`/admin/projects/${project.id}`}
                        className="rounded-full bg-deep-green px-3 py-2 text-xs font-bold text-white transition hover:bg-forest"
                      >
                        Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => void remove(project)}
                        disabled={busy}
                        className="rounded-full border border-red-200 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="pt-2 text-center text-xs text-slate-500">
              <Link href="/#results" className="font-bold text-green-ink hover:text-deep-green">
                View the gallery on the website →
              </Link>
            </p>
          </div>
        ) : null}
      </main>
    </>
  );
}

function SetupNotice({ note }: { note?: string | null }) {
  return (
    <div className="mt-8 rounded-2xl border border-yellow-accent/40 bg-white p-6 shadow-sm sm:p-8">
      <span className="inline-flex items-center gap-2 rounded-full bg-yellow-accent/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-deep-green">
        One-time setup
      </span>
      <h2 className="mt-4 text-xl font-extrabold text-deep-green">Finish the Supabase setup</h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-600">
        The admin panel stores projects in Supabase so every visitor sees the updates without a
        redeploy. This is a one-time setup.
      </p>

      {note ? (
        <p className="mt-4 rounded-xl border border-yellow-accent/50 bg-yellow-accent/10 px-4 py-3 text-sm font-semibold text-deep-green">
          {note}
        </p>
      ) : null}

      <ol className="mt-6 space-y-4 text-sm text-slate-700">
        <li className="flex gap-3">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-deep-green text-xs font-bold text-white">
            1
          </span>
          <span>
            Create a free project at{" "}
            <a
              href="https://supabase.com/dashboard"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-green-ink underline underline-offset-2 hover:text-deep-green"
            >
              supabase.com/dashboard
            </a>
            .
          </span>
        </li>
        <li className="flex gap-3">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-deep-green text-xs font-bold text-white">
            2
          </span>
          <span>
            Open the <strong>SQL Editor</strong> in Supabase and run the file{" "}
            <code className="rounded bg-mint px-1.5 py-0.5 font-mono text-xs">supabase/schema.sql</code>{" "}
            from this project. It creates the projects table and the photo bucket.
          </span>
        </li>
        <li className="flex gap-3">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-deep-green text-xs font-bold text-white">
            3
          </span>
          <div className="min-w-0">
            <p>
              Add these environment variables in Vercel (Settings → Environment Variables) and
              in <code className="rounded bg-mint px-1.5 py-0.5 font-mono text-xs">.env.local</code>{" "}
              for local development:
            </p>
            <pre className="mt-2 overflow-x-auto rounded-xl bg-forest p-4 text-xs leading-relaxed text-pale-lime">
{`NEXT_PUBLIC_SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
ADMIN_PASSWORD=choose-a-strong-password
ADMIN_SESSION_SECRET=any-long-random-string`}
            </pre>
            <p className="mt-2 text-xs text-slate-500">
              Both Supabase values are on the project&apos;s <strong>Settings → API</strong> page.
            </p>
          </div>
        </li>
        <li className="flex gap-3">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-deep-green text-xs font-bold text-white">
            4
          </span>
          <span>Redeploy the site, then come back to this page and refresh.</span>
        </li>
      </ol>
    </div>
  );
}
