import type { Metadata } from "next";
import HomeView from "@/components/HomeView";
import { savedContent } from "@/lib/saved";
import { name, siteUrl } from "@/lib/site";
export const metadata: Metadata = { alternates: { canonical: `${siteUrl}/` } };
const organisation = { "@context": "https://schema.org", "@type": "NGO", name, url: `${siteUrl}/`, slogan: "Enable, Empower, Educate.", areaServed: "Kenya" };
export default async function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      <HomeView initial={await savedContent()} />
    </>
  );
}
