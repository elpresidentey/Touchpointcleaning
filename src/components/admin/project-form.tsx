"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { prepareImageForUpload } from "@/lib/compress-image";
import type { Project } from "@/lib/project-types";

type ProjectFormProps = {
  mode: "create" | "edit";
  project?: Project;
};

const inputClass =
  "w-full rounded-xl border border-deep-green/15 bg-white px-3.5 py-2.5 text-sm text-deep-green shadow-sm outline-none transition placeholder:text-slate-400 focus:border-green-ink focus:ring-4 focus:ring-leaf-green/15";

const labelClass = "block text-xs font-bold uppercase tracking-[0.14em] text-green-ink";

function PhotoField({
  id,
  label,
  preview,
  onChange,
}: {
  id: string;
  label: string;
  preview: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <span className={labelClass}>{label}</span>
      <div className="mt-2 overflow-hidden rounded-xl border border-deep-green/15 bg-mint">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="" className="aspect-[4/3] w-full object-cover" />
        ) : (
          <div className="grid aspect-[4/3] place-items-center px-4 text-center text-xs text-slate-500">
            No photo selected yet
          </div>
        )}
        <label
          htmlFor={id}
          className="block cursor-pointer border-t border-deep-green/10 bg-white px-3 py-2.5 text-center text-xs font-bold text-deep-green transition hover:bg-pale-lime"
        >
          Choose photo
        </label>
        <input
          id={id}
          name={id}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={onChange}
        />
      </div>
    </div>
  );
}

export function ProjectForm({ mode, project }: ProjectFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState(project?.title ?? "");
  const [tag, setTag] = useState(project?.tag ?? "");
  const [location, setLocation] = useState(project?.location ?? "");
  const [note, setNote] = useState(project?.note ?? "");
  const [published, setPublished] = useState(project?.published ?? true);

  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [afterFile, setAfterFile] = useState<File | null>(null);
  const [beforePreview, setBeforePreview] = useState(project?.before ?? "");
  const [afterPreview, setAfterPreview] = useState(project?.after ?? "");

  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  function pickPhoto(
    event: ChangeEvent<HTMLInputElement>,
    setFile: (file: File | null) => void,
    setPreview: (url: string) => void,
  ) {
    const file = event.target.files?.[0] ?? null;
    if (!file) return;
    setFile(file);
    setPreview(URL.createObjectURL(file));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError("Give the project a title.");
      return;
    }

    if (mode === "create" && (!beforeFile || !afterFile)) {
      setError("Add both a before photo and an after photo.");
      return;
    }

    setBusy(true);

    try {
      const form = new FormData();
      form.set("title", title.trim());
      form.set("tag", tag.trim());
      form.set("location", location.trim());
      form.set("note", note.trim());
      form.set("published", published ? "true" : "false");

      if (beforeFile) {
        setStatus("Optimising the before photo…");
        form.set("before", await prepareImageForUpload(beforeFile));
      }
      if (afterFile) {
        setStatus("Optimising the after photo…");
        form.set("after", await prepareImageForUpload(afterFile));
      }

      setStatus("Saving the project…");

      const response = await fetch(
        mode === "create" ? "/api/admin/projects" : `/api/admin/projects/${project?.id}`,
        { method: mode === "create" ? "POST" : "PATCH", body: form },
      );

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? "Could not save the project.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
      setStatus("");
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <section className="rounded-2xl border border-deep-green/10 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-base font-extrabold text-deep-green">Project details</h2>
        <p className="mt-1 text-xs text-slate-500">
          This is what visitors read beside the before and after photos.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="title" className={labelClass}>
              Title
            </label>
            <input
              id="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={120}
              required
              placeholder="Living room reset"
              className={`mt-2 ${inputClass}`}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="tag" className={labelClass}>
                Category
              </label>
              <input
                id="tag"
                value={tag}
                onChange={(event) => setTag(event.target.value)}
                maxLength={40}
                placeholder="Deep clean"
                className={`mt-2 ${inputClass}`}
              />
              <p className="mt-1.5 text-xs text-slate-500">Shown as a badge, e.g. Deep clean.</p>
            </div>
            <div>
              <label htmlFor="location" className={labelClass}>
                Location
              </label>
              <input
                id="location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                maxLength={60}
                placeholder="Lagos"
                className={`mt-2 ${inputClass}`}
              />
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between gap-3">
              <label htmlFor="note" className={labelClass}>
                Short description
              </label>
              <span className="text-[11px] text-slate-400">{note.length}/400</span>
            </div>
            <textarea
              id="note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              maxLength={400}
              rows={3}
              placeholder="Post-renovation clutter cleared, floors cleaned and every surface wiped down."
              className={`mt-2 resize-y ${inputClass}`}
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-deep-green/10 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-base font-extrabold text-deep-green">Before &amp; after photos</h2>
        <p className="mt-1 text-xs text-slate-500">
          Photos are resized and converted automatically. Landscape photos look best.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <PhotoField
            id="before"
            label="Before photo"
            preview={beforePreview}
            onChange={(event) => pickPhoto(event, setBeforeFile, setBeforePreview)}
          />
          <PhotoField
            id="after"
            label="After photo"
            preview={afterPreview}
            onChange={(event) => pickPhoto(event, setAfterFile, setAfterPreview)}
          />
        </div>

        {mode === "edit" ? (
          <p className="mt-3 text-xs text-slate-500">
            Leave a photo unchanged to keep the current one.
          </p>
        ) : null}
      </section>

      <section className="rounded-2xl border border-deep-green/10 bg-white p-5 shadow-sm sm:p-6">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={published}
            onChange={(event) => setPublished(event.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-deep-green/25 accent-leaf-green"
          />
          <span>
            <span className="block text-sm font-bold text-deep-green">Show on the website</span>
            <span className="block text-xs text-slate-500">
              Uncheck to hide this project from visitors while you keep it here.
            </span>
          </span>
        </label>
      </section>

      {error ? (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
        >
          {error}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/admin"
          className="inline-flex items-center justify-center rounded-full border border-deep-green/15 px-5 py-3 text-sm font-bold text-deep-green transition hover:border-deep-green hover:bg-white"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={busy}
          className="btn-primary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {busy ? status || "Saving…" : mode === "create" ? "Add project" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
