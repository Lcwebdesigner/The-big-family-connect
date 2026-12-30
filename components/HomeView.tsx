"use client";
import Link from "next/link";
import { useContent, useOfficial } from "@/lib/content";
import Latest from "@/components/Latest";
import type { Block } from "@/lib/site";
const text = (body: string[]) => body.map((t, i) => <span key={i} className="block">{t}</span>);
export default function HomeView({ initial }: { initial: Record<string, Block> }) {
  const c = useContent(initial); const official = useOfficial();
  return (
    <>
      <section className="bg-forest px-5 py-16 text-paper">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-5xl font-extrabold leading-tight sm:text-7xl">{c.home.title.split(". ").map((t, i, all) => <span key={i} className="block">{t}{i < all.length - 1 ? "." : ""}</span>)}</h1>
          <p className="mt-6 max-w-xl text-lg">{text(c.home.body)}</p>
          <Link href="/membership" className="mt-8 inline-block rounded-md bg-orange px-6 py-3 font-bold text-ink">See membership requirements</Link>
          {official && <Link href="/admin" className="ml-0 mt-4 inline-block rounded-md border-2 border-orange px-6 py-3 font-bold sm:ml-4">Admin dashboard</Link>}
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="text-3xl font-bold text-forest">{c["home-note"].title}</h2>
        {["home-enable", "home-empower", "home-educate"].map((k) => (
          <div key={k} className="grid gap-2 border-b border-forest/15 py-6 sm:grid-cols-3">
            <h3 className="text-2xl font-extrabold">{c[k].title}</h3><p className="sm:col-span-2">{text(c[k].body)}</p>
          </div>
        ))}
        <p className="mt-6">{text(c["home-note"].body)}</p>
      </section>
      <Latest />
      <section className="mx-auto grid max-w-5xl gap-8 px-5 pb-16 sm:grid-cols-2">
        {["home-projects", "home-impact", "home-stories", "home-partners"].map((k) => (
          <div key={k} className="border-l-4 border-orange pl-4"><h2 className="text-xl font-bold">{c[k].title}</h2><p>{text(c[k].body)}</p></div>
        ))}
      </section>
    </>
  );
}
