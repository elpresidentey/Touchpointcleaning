import { connection } from "next/server";
import { listPublishedProjects } from "@/lib/projects";
import { isSupabaseConfigured } from "@/lib/supabase-admin";

export async function GET() {
  await connection();

  if (!isSupabaseConfigured()) {
    return Response.json(
      { configured: false, projects: [] },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const projects = await listPublishedProjects();
    return Response.json(
      { configured: true, projects },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Could not load projects." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
