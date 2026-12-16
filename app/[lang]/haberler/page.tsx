import Image from "next/image";
import { notFound } from "next/navigation";
import { events, localizeEvent, translateAffil, WebinarEvent } from "@/lib/events";
import { getDictionary, type Dictionary } from "@/lib/dictionaries";
import { formatLongDate, hasLocale, localizeName, type Locale } from "@/lib/i18n";

function EventCard({ e, lang, t }: { e: WebinarEvent; lang: Locale; t: Dictionary }) {
  const n = t.news;
  return (
    <article
      key={e.slug}
      className="grid sm:grid-cols-[260px_1fr] gap-5 sm:gap-6 border border-slate-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
    >
      <a
        href={e.poster}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-slate-50 self-start w-full"
      >
        <Image
          src={e.poster}
          alt={`${e.topic} ${n.posterAlt}`}
          width={640}
          height={800}
          unoptimized
          className="w-full h-auto"
        />
      </a>
      <div className="p-5 sm:py-6 sm:pr-6 sm:pl-0">
        <div className="flex items-center gap-2 mb-3">
          {e.kind === "kongre" ? (
<span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">{n.congress}</span>
) : e.kind === "duyuru" ? (
<span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">{n.announcement}</span>
) : (
<span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">{n.webinar}</span>
)}
          <span className="text-xs text-slate-400">{formatLongDate(e.iso, lang, e.date)}{e.time && ` · ${e.time}`}</span>
        </div>
        <h2 className="text-lg font-bold text-slate-800 leading-snug">{e.topic}</h2>
        <p className="text-sm text-slate-500 mt-1 leading-relaxed">{e.series}</p>

        {e.body && (
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">{e.body}</p>
        )}

        {e.pdf && (
          <a
            href={e.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors"
          >
            {n.downloadPdf}
            <span aria-hidden>↓</span>
          </a>
        )}

        <div className="mt-4 space-y-3 text-sm">
          {e.moderators.length > 0 && (
            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-rose-500">{n.moderator}</span>
              {e.moderators.map((p) => (
                <div key={p.name} className="mt-0.5">
                  <span className="font-medium text-slate-700">{localizeName(p.name, lang)}</span>
                  {p.affil && <span className="block text-xs text-slate-400">{translateAffil(p.affil, lang)}</span>}
                </div>
              ))}
            </div>
          )}
          {e.speakers.length > 0 && (
            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                {e.speakers.length > 1 ? n.speakers : n.speaker}
              </span>
              {e.speakers.map((p) => (
                <div key={p.name} className="mt-0.5">
                  <span className="font-medium text-slate-700">{localizeName(p.name, lang)}</span>
                  {p.affil && <span className="block text-xs text-slate-400">{translateAffil(p.affil, lang)}</span>}
                </div>
              ))}
            </div>
          )}
        </div>
        {e.register && (
          <a
            href={e.register}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors"
          >
            {n.register} <span aria-hidden>→</span>
          </a>
        )}
      </div>

      {e.gallery && e.gallery.length > 0 && (
        <div className="sm:col-span-2 px-5 pb-6 sm:px-6">
          <h3 className="text-sm font-semibold text-slate-600 mb-3">
            {n.gallery} <span className="text-slate-400 font-normal">({e.gallery.length})</span>
          </h3>
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-3">
            {e.gallery.map((p, i) => (
              <a
                key={p.src}
                href={p.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block mb-3 break-inside-avoid overflow-hidden rounded-lg bg-slate-100"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.thumb}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  alt={`${e.topic} ${i + 1}`}
                  className="w-full h-auto hover:scale-105 transition-transform duration-300"
                />
              </a>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

export default async function HaberlerPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const today = new Date().toISOString().slice(0, 10);
  const localized = events.map((e) => localizeEvent(e, lang));
  const upcoming = localized.filter((e) => e.iso >= today);
  const past = localized.filter((e) => e.iso < today);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2 text-slate-800">{t.news.title}</h1>
      <div className="w-10 h-0.5 bg-rose-500 rounded mb-10" />

      {upcoming.length > 0 && (
        <section className="mb-14">
          <h2 className="text-lg font-semibold text-slate-700 mb-6">{t.news.upcoming}</h2>
          <div className="space-y-8">
            {upcoming.map((e) => <EventCard key={e.slug} e={e} lang={lang} t={t} />)}
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold text-slate-500 mb-6 flex items-center gap-3">
            {t.news.past}
            <span className="flex-1 h-px bg-slate-200" />
          </h2>
          <div className="space-y-8 opacity-80">
            {past.map((e) => <EventCard key={e.slug} e={e} lang={lang} t={t} />)}
          </div>
        </section>
      )}

      {upcoming.length === 0 && past.length === 0 && (
        <p className="text-slate-500">{t.news.none}</p>
      )}

    </div>
  );
}
