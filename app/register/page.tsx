"use client";
import { useState } from "react";
import { supabase, field, button } from "@/lib/supabase";
const inputs = [["full_name","Full name","text"],["email","Email","email"],["password","Password (8+ characters)","password"],["phone","Phone number","tel"],["national_id","National ID number","text"],["dob","Date of birth","date"],["location","Where you live","text"],["kin_name","Next of kin name","text"],["kin_phone","Next of kin phone","tel"]];
export default function Register() {
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true);
    const { email, password, agree, ...data } = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const { error } = await supabase.auth.signUp({ email, password, options: { data } });
    setMsg(error ? "Registration failed. Check that you are 18 or older and not already registered." : "Registered. After your fee is verified, approval may take up to 30 minutes during approval hours. Open My account to see your membership number.");
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-4 px-5 py-10">
      <h1 className="text-3xl font-extrabold text-forest">Register</h1>
      <p>Test version: use made-up details only.</p>
      {inputs.map(([n, l, t]) => (<label key={n} className="block">{l}<input name={n} type={t} required minLength={n === "password" ? 8 : undefined} className={field} /></label>))}
      <label className="flex gap-3"><input type="checkbox" name="agree" required />I am a Kenyan citizen, accept the constitution and objectives, and consent to the CBO storing these details for membership.</label>
      <button disabled={busy} className={button}>Register</button>
      <p role="status">{msg}</p>
    </form>
  );
}
