"use client";
import { useEffect, useState } from "react";
import { supabase, field } from "@/lib/supabase";
import MemberDetails, { columns, type Member } from "@/components/MemberDetails";
export default function Members() {
  const [rows, setRows] = useState<Member[] | null>(null); const [q, setQ] = useState(""); const [status, setStatus] = useState("approved"); const [msg, setMsg] = useState("");
  useEffect(() => {
    supabase.from("members").select(columns).order("member_no").then(({ data, error }) => { if (error) setMsg("Could not load members."); else setRows(data as unknown as Member[]); });
  }, []);
  const shown = (rows ?? []).filter((m) => (status === "all" || m.status === status) && `${m.full_name} ${m.member_no}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <h1 className="text-3xl font-extrabold text-forest">Members</h1>
      <label className="block">Search by name or number<input value={q} onChange={(e) => setQ(e.target.value)} className={field} /></label>
      <label className="block">Status<select value={status} onChange={(e) => setStatus(e.target.value)} className={field}><option value="approved">Approved</option><option value="pending">Pending</option><option value="rejected">Rejected</option><option value="all">All</option></select></label>
      <p role="status">{msg || (rows ? `${shown.length} shown` : "Loading…")}</p>
      {shown.map((m) => (<div key={m.user_id} className="rounded-lg border border-forest/15 bg-white p-4"><MemberDetails m={m} /><p className="mt-1 font-bold capitalize">{m.status}</p></div>))}
    </>
  );
}
