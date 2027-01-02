"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabase, button, field } from "@/lib/supabase";
const tabs = [["/admin", "Applications"], ["/admin/members", "Members"], ["/admin/pages", "Pages"], ["/admin/news", "News"], ["/admin/events", "Events"]];
export default function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname().replace(/\/$/, ""); 
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => { supabase.rpc("is_official").then(({ data }) => setOk(data === true)); }, []);
  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg("Checking…");
    const f = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
    if (error) return setMsg("Wrong email or password.");
    if ((await supabase.rpc("is_official")).data === true) { setMsg(""); return setOk(true); }
    await supabase.auth.signOut(); setMsg("This account is not an official account.");
  }
  if (!ok) return (
    <div className="mx-auto min-h-[60vh] max-w-md px-5 py-10">
      {ok === null ? <p>Checking access…</p> : (
        <form onSubmit={login} className="space-y-4">
          <h1 className="text-3xl font-extrabold text-forest">Admin login</h1>
          <p>For CBO officials only.</p>
          <label className="block">Email<input name="email" type="email" required className={field} /></label>
          <label className="block">Password<input name="password" type="password" required className={field} /></label>
          <button className={button}>Log in</button>
          <p role="status">{msg}</p>
        </form>
      )}
    </div>
  );
  return (
    <div className="mx-auto min-h-[70vh] max-w-3xl px-5 py-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-bold uppercase tracking-wide text-forest">Admin dashboard</p>
        <button className="py-2 font-bold underline" onClick={async () => { await supabase.auth.signOut(); setOk(false); }}>Log out</button>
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
