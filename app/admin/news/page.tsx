"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase, field, button } from "@/lib/supabase";
import MediaField from "@/components/MediaField";
import { day, fetchPosts } from "@/lib/feed";
import { removeMedia } from "@/lib/media";
import type { Post } from "@/lib/site";
const empty = { id: 0, kind: "News", title: "", body: "", media_url: "" };
export default function News() {
  const [posts, setPosts] = useState<Post[]>([]); const [draft, setDraft] = useState(empty);
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false); const [uploading, setUploading] = useState(false);
  const load = useCallback(async () => { const p = await fetchPosts(); if (p) setPosts(p); else setMsg("Could not load posts."); }, []);
  useEffect(() => { load(); }, [load]);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true);
    const row = { kind: draft.kind, title: draft.title.trim(), body: draft.body.trim(), media_url: draft.media_url.trim() || null };
    const old = posts.find((p) => p.id === draft.id)?.media_url ?? null;
    const { error } = draft.id ? await supabase.from("posts").update(row).eq("id", draft.id) : await supabase.from("posts").insert(row);
    setMsg(error ? "Not saved: " + error.message : "Saved. It is now on the website.");
    if (!error) { if (old && old !== row.media_url) await removeMedia(old); setDraft(empty); }
    setBusy(false); load();
  }
  async function remove(p: Post) {
    if (!window.confirm(`Delete "${p.title}"?`)) return;
    const { error } = await supabase.from("posts").delete().eq("id", p.id);
    if (!error) await removeMedia(p.media_url);
    setMsg(error ? "Not deleted: " + error.message : "Deleted."); load();
  }
  return (
    <>
      <h1 className="text-3xl font-extrabold text-forest">News and stories</h1>
      <form onSubmit={save} className="space-y-4">
        <label className="block">Type<select value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value })} className={field}><option>News</option><option>Story</option></select></label>
        <label className="block">Heading<input required value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} className={field} /></label>
        <label className="block">Text<textarea required rows={6} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} className={field} /></label>
        <MediaField key={draft.id} value={draft.media_url} onChange={(url) => setDraft((d) => ({ ...d, media_url: url }))} onBusy={setUploading} />
        <p>Share a person&apos;s story, name, photo or video only with their consent.</p>
        <button disabled={busy || uploading} className={button}>{draft.id ? "Save changes" : "Publish"}</button>
        {draft.id !== 0 && <button type="button" className="p-3 underline" onClick={() => setDraft(empty)}>Cancel</button>}
        <p role="status" className="font-bold">{msg}</p>
      </form>
      {posts.map((p) => (
        <div key={p.id} className="rounded-lg border border-forest/15 bg-white p-4">
          <p><b>{p.title}</b><br />{p.kind} · {day(p.created_at)}</p>
          <button className="mr-4 py-2 font-bold underline" onClick={() => { setDraft({ ...p, media_url: p.media_url ?? "" }); window.scrollTo(0, 0); }}>Edit</button>
          <button className="py-2 font-bold underline" onClick={() => remove(p)}>Delete</button>
        </div>
      ))}
    </>
  );
}
