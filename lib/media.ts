import { supabase } from "@/lib/supabase";
export const MAX_MB = 50;
export const accept = "image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm";
export const youtubeId = (url: string) => url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/)?.[1] ?? null;
export const isVideoFile = (url: string) => /\.(mp4|webm)$/i.test(url.split("?")[0]);
// Redrawing a photo drops hidden details such as GPS location.
async function clean(file: File): Promise<Blob> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  const img = await createImageBitmap(file, { imageOrientation: "from-image" });
  const k = Math.min(1, 2000 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return new Promise((done, fail) => c.toBlob((b) => (b ? done(b) : fail(new Error("no image"))), file.type, 0.9));
}
export async function uploadMedia(file: File): Promise<{ url?: string; error?: string }> {
  if (!accept.split(",").includes(file.type)) return { error: "Use a JPG, PNG, WebP or GIF photo, or an MP4 or WebM video." };
  if (file.size > MAX_MB * 1024 * 1024) return { error: `The file is larger than ${MAX_MB} MB. Put the video on YouTube and paste the link.` };
  let body: Blob;
  try { body = await clean(file); } catch { return { error: "Could not prepare this photo. Try another one." }; }
  const ext = body.type.split("/")[1].replace("jpeg", "jpg");
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, body, { contentType: body.type });
  if (error) return { error: "Upload failed: " + error.message };
  return { url: supabase.storage.from("media").getPublicUrl(path).data.publicUrl };
}
export async function removeMedia(url: string | null) {
  const path = url?.split("/storage/v1/object/public/media/")[1];
  if (path) await supabase.storage.from("media").remove([path]);
}
