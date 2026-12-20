import { NextResponse, type NextRequest } from "next/server";

// Sends visitors whose browser is set to Japanese from / to /ja.
// A visitor's own choice (the 日本語 / English button) is remembered in a cookie and always wins.

const LANG_COOKIE = "lang";
const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

// True when the browser's top language preference is Japanese,
// e.g. Chrome set to Japanese sends "ja,en-US;q=0.9,en;q=0.8".
function prefersJapanese(acceptLanguage: string | null): boolean {
  if (!acceptLanguage) return false;
  const languages = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const qParam = params.find((p) => p.trim().startsWith("q="));
      const quality = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
      return {
        tag: tag.trim().toLowerCase(),
        quality: Number.isNaN(quality) ? 0 : quality,
      };
    })
    .filter((language) => language.tag && language.quality > 0)
    .sort((a, b) => b.quality - a.quality);
  return languages[0]?.tag.startsWith("ja") ?? false;
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // 1. The language-switch button links to /?lang=en or /ja?lang=ja:
  //    remember the choice, then redirect to the same page without ?lang=.
  const chosen = searchParams.get("lang");
  if (chosen === "en" || chosen === "ja") {
    const url = request.nextUrl.clone();
    url.searchParams.delete("lang");
    const response = NextResponse.redirect(url);
    response.cookies.set(LANG_COOKIE, chosen, {
      path: "/",
      maxAge: ONE_YEAR_IN_SECONDS,
      sameSite: "lax",
    });
    return response;
  }

  // 2. Only / is redirected. /ja always shows Japanese, so a shared /ja link works for everyone.
  if (pathname !== "/") {
    return NextResponse.next();
  }

  const saved = request.cookies.get(LANG_COOKIE)?.value;
  const wantsJapanese = saved
    ? saved === "ja"
    : prefersJapanese(request.headers.get("accept-language"));

  if (wantsJapanese) {
    return NextResponse.redirect(new URL("/ja", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/ja"],
};
