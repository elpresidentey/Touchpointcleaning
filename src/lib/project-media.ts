import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { ProjectInputError } from "./admin-project-input";
import { PROJECTS_BUCKET } from "./projects";
import { getSupabaseAdmin } from "./supabase-admin";

export const MAX_UPLOAD_BYTES = 12 * 1024 * 1024;

export async function uploadProjectImage(file: File, kind: "before" | "after") {
  const supabase = getSupabaseAdmin();
  if (!supabase) throw new Error("Supabase is not configured yet.");

  if (!file.size) throw new ProjectInputError("The photo file is empty.");
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new ProjectInputError("Each photo must be smaller than 12 MB.");
  }

  const looksLikeImage =
    !file.type || file.type === "application/octet-stream" || file.type.startsWith("image/");
  if (!looksLikeImage) {
    throw new ProjectInputError("Please upload a photo (JPG, PNG, WebP or HEIC).");
  }

  const input = Buffer.from(await file.arrayBuffer());

  let output: Buffer;
  try {
    output = await sharp(input, { animated: false })
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
  } catch {
    throw new ProjectInputError(
      "That photo could not be processed. Try a JPG, PNG or WebP photo, or convert it first.",
    );
  }

  const path = `projects/${kind}-${Date.now()}-${randomUUID().slice(0, 8)}.webp`;

  const { error } = await supabase.storage
    .from(PROJECTS_BUCKET)
    .upload(path, output, {
      contentType: "image/webp",
      cacheControl: "31536000",
      upsert: false,
    });

  if (error) {
    const message = error.message ?? "Unknown storage error";

    if (message.toLowerCase().includes("bucket not found")) {
      throw new ProjectInputError(
        "The photo bucket is not set up yet. Run supabase/schema.sql in Supabase, then try again.",
      );
    }

    throw new Error(`Could not upload the photo: ${message}`);
  }

  const { data } = supabase.storage.from(PROJECTS_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

/** Removes a previously uploaded photo. Public asset paths are left alone. */
export async function deleteProjectImage(url: string) {
  const supabase = getSupabaseAdmin();
  if (!supabase || !url) return;

  const marker = `/storage/v1/object/public/${PROJECTS_BUCKET}/`;
  const index = url.indexOf(marker);
  if (index === -1) return;

  const path = url.slice(index + marker.length).split("?")[0];
  if (!path) return;

  await supabase.storage.from(PROJECTS_BUCKET).remove([path]);
}
