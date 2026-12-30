// Read saved text while the site is being built, so search engines see it.
import { supabase } from "@/lib/supabase";
import { fetchEvents, fetchPosts } from "@/lib/feed";
import { defaults, type Block } from "@/lib/site";
export const toBlocks = (rows: { slug: string; title: string; body: string }[]) => {
  const out: Record<string, Block> = {};
  for (const r of rows) out[r.slug] = { title: r.title, body: String(r.body).split("\n").filter((t) => t.trim()) };
  return { ...defaults, ...out };
};
export async function savedContent() {
  const { data } = await supabase.from("site_pages").select("slug,title,body");
  return toBlocks(data ?? []);
}
export const savedPosts = async () => (await fetchPosts()) ?? [];
export const savedEvents = async () => (await fetchEvents()) ?? [];
