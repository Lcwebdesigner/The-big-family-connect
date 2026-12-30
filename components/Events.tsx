"use client";
import { useEffect, useState } from "react";
import Media from "@/components/Media";
import { fetchEvents, isUpcoming, when } from "@/lib/feed";
import type { EventItem } from "@/lib/site";
function Card({ e }: { e: EventItem }) {
  return (
    <section className="mt-6 border-l-4 border-orange pl-4">
      <p className="text-sm font-bold text-forest">{when(e.starts_at)}</p>
      <h3 className="text-2xl font-bold">{e.title}</h3>
      <p className="font-semibold">{e.location}</p>
      <Media url={e.media_url} title={e.title} />
      {e.body && <p className="mt-2 whitespace-pre-line">{e.body}</p>}
    </section>
  );
}
export default function Events({ initial }: { initial: EventItem[] }) {
  const [events, setEvents] = useState(initial);
  useEffect(() => { fetchEvents().then((e) => { if (e) setEvents(e); }); }, []);
  const upcoming = events.filter(isUpcoming); const past = events.filter((e) => !isUpcoming(e)).reverse();
  return (
    <>
      <h2 className="mt-10 text-2xl font-extrabold">Upcoming events</h2>
      {upcoming.length ? upcoming.map((e) => <Card key={e.id} e={e} />) : <p className="mt-3">No upcoming events yet.</p>}
      {past.length > 0 && <><h2 className="mt-12 text-2xl font-extrabold">Past events</h2>{past.map((e) => <Card key={e.id} e={e} />)}</>}
    </>
  );
}
