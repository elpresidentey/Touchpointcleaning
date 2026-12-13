import type { Project } from "./project-types";
import { getSupabaseAdmin } from "./supabase-admin";

export const PROJECTS_TABLE = "projects";
export const PROJECTS_BUCKET = "project-media";

type ProjectRow = {
  id: string;
  title: string;
  tag: string | null;
  location: string | null;
  note: string | null;
  before_url: string;
  after_url: string;
  published: boolean;
  sort_order: number | null;
};

export function isProjectsConfigured() {
  return getSupabaseAdmin() !== null;
}

function toProject(row: ProjectRow): Project {
  return {
    id: row.id,
    title: row.title,
    tag: row.tag ?? "",
    location: row.location ?? "",
    note: row.note ?? "",
    before: row.before_url,
    after: row.after_url,
    thumb: row.after_url,
    published: row.published,
    sortOrder: row.sort_order ?? 0,
  };
}

export async function listPublishedProjects(): Promise<Project[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from(PROJECTS_TABLE)
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);

  return ((data ?? []) as ProjectRow[]).map(toProject);
}

export async function listAllProjects(): Promise<Project[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from(PROJECTS_TABLE)
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);

  return ((data ?? []) as ProjectRow[]).map(toProject);
}

export async function getProjectById(id: string): Promise<Project | null> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from(PROJECTS_TABLE)
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);

  return data ? toProject(data as ProjectRow) : null;
}
