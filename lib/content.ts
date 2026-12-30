"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { defaults, type Block } from "@/lib/site";
import { toBlocks } from "@/lib/saved";

// Text saved by officials replaces the built-in text.
export function useContent(initial: Record<string, Block> = defaults) {
  const [content, setContent] = useState(initial);
  useEffect(() => {
    supabase.from("site_pages").select("slug,title,body").then(({ data }) => { if (data) setContent(toBlocks(data)); });
  }, []);
  return content;
}

// Only controls which buttons are shown. The database enforces who may change anything.
export function useOfficial() {
  const [official, setOfficial] = useState(false);
  useEffect(() => {
    const check = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setOfficial(!!session && (await supabase.rpc("is_official")).data === true);
    };
    check();
    const { data } = supabase.auth.onAuthStateChange(() => { setTimeout(check, 0); });
    return () => data.subscription.unsubscribe();
  }, []);
  return official;
}
