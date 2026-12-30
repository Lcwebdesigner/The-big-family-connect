import { isVideoFile, youtubeId } from "@/lib/media";
export default function Media({ url, title }: { url: string | null; title: string }) {
  if (!url || !url.startsWith("https://")) return null;
  const yt = youtubeId(url);
  if (yt) return <iframe className="mt-3 aspect-video w-full rounded-lg" src={`https://www.youtube-nocookie.com/embed/${yt}`} title={title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />;
  if (isVideoFile(url)) return <video className="mt-3 w-full rounded-lg" src={url} controls preload="metadata" playsInline />;
  return <img className="mt-3 w-full rounded-lg" src={url} alt={title} loading="lazy" />;
}
