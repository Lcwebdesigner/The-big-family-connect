"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase, field, button } from "@/lib/supabase";
export default function Login() {
  const router = useRouter(); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
    if (error) setMsg("Wrong email or password."); else router.push("/dashboard");
  }
  return (
    <form onSubmit={submit} className="mx-auto min-h-[60vh] max-w-md space-y-4 px-5 py-10">
      <h1 className="text-3xl font-extrabold text-forest">Log in</h1>
      <label className="block">Email<input name="email" type="email" required className={field} /></label>
      <label className="block">Password<input name="password" type="password" required className={field} /></label>
      <button className={button}>Log in</button>
      <a href={`${process.env.NEXT_PUBLIC_BASE_PATH}/forgot/`} className="block underline">Forgot your password?</a><p role="status">{msg}</p>
    </form>
  );
}
