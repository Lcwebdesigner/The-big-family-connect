"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase, button } from "@/lib/supabase";
type Member = { full_name: string; member_no: string; status: string };
export default function Dashboard() {
  const router = useRouter(); const [m, setM] = useState<Member | null>(null); const [admin, setAdmin] = useState(false);
  useEffect(() => { (async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return router.replace("/login");
    const { data } = await supabase.from("members").select("full_name,member_no,status").eq("user_id", user.id).single();
    setM(data);
    setAdmin((await supabase.rpc("is_official")).data === true);
  })(); }, [router]);
  if (!m) return <p className="min-h-[60vh] p-8">Loading your account…</p>;
  return (
    <div className="mx-auto min-h-[60vh] max-w-md space-y-4 px-5 py-10">
      <h1 className="text-3xl font-extrabold text-forest">Welcome, {m.full_name}</h1>
      <p>Membership number: <b>{m.member_no}</b></p><p>Status: <b>{m.status}</b></p>
      <div className="border-l-4 border-orange pl-4"><h2 className="font-bold">Savings deposits</h2>
        <p>{m.status === "approved" ? "Not open yet. The CBO must first approve its savings rules." : "Locked until your registration is approved."}</p></div>
      {admin && <Link href="/admin" className="block font-bold underline">Open admin page</Link>}
      <button className={button} onClick={async () => { await supabase.auth.signOut(); router.push("/login"); }}>Log out</button>
    </div>
  );
}
