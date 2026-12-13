export class ProjectInputError extends Error {}

export type ProjectFields = {
  title: string;
  tag: string;
  location: string;
  note: string;
  published: boolean;
};

function text(value: FormDataEntryValue | null, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export function readProjectFields(form: FormData): ProjectFields {
  const title = text(form.get("title"), 120);
  if (!title) {
    throw new ProjectInputError("A project title is required.");
  }

  return {
    title,
    tag: text(form.get("tag"), 40),
    location: text(form.get("location"), 60),
    note: text(form.get("note"), 400),
    published: form.get("published") === "true",
  };
}

export function readImageFile(form: FormData, key: "before" | "after") {
  const entry = form.get(key);
  if (entry instanceof File && entry.size > 0) return entry;
  return null;
}

export function errorMessage(error: unknown, fallback: string) {
  if (error instanceof ProjectInputError) return error.message;

  const message = error instanceof Error && error.message ? error.message : "";

  if (message && isMissingSchemaError(message)) {
    return "The Supabase database is not set up yet. Run supabase/schema.sql in the Supabase SQL editor, then try again.";
  }

  if (message) return message;
  return fallback;
}

export function isMissingSchemaError(message: string) {
  const normalized = message.toLowerCase();
  return (
    normalized.includes('relation "public.projects" does not exist') ||
    normalized.includes("could not find the table") ||
    normalized.includes("schema cache")
  );
}

export function errorStatus(error: unknown) {
  return error instanceof ProjectInputError ? 400 : 500;
}
