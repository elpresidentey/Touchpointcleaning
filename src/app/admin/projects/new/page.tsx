"use client";

import Link from "next/link";
import { AdminHeader } from "@/components/admin/admin-header";
import { ProjectForm } from "@/components/admin/project-form";

export default function NewProjectPage() {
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

        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-deep-green sm:text-3xl">
          Add a project
        </h1>
        <p className="mt-1 max-w-xl text-sm text-slate-600">
          Upload the before and after photos of a completed job. It appears on the homepage as
          soon as you save.
        </p>

        <div className="mt-6">
          <ProjectForm mode="create" />
        </div>
      </main>
    </>
  );
}
