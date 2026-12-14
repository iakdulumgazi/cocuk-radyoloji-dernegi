import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale, locales } from "@/lib/i18n";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

// Yayınlanınca NEXT_PUBLIC_SITE_URL ile özel alan adı verilebilir;
// Vercel'de otomatik olarak dağıtım URL'si kullanılır.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3001");

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  const title = t.siteName;
  // Paylaşım görseli app/opengraph-image.tsx'ten gelir (dil önekinden bağımsız tek adres).
  const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s · ${title}`,
    },
    description: t.metaDescription,
    openGraph: {
      type: "website",
      locale: lang === "tr" ? "tr_TR" : "en_US",
      siteName: title,
      title,
      description: t.metaDescription,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t.metaDescription,
      images: [shareImage],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar lang={lang} siteName={t.siteName} nav={t.nav} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} t={t} />
        <Analytics />
      </body>
    </html>
  );
}
