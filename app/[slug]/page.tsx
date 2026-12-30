import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageContent from "@/components/PageContent";
import Posts from "@/components/Posts";
import Events from "@/components/Events";
import { savedContent, savedEvents, savedPosts } from "@/lib/saved";
import { name, pages, siteUrl } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((slug) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = (await savedContent())[slug];
  if (!page) return {};
  const description = page.body.join(" ").slice(0, 155);
  const url = `${siteUrl}/${slug}/`;
  return { title: page.title, description, alternates: { canonical: url }, openGraph: { title: `${page.title} | ${name}`, description, url, type: "website", locale: "en_KE" } };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!pages[slug]) notFound();
  return (
    <PageContent slug={slug} initial={await savedContent()}>
      {slug === "news" && <Posts initial={await savedPosts()} />}
      {slug === "events" && <Events initial={await savedEvents()} />}
    </PageContent>
  );
}
