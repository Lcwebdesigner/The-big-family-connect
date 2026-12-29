"use client";
import { useState } from "react";
import { supabase, field, button } from "@/lib/supabase";
export default function Reset() {
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password"));
    const { error } = await supabase.auth.updateUser({ password });
    setMsg(error ? "Could not change the password. Open the newest reset link from your email and try again." : "Password changed. Open My account from the menu.");
  }
  return (
    <form onSubmit={submit} className="mx-auto min-h-[60vh] max-w-md space-y-4 px-5 py-10">
      <h1 className="text-3xl font-extrabold text-forest">New password</h1>
      <label className="block">New password (8+ characters)<input name="password" type="password" required minLength={8} className={field} /></label>
      <button className={button}>Save password</button><p role="status">{msg}</p>
    </form>
  );
}
