import { guardAdminApi } from "@/lib/admin-auth";
import { errorMessage } from "@/lib/admin-project-input";
import { PROJECTS_TABLE } from "@/lib/projects";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST(request: Request) {
  const denied = await guardAdminApi();
  if (denied) return denied;

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return Response.json({ error: "Supabase is not configured yet." }, { status: 503 });
  }

  let ids: string[] = [];
  try {
    const body = (await request.json()) as { ids?: unknown };
    if (Array.isArray(body.ids)) {
      ids = body.ids.filter((id): id is string => typeof id === "string").slice(0, 200);
    }
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!ids.length) {
    return Response.json({ error: "No projects were provided." }, { status: 400 });
  }

  try {
    const updates = ids.map((id, index) =>
      supabase.from(PROJECTS_TABLE).update({ sort_order: index + 1 }).eq("id", id),
    );
    const results = await Promise.all(updates);
    const failed = results.find((result) => result.error);
    if (failed?.error) throw new Error(failed.error.message);
    return Response.json({ ok: true });
  } catch (error) {
    return Response.json({ error: errorMessage(error, "Could not reorder projects.") }, { status: 500 });
  }
}
