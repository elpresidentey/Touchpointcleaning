import { checkAdminPassword, isAdminConfigured, startAdminSession } from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return Response.json(
      {
        error:
          "The admin area is not configured yet. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET.",
      },
      { status: 503 },
    );
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!checkAdminPassword(password)) {
    return Response.json({ error: "Incorrect password." }, { status: 401 });
  }

  await startAdminSession();
  return Response.json({ ok: true });
}
