import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
export const metadata: Metadata = { title: "Register as a member", description: "Apply to join The Big Family On The Move CBO in Kenya.", alternates: { canonical: `${siteUrl}/register/` } };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
