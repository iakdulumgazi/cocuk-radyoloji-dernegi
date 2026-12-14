import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";

export default function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const link = "hover:text-white transition-colors";
  return (
    <footer className="bg-slate-900 text-slate-400 mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-white mb-3">{t.siteName}</h3>
            <p className="text-sm leading-relaxed text-slate-400">{t.footer.blurb}</p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-3">{t.footer.quickLinks}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href={localePath(lang, "/hakkimizda")} className={link}>{t.nav.about}</Link></li>
              <li><Link href={localePath(lang, "/haberler")} className={link}>{t.nav.news}</Link></li>
              <li><Link href={localePath(lang, "/egitim")} className={link}>{t.nav.education}</Link></li>
              <li><Link href={localePath(lang, "/uyelik")} className={link}>{t.nav.membership}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-3">{t.footer.contact}</h3>
            <ul className="space-y-2 text-sm">
              <li>cocukradyolojidernegi@gmail.com</li>
              <li><Link href={localePath(lang, "/iletisim")} className={link}>{t.footer.contactForm}</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} {t.siteName}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
