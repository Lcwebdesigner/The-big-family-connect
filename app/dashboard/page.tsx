"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase, button } from "@/lib/supabase";
import { useContent } from "@/lib/content";
type Member = { full_name: string; member_no: string; status: string; fee_verified_at: string | null };
export default function Dashboard() {
  const router = useRouter(); const [m, setM] = useState<Member | null>(null); const [admin, setAdmin] = useState(false);
  const pay = useContent()["pay-fee"];
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => { (async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return router.replace("/login");
    const { data, error } = await supabase.from("members").select("full_name,member_no,status,fee_verified_at").eq("user_id", user.id).maybeSingle();
    setM(data);
    setAdmin((await supabase.rpc("is_official")).data === true);
    setState(error ? "error" : "ready");
  })(); }, [router]);
  if (state !== "ready") return <p className="min-h-[60vh] p-8">{state === "loading" ? "Loading your account…" : "Could not load your account. Refresh the page to try again."}</p>;
  return (
    <div className="mx-auto min-h-[60vh] max-w-md space-y-4 px-5 py-10">
      {m ? (<>
      <h1 className="text-3xl font-extrabold text-forest">Welcome, {m.full_name}</h1>
      <p>Membership number: <b>{m.member_no}</b></p><p>Status: <b>{m.status}</b></p>
      {m.status === "pending" && (m.fee_verified_at
        ? <p>Your fee is verified. Your application is waiting for approval.</p>
        : <div className="rounded-lg border border-forest/20 p-4"><h2 className="font-bold">{pay.title}</h2>{pay.body.map((t, i) => <p key={i} className="mt-2">{t}</p>)}</div>)}
      <div className="border-l-4 border-orange pl-4"><h2 className="font-bold">Savings deposits</h2>
        <p>{m.status === "approved" ? "Not open yet. The CBO must first approve its savings rules." : "Locked until your registration is approved."}</p></div>
      </>) : <p>This account has no membership record.</p>}
      {admin && <Link href="/admin" className="block font-bold underline">Open admin page</Link>}
      <button className={button} onClick={async () => { await supabase.auth.signOut(); router.push("/login"); }}>Log out</button>
    </div>
  );
}
