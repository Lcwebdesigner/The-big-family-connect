"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase, field, button } from "@/lib/supabase";
type Row = { user_id: string; full_name: string; member_no: string; phone: string; fee_verified_at: string | null };
export default function Admin() {
  const [rows, setRows] = useState<Row[]>([]); const [ok, setOk] = useState<boolean | null>(null); const [msg, setMsg] = useState("");
  const load = useCallback(async () => {
    const allowed = (await supabase.rpc("is_official")).data === true; setOk(allowed);
    if (allowed) setRows((await supabase.from("members").select("user_id,full_name,member_no,phone,fee_verified_at").eq("status", "pending").order("member_no")).data ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);
  async function run(fn: string, args: object) {
    const { error } = await supabase.rpc(fn, args); setMsg(error ? error.message : "Saved."); load();
  }
  if (!ok) return <p className="min-h-[60vh] p-8">{ok === null ? "Checking access…" : "Officials only. Log in with an official account."}</p>;
  return (
    <div className="mx-auto min-h-[60vh] max-w-xl space-y-6 px-5 py-10">
      <h1 className="text-3xl font-extrabold text-forest">Pending applications</h1><p role="status">{msg}</p>
      {rows.length === 0 && <p>No applications are waiting.</p>}
      {rows.map((r) => (
        <div key={r.user_id} className="space-y-3 border-b border-forest/20 pb-5">
          <p><b>{r.full_name}</b><br />{r.member_no}, {r.phone}</p>
          {r.fee_verified_at ? <p>KSh 100 fee verified.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); run("verify_fee", { target: r.user_id, method: f.get("method"), reference: f.get("ref") }); }}>
              <select name="method" className={field}><option value="cash">Cash</option><option value="bank">Bank deposit</option></select>
              <input name="ref" required placeholder="Receipt or slip number" className={field} />
              <button className={button + " mt-2"}>Verify KSh 100 fee</button>
            </form>)}
          <button disabled={!r.fee_verified_at} className={button} onClick={() => run("decide", { target: r.user_id, approve: true })}>Approve</button>{" "}
          <button className="p-3 font-bold underline" onClick={() => run("decide", { target: r.user_id, approve: false })}>Reject</button>
        </div>))}
    </div>
  );
}
