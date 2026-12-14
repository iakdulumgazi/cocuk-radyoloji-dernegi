import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Dil yönlendirmesi:
//  - Türkçe (varsayılan) mevcut adreslerde kalır: /hakkimizda → içeride /tr/hakkimizda'ya yeniden yazılır.
//  - İngilizce /en altında yayınlanır: /en/hakkimizda
//  - /tr/... adresi doğrudan açılırsa öneksiz adrese yönlendirilir (tek adres kuralı).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  if (pathname === "/tr" || pathname.startsWith("/tr/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/tr${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // _next, dosyalar (noktalı yollar: .png, .pdf, .jpg …) ve OG/Twitter görselleri hariç
  matcher: ["/((?!_next|api|opengraph-image|twitter-image|.*\\..*).*)"],
};
