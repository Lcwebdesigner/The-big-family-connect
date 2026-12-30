import { supabase } from "@/lib/supabase";
import type { EventItem, Post } from "@/lib/site";
export async function fetchPosts(): Promise<Post[] | null> {
  const { data, error } = await supabase.from("posts").select("id,kind,title,body,media_url,created_at").order("created_at", { ascending: false });
  return error ? null : (data as Post[]);
}
export async function fetchEvents(): Promise<EventItem[] | null> {
  const { data, error } = await supabase.from("events").select("id,title,location,body,starts_at,media_url").order("starts_at", { ascending: true });
  return error ? null : (data as EventItem[]);
}
// An event stays "upcoming" until three hours after it starts.
export const isUpcoming = (e: EventItem) => new Date(e.starts_at).getTime() > Date.now() - 3 * 3600 * 1000;
export const when = (iso: string) => new Date(iso).toLocaleString("en-KE", { timeZone: "Africa/Nairobi", dateStyle: "full", timeStyle: "short" });
export const day = (iso: string) => new Date(iso).toLocaleDateString("en-KE", { timeZone: "Africa/Nairobi", dateStyle: "medium" });
// The date box works in Kenyan time (UTC+3), whatever the device is set to.
export const toInput = (iso: string) => new Date(new Date(iso).getTime() + 3 * 3600 * 1000).toISOString().slice(0, 16);
export const fromInput = (v: string) => new Date(`${v}:00+03:00`).toISOString();
