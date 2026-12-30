"use client";
import { useEffect, useState } from "react";
import Media from "@/components/Media";
import { day, fetchPosts } from "@/lib/feed";
import type { Post } from "@/lib/site";
export default function Posts({ initial }: { initial: Post[] }) {
  const [posts, setPosts] = useState(initial);
  useEffect(() => { fetchPosts().then((p) => { if (p) setPosts(p); }); }, []);
  if (!posts.length) return <p className="mt-8">No news has been published yet.</p>;
  return (
    <>
      {posts.map((p) => (
        <section key={p.id} className="mt-10 border-t border-forest/15 pt-6">
          <p className="text-sm font-bold text-forest">{p.kind} · {day(p.created_at)}</p>
          <h2 className="text-2xl font-bold">{p.title}</h2>
          <Media url={p.media_url} title={p.title} />
          <p className="mt-3 whitespace-pre-line text-lg">{p.body}</p>
        </section>
      ))}
    </>
  );
}
