import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, localizeName } from "@/lib/i18n";

export default async function HakkimizdaPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const a = t.about;
  const n = (name: string) => localizeName(name, lang);

  const board = [
    { name: "Prof. Dr. Suat FİTOZ", role: a.roles.president, photo: "/board/fitoz.jpg", top: true },
    { name: "Prof. Dr. Meltem CEYHAN BİLGİCİ", role: a.roles.vicePresident, photo: "/board/ceyhan-bilgici.jpg", top: true },
    { name: "Doç. Dr. Zehra Filiz KARAMAN", role: a.roles.generalSecretary, photo: "/board/karaman.jpg" },
    { name: "Doç. Dr. İsmail AKDULUM", role: a.roles.treasurer, photo: "/board/akdulum.png" },
    { name: "Doç. Dr. Ercan AYAZ", role: a.roles.member, photo: "/board/ayaz.jpg", top: true },
  ];

  const auditors = [
    { name: "Prof. Dr. Abdulhakim COŞKUN", photo: "/board/coskun.jpg" },
    { name: "Prof. Dr. Berna OĞUZ", photo: "/board/oguz.jpg" },
    { name: "Prof. Dr. Ahmet SIĞIRCI", photo: "/board/sigirci.jpg" },
  ];

  const pastPresidents = [
    { term: "2014–2021", name: "Prof. Dr. Abdulhakim COŞKUN", photo: "/board/coskun.jpg" },
    { term: "2021–2023", name: "Prof. Dr. Berna OĞUZ", photo: "/board/oguz.jpg" },
    { term: "2023–2026", name: "Prof. Dr. Ahmet SIĞIRCI", photo: "/board/sigirci.jpg" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2 text-slate-800">{a.title}</h1>
      <div className="w-10 h-0.5 bg-rose-500 rounded mb-10" />

      <div className="mb-14">
        <p className="text-slate-600 leading-relaxed text-lg mb-4">
          {a.introBefore}<strong>2014</strong>{a.introAfter}
        </p>
        <p className="text-slate-500 leading-relaxed">
          {a.intro2}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-14">
        <div className="rounded-2xl p-6 border-l-4 border-indigo-600 bg-indigo-50">
          <h2 className="font-bold text-lg mb-3 text-indigo-700">{a.missionTitle}</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            {a.mission}
          </p>
        </div>
        <div className="rounded-2xl p-6 border-l-4 border-rose-500 bg-rose-50">
          <h2 className="font-bold text-lg mb-3 text-rose-600">{a.visionTitle}</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            {a.vision}
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-2 text-slate-800">{a.boardTitle}</h2>
      <div className="w-10 h-0.5 bg-rose-500 rounded mb-8" />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {board.map((m) => (
          <div key={m.name} className="border border-slate-100 rounded-2xl p-5 text-center hover:shadow-md transition-all hover:-translate-y-0.5">
            <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-2 border-slate-100">
              <Image
                src={m.photo}
                alt={n(m.name)}
                width={96}
                height={96}
                className={`w-full h-full object-cover ${m.top ? "object-top" : ""}`}
                unoptimized
              />
            </div>
            <div className="font-semibold text-slate-800 text-sm leading-snug">{n(m.name)}</div>
            <div className="text-xs mt-1 text-rose-500 font-medium">{m.role}</div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-14 mb-2 text-slate-800">{a.auditTitle}</h2>
      <div className="w-10 h-0.5 bg-rose-500 rounded mb-8" />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {auditors.map((m) => (
          <div key={m.name} className="border border-slate-100 rounded-2xl p-5 text-center hover:shadow-md transition-all hover:-translate-y-0.5">
            <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-2 border-slate-100">
              <Image
                src={m.photo}
                alt={n(m.name)}
                width={96}
                height={96}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
            <div className="font-semibold text-slate-800 text-sm leading-snug">{n(m.name)}</div>
            <div className="text-xs mt-1 text-rose-500 font-medium">{a.roles.auditMember}</div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-14 mb-2 text-slate-800">{a.pastTitle}</h2>
      <div className="w-10 h-0.5 bg-rose-500 rounded mb-8" />
      <div className="border border-slate-100 rounded-2xl divide-y divide-slate-100">
        {pastPresidents.map((p) => (
          <div key={p.term} className="flex items-center gap-4 sm:gap-6 px-5 py-3">
            <div className="w-24 sm:w-28 shrink-0 text-sm font-semibold text-rose-500">{p.term}</div>
            <div className="w-14 h-14 shrink-0 rounded-full overflow-hidden border-2 border-slate-100">
              <Image
                src={p.photo}
                alt={n(p.name)}
                width={56}
                height={56}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
            <div className="text-sm font-semibold text-slate-800">{n(p.name)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
