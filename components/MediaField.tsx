"use client";
import { useState } from "react";
import { field } from "@/lib/supabase";
import { accept, MAX_MB, uploadMedia } from "@/lib/media";
import Media from "@/components/Media";
export default function MediaField({ value, onChange, onBusy }: { value: string; onChange: (url: string) => void; onBusy: (busy: boolean) => void }) {
  const [msg, setMsg] = useState("");
  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target; const file = input.files?.[0];
    if (!file) return;
    setMsg("Uploading…"); onBusy(true);
    const { url, error } = await uploadMedia(file);
    onBusy(false); input.value = "";
    setMsg(error ?? "Uploaded.");
    if (url) onChange(url);
  }
  return (
    <fieldset className="space-y-3 rounded-md border border-forest/20 p-3">
      <legend className="px-1 font-bold">Photo or video (optional)</legend>
      <label className="block">Upload from this device (up to {MAX_MB} MB)<input type="file" accept={accept} onChange={pick} className={field} /></label>
      <label className="block">Or paste a YouTube link<input type="url" value={value} onChange={(e) => onChange(e.target.value)} placeholder="https://youtu.be/…" pattern="https://.*" className={field} /></label>
      <p role="status">{msg}</p>
      {value && (<><Media url={value} title="Preview" /><button type="button" className="font-bold underline" onClick={() => { onChange(""); setMsg(""); }}>Remove photo or video</button></>)}
    </fieldset>
  );
}
