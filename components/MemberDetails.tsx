"use client";
import { useState } from "react";
export type Member = { user_id: string; full_name: string; member_no: string; phone: string; national_id: string; dob: string; location: string; status: string; fee_verified_at: string | null };
export const columns = "user_id,full_name,member_no,phone,national_id,dob,location,status,fee_verified_at";
const hide = (v: string) => "•••••" + v.slice(-3);
// Numbers stay hidden until asked for, so they do not appear in screenshots or recordings.
export default function MemberDetails({ m }: { m: Member }) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <p className="text-xl font-bold">{m.full_name}</p>
      <p>{m.member_no} · {m.location}</p>
      <p>Phone {show ? m.phone : hide(m.phone)} · ID {show ? m.national_id : hide(m.national_id)}{show && ` · born ${m.dob}`}</p>
      <button type="button" className="text-sm font-bold underline" onClick={() => setShow(!show)}>{show ? "Hide details" : "Show details"}</button>
    </div>
  );
}
