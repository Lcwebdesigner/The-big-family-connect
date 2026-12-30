"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase, field, button } from "@/lib/supabase";
import MediaField from "@/components/MediaField";
import { fetchEvents, fromInput, isUpcoming, toInput, when } from "@/lib/feed";
import { removeMedia } from "@/lib/media";
import type { EventItem } from "@/lib/site";
const empty = { id: 0, title: "", location: "", body: "", date: "", media_url: "" };
export default function AdminEvents() {
  const [events, setEvents] = useState<EventItem[]>([]); const [draft, setDraft] = useState(empty);
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false); const [uploading, setUploading] = useState(false);
  const load = useCallback(async () => { const e = await fetchEvents(); if (e) setEvents(e); else setMsg("Could not load events."); }, []);
  useEffect(() => { load(); }, [load]);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true);
    const row = { title: draft.title.trim(), location: draft.location.trim(), body: draft.body.trim(), starts_at: fromInput(draft.date), media_url: draft.media_url.trim() || null };
    const old = events.find((x) => x.id === draft.id)?.media_url ?? null;
    const { error } = draft.id ? await supabase.from("events").update(row).eq("id", draft.id) : await supabase.from("events").insert(row);
    setMsg(error ? "Not saved: " + error.message : "Saved. It is now on the website.");
    if (!error) { if (old && old !== row.media_url) await removeMedia(old); setDraft(empty); }
    setBusy(false); load();
  }
  async function remove(x: EventItem) {
    if (!window.confirm(`Delete "${x.title}"?`)) return;
    const { error } = await supabase.from("events").delete().eq("id", x.id);
    if (!error) await removeMedia(x.media_url);
    setMsg(error ? "Not deleted: " + error.message : "Deleted."); load();
  }
  return (
    <>
      <h1 className="text-3xl font-extrabold text-forest">Events</h1>
      <form onSubmit={save} className="space-y-4">
        <label className="block">Event name<input required value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} className={field} /></label>
        <label className="block">Date and time (Kenya)<input type="datetime-local" required value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} className={field} /></label>
        <label className="block">Venue<input required value={draft.location} onChange={(e) => setDraft({ ...draft, location: e.target.value })} className={field} /></label>
        <label className="block">Details<textarea rows={5} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} className={field} /></label>
        <MediaField key={draft.id} value={draft.media_url} onChange={(url) => setDraft((d) => ({ ...d, media_url: url }))} onBusy={setUploading} />
        <button disabled={busy || uploading} className={button}>{draft.id ? "Save changes" : "Schedule event"}</button>
        {draft.id !== 0 && <button type="button" className="p-3 underline" onClick={() => setDraft(empty)}>Cancel</button>}
        <p role="status" className="font-bold">{msg}</p>
      </form>
      {events.map((x) => (
        <div key={x.id} className="rounded-lg border border-forest/15 bg-white p-4">
          <p><b>{x.title}</b> ({isUpcoming(x) ? "upcoming" : "past"})<br />{when(x.starts_at)} · {x.location}</p>
          <button className="mr-4 py-2 font-bold underline" onClick={() => { setDraft({ id: x.id, title: x.title, location: x.location, body: x.body, date: toInput(x.starts_at), media_url: x.media_url ?? "" }); window.scrollTo(0, 0); }}>Edit</button>
          <button className="py-2 font-bold underline" onClick={() => remove(x)}>Delete</button>
        </div>
      ))}
    </>
  );
}
