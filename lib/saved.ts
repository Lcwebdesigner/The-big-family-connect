// Read saved text while the site is being built, so search engines see it.
import { supabase } from "@/lib/supabase";
import { defaults, type Block, type Post } from "@/lib/site";
export const toBlocks = (rows: { slug: string; title: string; body: string }[]) => {
  const out: Record<string, Block> = {};
  for (const r of rows) out[r.slug] = { title: r.title, body: String(r.body).split("\n").filter((t) => t.trim()) };
  return { ...defaults, ...out };
};
export async function savedContent() {
  const { data } = await supabase.from("site_pages").select("slug,title,body");
  return toBlocks(data ?? []);
}
export async function savedPosts(): Promise<Post[]> {
  const { data } = await supabase.from("posts").select("id,kind,title,body,created_at").order("created_at", { ascending: false });
  return (data ?? []) as Post[];
}
