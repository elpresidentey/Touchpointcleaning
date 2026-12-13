import { guardAdminApi } from "@/lib/admin-auth";
import { errorMessage, errorStatus, readImageFile, readProjectFields } from "@/lib/admin-project-input";
import { deleteProjectImage, uploadProjectImage } from "@/lib/project-media";
import { getProjectById, PROJECTS_TABLE } from "@/lib/projects";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const denied = await guardAdminApi();
  if (denied) return denied;

  if (!isSupabaseConfigured()) {
    return Response.json({ error: "Supabase is not configured yet." }, { status: 503 });
  }

  try {
    const { id } = await params;
    const project = await getProjectById(id);
    if (!project) return Response.json({ error: "Project not found." }, { status: 404 });
    return Response.json({ project });
  } catch (error) {
    return Response.json({ error: errorMessage(error, "Could not load the project.") }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: Context) {
  const denied = await guardAdminApi();
  if (denied) return denied;

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return Response.json({ error: "Supabase is not configured yet." }, { status: 503 });
  }

  const { id } = await params;

  let existing;
  try {
    existing = await getProjectById(id);
  } catch (error) {
    return Response.json({ error: errorMessage(error, "Could not load the project.") }, { status: 500 });
  }
  if (!existing) return Response.json({ error: "Project not found." }, { status: 404 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const beforeFile = readImageFile(form, "before");
  const afterFile = readImageFile(form, "after");

  const uploaded: string[] = [];
  let beforeUrl = existing.before;
  let afterUrl = existing.after;

  try {
    const fields = readProjectFields(form);

    if (beforeFile) {
      beforeUrl = await uploadProjectImage(beforeFile, "before");
      uploaded.push(beforeUrl);
    }
    if (afterFile) {
      afterUrl = await uploadProjectImage(afterFile, "after");
      uploaded.push(afterUrl);
    }

    const { error } = await supabase
      .from(PROJECTS_TABLE)
      .update({
        title: fields.title,
        tag: fields.tag,
        location: fields.location,
        note: fields.note,
        before_url: beforeUrl,
        after_url: afterUrl,
        published: fields.published,
      })
      .eq("id", id);

    if (error) throw new Error(error.message);

    const replaced = [existing.before, existing.after].filter(
      (url) => url && url !== beforeUrl && url !== afterUrl,
    );
    await Promise.allSettled(replaced.map((url) => deleteProjectImage(url)));

    return Response.json({ ok: true });
  } catch (error) {
    await Promise.allSettled(uploaded.map((url) => deleteProjectImage(url)));
    return Response.json({ error: errorMessage(error, "Could not save the project.") }, { status: errorStatus(error) });
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const denied = await guardAdminApi();
  if (denied) return denied;

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return Response.json({ error: "Supabase is not configured yet." }, { status: 503 });
  }

  const { id } = await params;

  try {
    const existing = await getProjectById(id);
    if (!existing) return Response.json({ error: "Project not found." }, { status: 404 });

    const { error } = await supabase.from(PROJECTS_TABLE).delete().eq("id", id);
    if (error) throw new Error(error.message);

    await Promise.allSettled([
      deleteProjectImage(existing.before),
      deleteProjectImage(existing.after),
    ]);

    return Response.json({ ok: true });
  } catch (error) {
    return Response.json({ error: errorMessage(error, "Could not delete the project.") }, { status: 500 });
  }
}
