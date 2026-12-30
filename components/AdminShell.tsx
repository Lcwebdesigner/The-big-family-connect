"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase, button } from "@/lib/supabase";
const tabs = [["/admin", "Applications"], ["/admin/members", "Members"], ["/admin/pages", "Pages"], ["/admin/news", "News"], ["/admin/events", "Events"]];
export default function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname().replace(/\/$/, ""); const router = useRouter();
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => { supabase.rpc("is_official").then(({ data }) => setOk(data === true)); }, []);
  if (!ok) return (
    <div className="mx-auto min-h-[60vh] max-w-md px-5 py-10">
      <p>{ok === null ? "Checking access…" : "Officials only. Log in with an official account."}</p>
      {ok === false && <Link href="/login" className={button + " mt-4 inline-block"}>Log in</Link>}
    </div>
  );
  return (
    <div className="mx-auto min-h-[70vh] max-w-3xl px-5 py-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-bold uppercase tracking-wide text-forest">Admin dashboard</p>
        <button className="py-2 font-bold underline" onClick={async () => { await supabase.auth.signOut(); router.push("/login"); }}>Log out</button>
      </div>
      <nav aria-label="Admin sections" className="mt-3 flex flex-wrap gap-2 border-b border-forest/15 pb-4">
        {tabs.map(([href, label]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={`rounded-full px-4 py-2 font-bold ${path === href ? "bg-forest text-paper" : "bg-forest/10 text-forest"}`}>{label}</Link>
        ))}
      </nav>
      <div className="mt-6 space-y-6">{children}</div>
    </div>
  );
}
