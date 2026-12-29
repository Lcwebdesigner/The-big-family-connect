import Link from "next/link";
import { Menu } from "lucide-react";
import { pages } from "@/lib/site";
export default function Header() {
  return (
    <header className="border-b border-forest/15">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="font-extrabold text-forest">Big Family On The Move</Link>
        <details className="relative">
          <summary className="flex cursor-pointer list-none items-center gap-2 p-2 font-semibold"><Menu size={20} aria-hidden />Menu</summary>
          <nav className="absolute right-0 z-10 w-56 rounded-lg border border-forest/15 bg-paper p-2 shadow-lg">
            {[["register","Register"],["login","Log in"],["dashboard","My account"]].map(([s, t]) => (<a key={s} href={`/The-big-family-connect/${s}/`} className="block rounded px-3 py-2 font-bold hover:bg-forest/10">{t}</a>))}
            {Object.entries(pages).map(([slug, p]) => (
              <a key={slug} href={`/The-big-family-connect/${slug}/`} className="block rounded px-3 py-2 hover:bg-forest/10">{p.title}</a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
