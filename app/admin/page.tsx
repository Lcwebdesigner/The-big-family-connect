"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase, field, button } from "@/lib/supabase";
import MemberDetails, { columns, type Member } from "@/components/MemberDetails";
import { fetchEvents, fetchPosts, isUpcoming } from "@/lib/feed";
export default function Applications() {
  const [rows, setRows] = useState<Member[]>([]); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const [stats, setStats] = useState<[string, number | string][]>([]);
  const load = useCallback(async () => {
    const { data, error } = await supabase.from("members").select(columns).order("consented_at");
    if (error) return setMsg("Could not load applications. Refresh to try again.");
    const all = data as unknown as Member[];
    setRows(all.filter((m) => m.status === "pending"));
    const [posts, events] = await Promise.all([fetchPosts(), fetchEvents()]);
    setStats([["Waiting", all.filter((m) => m.status === "pending").length], ["Approved members", all.filter((m) => m.status === "approved").length], ["Upcoming events", events ? events.filter(isUpcoming).length : "–"], ["News and stories", posts ? posts.length : "–"]]);
  }, []);
  useEffect(() => { load(); }, [load]);
  async function run(fn: string, args: object, done: string) {
    setBusy(true);
    const { error } = await supabase.rpc(fn, args); setMsg(error ? error.message : done); setBusy(false); load();
  }
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([label, n]) => (<div key={label} className="rounded-lg border border-forest/15 bg-white p-4"><p className="text-3xl font-extrabold text-forest">{n}</p><p className="text-sm">{label}</p></div>))}
      </div>
      <h1 className="text-3xl font-extrabold text-forest">Pending applications</h1>
      <p role="status" className="font-bold">{msg}</p>
      {stats.length > 0 && rows.length === 0 && <p>No applications are waiting.</p>}
      {rows.map((r) => (
        <div key={r.user_id} className="space-y-3 rounded-lg border border-forest/15 bg-white p-4">
          <MemberDetails m={r} />
          {r.fee_verified_at ? <p className="font-bold text-forest">KSh 100 fee verified.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); run("verify_fee", { target: r.user_id, method: f.get("method"), reference: f.get("ref") }, "Fee verified."); }}>
              <select name="method" aria-label="Payment method" className={field}><option value="cash">Cash</option><option value="bank">Bank deposit</option></select>
              <input name="ref" required placeholder="Receipt or slip number" aria-label="Receipt or slip number" className={field} />
              <button disabled={busy} className={button + " mt-2"}>Verify KSh 100 fee</button>
            </form>)}
          <button disabled={!r.fee_verified_at || busy} className={button} onClick={() => run("decide", { target: r.user_id, approve: true }, `${r.full_name} approved.`)}>Approve</button>{" "}
          <button className="p-3 font-bold underline" onClick={() => { if (window.confirm(`Reject ${r.full_name}? This cannot be undone.`)) run("decide", { target: r.user_id, approve: false }, `${r.full_name} rejected.`); }}>Reject</button>
        </div>))}
    </>
  );
}
