import { notFound } from "next/navigation";
import { pages } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((slug) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  return { title: pages[(await params).slug]?.title };
}
export default async function Page({ params }: Props) {
  const page = pages[(await params).slug];
  if (!page) notFound();
  return (
    <article className="mx-auto min-h-[60vh] max-w-2xl px-5 py-14">
      <h1 className="text-4xl font-extrabold text-forest">{page.title}</h1>
      {page.body.map((t) => <p key={t} className="mt-5 text-lg">{t}</p>)}
    </article>
  );
}
