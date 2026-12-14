export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";

export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

// Dahili bağlantıları dile göre üretir: Türkçe öneksiz, İngilizce /en önekli.
export function localePath(lang: Locale, path: string): string {
  if (lang === defaultLocale) return path;
  return path === "/" ? "/en" : `/en${path}`;
}

// İngilizce görünümde Türkçe akademik unvanları çevirir.
export function localizeName(name: string, lang: Locale): string {
  if (lang === "tr") return name;
  return name
    .replace("Dr. Öğr. Üyesi", "Asst. Prof. Dr.")
    .replace("Doç. Dr.", "Assoc. Prof. Dr.")
    .replace("Uzm. Dr.", "Dr.");
}

// ISO tarihini (YYYY-MM-DD) dile göre uzun biçimde yazar (İngilizce için).
export function formatLongDate(iso: string, lang: Locale, fallback: string): string {
  if (lang === "tr") return fallback;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
