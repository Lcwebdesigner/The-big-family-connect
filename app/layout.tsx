import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Header from "@/components/Header";
import { name } from "@/lib/site";
import "./globals.css";
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const description = "Community development, youth and women's empowerment, education support and community health in Kenya.";
export const metadata: Metadata = {
  title: { default: name, template: `%s | ${name}` }, description,
  openGraph: { title: name, description, type: "website", locale: "en_KE" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="bg-paper font-sans text-ink antialiased">
        <Header />
        <main>{children}</main>
        <footer className="bg-forest px-5 py-10 text-paper">
          <div className="mx-auto max-w-5xl"><p className="font-bold">{name}</p><p className="mt-1">Enable, Empower, Educate.</p><a href={`${process.env.NEXT_PUBLIC_BASE_PATH}/admin/`} className="mt-4 inline-block py-2 text-sm underline">Admin login</a></div>
        </footer>
      </body>
    </html>
  );
}
