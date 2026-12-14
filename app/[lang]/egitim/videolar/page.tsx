import { notFound } from "next/navigation";
import VideoGrid from "@/components/VideoGrid";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale } from "@/lib/i18n";

export default async function VideolarPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <VideoGrid lang={lang} text={getDictionary(lang).videosPage} />;
}
