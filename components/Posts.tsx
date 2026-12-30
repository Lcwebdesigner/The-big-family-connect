"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Post } from "@/lib/site";
export default function Posts({ initial }: { initial: Post[] }) {
  const [posts, setPosts] = useState(initial);
  useEffect(() => {
    supabase.from("posts").select("id,kind,title,body,created_at").order("created_at", { ascending: false })
      .then(({ data }) => { if (data) setPosts(data as Post[]); });
  }, []);
  return (
    <>
      {posts.map((p) => (
        <section key={p.id} className="mt-10 border-t border-forest/15 pt-6">
          <h2 className="text-2xl font-bold">{p.title}</h2>
          <p className="text-sm">{p.kind}, {p.created_at.slice(0, 10)}</p>
          <p className="mt-3 whitespace-pre-line text-lg">{p.body}</p>
        </section>
      ))}
    </>
  );
}
