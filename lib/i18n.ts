import { ar } from "./content/ar";
import { en } from "./content/en";
import { legalAr, legalEn } from "./content/legal";
import { servicePagesAr, servicesUiAr } from "./content/services-ar";
import { servicePagesEn, servicesUiEn } from "./content/services-en";

export type Lang = "en" | "ar";

export const bundles = {
  en: { c: en, services: servicePagesEn, sui: servicesUiEn, legal: legalEn },
  ar: { c: ar, services: servicePagesAr, sui: servicesUiAr, legal: legalAr },
};

export const other = (lang: Lang): Lang => (lang === "en" ? "ar" : "en");

// Site path for a language: localPath("ar", "/services/x") -> "/ar/services/x", localPath("en", "/") -> "/"
export const localPath = (lang: Lang, p = "/") => (lang === "en" ? p : p === "/" ? "/ar" : `/ar${p}`);

export const serviceSlugs = servicePagesEn.map((s) => s.slug);
