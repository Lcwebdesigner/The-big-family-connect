"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase, field, button } from "@/lib/supabase";
import { defaults } from "@/lib/site";
export default function EditPages() {
  const [ok, setOk] = useState<boolean | null>(null); const [slug, setSlug] = useState("home");
  const [title, setTitle] = useState(""); const [body, setBody] = useState("");
  const [msg, setMsg] = useState(""); const [ready, setReady] = useState(false); const [busy, setBusy] = useState(false);
  useEffect(() => { supabase.rpc("is_official").then(({ data }) => setOk(data === true)); }, []);
  useEffect(() => {
    let current = true; setReady(false); setMsg("");
    supabase.from("site_pages").select("title,body").eq("slug", slug).maybeSingle().then(({ data, error }) => {
      if (!current) return;
      if (error) return setMsg("Could not load this page. Refresh to try again.");
      setTitle(data?.title ?? defaults[slug].title); setBody(data?.body ?? defaults[slug].body.join("\n\n")); setReady(true);
    });
    return () => { current = false; };
  }, [slug]);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true);
    const { error } = await supabase.from("site_pages").upsert({ slug, title: title.trim(), body: body.trim() });
    setMsg(error ? "Not saved: " + error.message : "Saved. The website now shows this text."); setBusy(false);
  }
  if (!ok) return <p className="min-h-[60vh] p-8">{ok === null ? "Checking access…" : "Officials only. Log in with an official account."}</p>;
  return (
    <form onSubmit={save} className="mx-auto min-h-[60vh] max-w-xl space-y-4 px-5 py-10">
      <h1 className="text-3xl font-extrabold text-forest">Edit website pages</h1>
      <Link href="/admin" className="block underline">Back to applications</Link>
      <label className="block">Page or section
        <select value={slug} onChange={(e) => setSlug(e.target.value)} className={field}>
          {Object.entries(defaults).map(([s, d]) => <option key={s} value={s}>{s.startsWith("home") ? "Home: " : ""}{d.title}</option>)}
        </select></label>
      <label className="block">Heading<input value={title} onChange={(e) => setTitle(e.target.value)} required disabled={!ready} className={field} /></label>
      <label className="block">Text (leave a blank line between paragraphs)<textarea value={body} onChange={(e) => setBody(e.target.value)} required disabled={!ready} rows={12} className={field} /></label>
      <button disabled={!ready || busy} className={button}>Save</button>
      <p role="status">{msg}</p>
    </form>
  );
}
