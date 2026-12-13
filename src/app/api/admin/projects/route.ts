import { guardAdminApi } from "@/lib/admin-auth";
import { errorMessage, errorStatus, readImageFile, readProjectFields } from "@/lib/admin-project-input";
import { deleteProjectImage, uploadProjectImage } from "@/lib/project-media";
import { listAllProjects, PROJECTS_TABLE } from "@/lib/projects";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

export async function GET() {
  const denied = await guardAdminApi();
  if (denied) return denied;

  if (!isSupabaseConfigured()) {
    return Response.json({ error: "Supabase is not configured yet." }, { status: 503 });
  }

  try {
    return Response.json({ projects: await listAllProjects() });
  } catch (error) {
    return Response.json({ error: errorMessage(error, "Could not load projects.") }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const denied = await guardAdminApi();
  if (denied) return denied;

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return Response.json({ error: "Supabase is not configured yet." }, { status: 503 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const before = readImageFile(form, "before");
  const after = readImageFile(form, "after");

  if (!before || !after) {
    return Response.json(
      { error: "Both a before photo and an after photo are required." },
      { status: 400 },
    );
  }

  let beforeUrl = "";
  let afterUrl = "";
  let saved = false;

  try {
    const fields = readProjectFields(form);

    beforeUrl = await uploadProjectImage(before, "before");
    afterUrl = await uploadProjectImage(after, "after");

    const { data: last } = await supabase
      .from(PROJECTS_TABLE)
      .select("sort_order")
      .order("sort_order", { ascending: false })
      .limit(1)
      .maybeSingle();

    const sortOrder = ((last as { sort_order: number | null } | null)?.sort_order ?? 0) + 1;

    const { data, error } = await supabase
      .from(PROJECTS_TABLE)
      .insert({
        title: fields.title,
        tag: fields.tag,
        location: fields.location,
        note: fields.note,
        before_url: beforeUrl,
        after_url: afterUrl,
        published: fields.published,
        sort_order: sortOrder,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);

    saved = true;
    return Response.json({ project: data });
  } catch (error) {
    if (!saved) {
      await Promise.allSettled([
        beforeUrl ? deleteProjectImage(beforeUrl) : Promise.resolve(),
        afterUrl ? deleteProjectImage(afterUrl) : Promise.resolve(),
      ]);
    }

    return Response.json({ error: errorMessage(error, "Could not save the project.") }, { status: errorStatus(error) });
  }
}
