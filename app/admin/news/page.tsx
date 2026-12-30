"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { supabase, field, button } from "@/lib/supabase";
import type { Post } from "@/lib/site";
const empty = { id: 0, kind: "News", title: "", body: "" };
export default function News() {
  const [ok, setOk] = useState<boolean | null>(null); const [posts, setPosts] = useState<Post[]>([]);
  const [draft, setDraft] = useState(empty); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    const { data, error } = await supabase.from("posts").select("id,kind,title,body,created_at").order("created_at", { ascending: false });
    if (error) setMsg("Could not load posts."); else setPosts(data as Post[]);
  }, []);
  useEffect(() => { supabase.rpc("is_official").then(({ data }) => setOk(data === true)); load(); }, [load]);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true);
    const row = { kind: draft.kind, title: draft.title.trim(), body: draft.body.trim() };
    const { error } = draft.id ? await supabase.from("posts").update(row).eq("id", draft.id) : await supabase.from("posts").insert(row);
    setMsg(error ? "Not saved: " + error.message : "Saved."); if (!error) setDraft(empty);
    setBusy(false); load();
  }
  async function remove(p: Post) {
    if (!window.confirm(`Delete "${p.title}"?`)) return;
    const { error } = await supabase.from("posts").delete().eq("id", p.id);
    setMsg(error ? "Not deleted: " + error.message : "Deleted."); load();
  }
  if (!ok) return <p className="min-h-[60vh] p-8">{ok === null ? "Checking access…" : "Officials only. Log in with an official account."}</p>;
  return (
    <div className="mx-auto min-h-[60vh] max-w-xl space-y-6 px-5 py-10">
      <h1 className="text-3xl font-extrabold text-forest">News and stories</h1>
      <Link href="/admin" className="block underline">Back to applications</Link>
      <form onSubmit={save} className="space-y-4">
        <label className="block">Type<select value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value })} className={field}><option>News</option><option>Story</option></select></label>
        <label className="block">Heading<input required value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} className={field} /></label>
        <label className="block">Text<textarea required rows={8} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} className={field} /></label>
        <p>Share a person&apos;s story or name only with their consent.</p>
        <button disabled={busy} className={button}>{draft.id ? "Save changes" : "Publish"}</button>
        {draft.id !== 0 && <button type="button" className="p-3 underline" onClick={() => setDraft(empty)}>Cancel</button>}
        <p role="status">{msg}</p>
      </form>
      {posts.map((p) => (
        <div key={p.id} className="border-b border-forest/20 pb-4">
          <p><b>{p.title}</b><br />{p.kind}, {p.created_at.slice(0, 10)}</p>
          <button className="mr-4 py-2 font-bold underline" onClick={() => { setDraft(p); window.scrollTo(0, 0); }}>Edit</button>
          <button className="py-2 font-bold underline" onClick={() => remove(p)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
