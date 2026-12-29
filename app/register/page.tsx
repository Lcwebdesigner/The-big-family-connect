"use client";
import { useState } from "react";
import { supabase, field, button } from "@/lib/supabase";
const inputs = [["full_name","Full name","text"],["email","Email","email"],["password","Password (8+ characters)","password"],["phone","Phone number","tel"],["national_id","National ID number","text"],["dob","Date of birth","date"],["location","Where you live","text"],["kin_name","Next of kin name","text"],["kin_phone","Next of kin phone","tel"]];
export default function Register() {
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true);
    const { email, password, agree, ...details } = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const form = e.target as HTMLFormElement;
    const { data, error } = await supabase.auth.signUp({ email, password, options: {
      data: { ...details, consent: agree ? "yes" : "no" },
      emailRedirectTo: `${window.location.origin}/The-big-family-connect/login/`,
    } });
    setMsg(error ? "Registration failed. Check that you are 18 or older and not already registered." : data.session
      ? "Registered. After your fee is verified, approval may take up to 30 minutes during approval hours. Open My account to see your membership number."
      : "Check your email and confirm your address, then log in to see your membership number.");
    if (!error) form.reset();
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-4 px-5 py-10">
      <h1 className="text-3xl font-extrabold text-forest">Register</h1>
      <p>Test version: use made-up details only.</p>
      {inputs.map(([n, l, t]) => (<label key={n} className="block">{l}<input name={n} type={t} required minLength={n === "password" ? 8 : undefined} className={field} /></label>))}
      <label className="flex gap-3"><input type="checkbox" name="agree" required /><span>I am a Kenyan citizen, accept the constitution and objectives, have read the <a href="/The-big-family-connect/privacy/" target="_blank" className="underline">privacy notice</a>, and consent to the CBO storing these details for membership.</span></label>
      <button disabled={busy} className={button}>Register</button>
      <p role="status">{msg}</p>
    </form>
  );
}
