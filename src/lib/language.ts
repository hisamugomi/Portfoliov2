import type { ResumeData } from "@/data/types";

// The language-switch link carries ?lang=… so src/proxy.ts can remember the visitor's choice.
// Use it on a plain <a> (not next/link) so it is never prefetched, which would set the cookie early.
export function languageSwitchHref(data: ResumeData) {
  const target = data.lang === "en" ? "ja" : "en";
  return `${data.labels.switchLanguageHref}?lang=${target}`;
}
