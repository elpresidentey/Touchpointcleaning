"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { ProjectForm } from "@/components/admin/project-form";
import type { Project } from "@/lib/project-types";

type State = "loading" | "ready" | "missing" | "error";

export default function EditProjectPage() {
  return (
    <>
      <AdminHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <Link
          href="/admin"
          className="text-xs font-bold text-green-ink transition hover:text-deep-green"
        >
          ← All projects
        </Link>

        <Suspense fallback={<ProjectSkeleton />}>
          <EditProjectView />
        </Suspense>
      </main>
    </>
  );
}

function ProjectSkeleton() {
  return (
    <div className="mt-6 space-y-4" aria-busy="true">
      <div className="h-40 animate-pulse rounded-2xl border border-deep-green/10 bg-white" />
      <div className="h-56 animate-pulse rounded-2xl border border-deep-green/10 bg-white" />
      <span className="sr-only">Loading project…</span>
    </div>
  );
}

function EditProjectView() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id;

  const [status, setStatus] = useState<State>("loading");
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    async function load(projectId: string) {
      try {
        const response = await fetch(`/api/admin/projects/${projectId}`, { cache: "no-store" });

        if (response.status === 401) {
          router.replace("/admin/login");
          return;
        }
        if (response.status === 404) {
          if (!cancelled) setStatus("missing");
          return;
        }

        const data = (await response.json().catch(() => ({}))) as { project?: Project };

        if (!response.ok || !data.project) {
          if (!cancelled) setStatus("error");
          return;
        }

        if (!cancelled) {
          setProject(data.project);
          setStatus("ready");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    void load(id);

    return () => {
      cancelled = true;
    };
  }, [id, router]);

  const state: State = id ? status : "missing";

  if (state === "loading") {
    return <ProjectSkeleton />;
  }

  if (state === "missing") {
    return (
      <div className="mt-6 rounded-2xl border border-deep-green/10 bg-white p-8 text-center">
        <p className="text-base font-extrabold text-deep-green">Project not found</p>
        <p className="mt-1 text-sm text-slate-500">
          It may have been deleted. Go back to the project list.
        </p>
        <Link
          href="/admin"
          className="mt-5 inline-flex rounded-full bg-deep-green px-5 py-2.5 text-sm font-bold text-white"
        >
          Back to projects
        </Link>
      </div>
    );
  }

  if (state === "error" || !project) {
    return (
      <div className="mt-6 rounded-2xl border border-deep-green/10 bg-white p-8 text-center">
        <p className="text-base font-extrabold text-deep-green">Could not load the project</p>
        <p className="mt-1 text-sm text-slate-500">Check your connection and try again.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 inline-flex rounded-full border border-deep-green/15 px-5 py-2.5 text-sm font-bold text-deep-green transition hover:bg-mint"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <>
      <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-deep-green sm:text-3xl">
        Edit project
      </h1>
      <p className="mt-1 max-w-xl text-sm text-slate-600">
        Update the details or replace a photo. Changes appear on the homepage right away.
      </p>

      <div className="mt-6">
        <ProjectForm mode="edit" project={project} />
      </div>
    </>
  );
}
