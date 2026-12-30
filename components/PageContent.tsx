"use client";
import { useContent } from "@/lib/content";
import type { Block } from "@/lib/site";
export default function PageContent({ slug, initial, children }: { slug: string; initial: Record<string, Block>; children?: React.ReactNode }) {
  const page = useContent(initial)[slug];
  return (
    <article className="mx-auto min-h-[60vh] max-w-2xl px-5 py-14">
      <h1 className="text-4xl font-extrabold text-forest">{page.title}</h1>
      {page.body.map((t, i) => <p key={i} className="mt-5 text-lg">{t}</p>)}
      {children}
    </article>
  );
}
