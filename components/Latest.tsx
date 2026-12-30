"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Media from "@/components/Media";
import { day, fetchEvents, fetchPosts, isUpcoming, when } from "@/lib/feed";
import type { EventItem, Post } from "@/lib/site";
export default function Latest() {
  const [posts, setPosts] = useState<Post[]>([]); const [events, setEvents] = useState<EventItem[]>([]);
  useEffect(() => {
    fetchPosts().then((p) => setPosts((p ?? []).slice(0, 3)));
    fetchEvents().then((e) => setEvents((e ?? []).filter(isUpcoming).slice(0, 3)));
  }, []);
  return (
    <>
      {events.length > 0 && (
        <section className="mx-auto max-w-5xl px-5 pb-14">
          <h2 className="text-3xl font-bold text-forest">Upcoming events</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-3">
            {events.map((e) => (<div key={e.id} className="border-l-4 border-orange pl-4"><p className="text-sm font-bold">{when(e.starts_at)}</p><h3 className="text-xl font-bold">{e.title}</h3><p>{e.location}</p></div>))}
          </div>
          <Link href="/events" className="mt-4 inline-block font-bold underline">All events</Link>
        </section>
      )}
      {posts.length > 0 && (
        <section className="mx-auto max-w-5xl px-5 pb-14">
          <h2 className="text-3xl font-bold text-forest">Latest news</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-3">
            {posts.map((p) => (<article key={p.id}><Media url={p.media_url} title={p.title} /><p className="mt-2 text-sm font-bold">{p.kind} · {day(p.created_at)}</p><h3 className="text-xl font-bold">{p.title}</h3><p className="line-clamp-3">{p.body}</p></article>))}
          </div>
          <Link href="/news" className="mt-4 inline-block font-bold underline">All news and stories</Link>
        </section>
      )}
    </>
  );
}
