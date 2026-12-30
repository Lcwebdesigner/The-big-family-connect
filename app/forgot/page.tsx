"use client";
import { useState } from "react";
import { supabase, field, button } from "@/lib/supabase";
export default function Forgot() {
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email"));
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}${process.env.NEXT_PUBLIC_BASE_PATH}/reset/` });
    setMsg(error ? "Could not send the email. Please try again later." : "If that email is registered, a reset link has been sent.");
  }
  return (
    <form onSubmit={submit} className="mx-auto min-h-[60vh] max-w-md space-y-4 px-5 py-10">
      <h1 className="text-3xl font-extrabold text-forest">Reset password</h1>
      <label className="block">Email<input name="email" type="email" required className={field} /></label>
      <button className={button}>Send reset link</button><p role="status">{msg}</p>
    </form>
  );
}
