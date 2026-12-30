"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { supabase, field, button } from "@/lib/supabase";
type Row = { user_id: string; full_name: string; member_no: string; phone: string; national_id: string; dob: string; fee_verified_at: string | null };
export default function Admin() {
  const [rows, setRows] = useState<Row[]>([]); const [ok, setOk] = useState<boolean | null>(null); const [msg, setMsg] = useState(""); const [loaded, setLoaded] = useState(false);
  const load = useCallback(async () => {
    const allowed = (await supabase.rpc("is_official")).data === true; setOk(allowed);
    if (!allowed) return;
    const { data, error } = await supabase.from("members").select("user_id,full_name,member_no,phone,national_id,dob,fee_verified_at").eq("status", "pending").order("consented_at");
    if (error) setMsg("Could not load applications. Refresh to try again."); else setRows(data);
    setLoaded(!error);
  }, []);
  useEffect(() => { load(); }, [load]);
  async function run(fn: string, args: object) {
    const { error } = await supabase.rpc(fn, args); setMsg(error ? error.message : "Saved."); load();
  }
  if (!ok) return <p className="min-h-[60vh] p-8">{ok === null ? "Checking access…" : "Officials only. Log in with an official account."}</p>;
  return (
    <div className="mx-auto min-h-[60vh] max-w-xl space-y-6 px-5 py-10">
      <h1 className="text-3xl font-extrabold text-forest">Pending applications</h1>
      <Link href="/admin/pages" className={button + " inline-block"}>Edit website pages</Link>{" "}
      <Link href="/admin/news" className={button + " inline-block"}>News and stories</Link><p role="status">{msg}</p>
      {loaded && rows.length === 0 && <p>No applications are waiting.</p>}
      {rows.map((r) => (
        <div key={r.user_id} className="space-y-3 border-b border-forest/20 pb-5">
          <p><b>{r.full_name}</b><br />{r.member_no}, {r.phone}<br />ID {r.national_id}, born {r.dob}</p>
          {r.fee_verified_at ? <p>KSh 100 fee verified.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); run("verify_fee", { target: r.user_id, method: f.get("method"), reference: f.get("ref") }); }}>
              <select name="method" className={field}><option value="cash">Cash</option><option value="bank">Bank deposit</option></select>
              <input name="ref" required placeholder="Receipt or slip number" className={field} />
              <button className={button + " mt-2"}>Verify KSh 100 fee</button>
            </form>)}
          <button disabled={!r.fee_verified_at} className={button} onClick={() => run("decide", { target: r.user_id, approve: true })}>Approve</button>{" "}
          <button className="p-3 font-bold underline" onClick={() => { if (window.confirm(`Reject ${r.full_name}? This cannot be undone.`)) run("decide", { target: r.user_id, approve: false }); }}>Reject</button>
        </div>))}
    </div>
  );
}
