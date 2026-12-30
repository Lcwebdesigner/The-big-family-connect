import { supabase } from "@/lib/supabase";
export const MAX_MB = 50;
export const accept = "image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm";
export const youtubeId = (url: string) => url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/)?.[1] ?? null;
export const isVideoFile = (url: string) => /\.(mp4|webm)$/i.test(url.split("?")[0]);
export async function uploadMedia(file: File): Promise<{ url?: string; error?: string }> {
  if (!accept.split(",").includes(file.type)) return { error: "Use a JPG, PNG, WebP or GIF photo, or an MP4 or WebM video." };
  if (file.size > MAX_MB * 1024 * 1024) return { error: `The file is larger than ${MAX_MB} MB. Put the video on YouTube and paste the link.` };
  const ext = file.type.split("/")[1].replace("jpeg", "jpg");
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type });
  if (error) return { error: "Upload failed: " + error.message };
  return { url: supabase.storage.from("media").getPublicUrl(path).data.publicUrl };
}
export async function removeMedia(url: string | null) {
  const path = url?.split("/storage/v1/object/public/media/")[1];
  if (path) await supabase.storage.from("media").remove([path]);
}
