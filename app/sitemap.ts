import type { MetadataRoute } from "next";
import { localPath, serviceSlugs } from "@/lib/i18n";
import { site } from "@/lib/site";

// Every public page in both languages, each linked to its translation.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const abs = (p: string) => (p === "/" ? `${site.url}/` : `${site.url}${p}`);
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly") => {
    const languages = { en: abs(localPath("en", path)), ar: abs(localPath("ar", path)) };
    return (["en", "ar"] as const).map((lang) => ({
      url: abs(localPath(lang, path)),
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages },
      ...(path === "/" ? { images: [`${site.url}/og-${lang}.png`] } : {}),
    }));
  };
  return [
    ...entry("/", 1, "weekly"),
    ...serviceSlugs.flatMap((s) => entry(`/services/${s}`, 0.9, "monthly")),
    ...entry("/privacy", 0.2, "yearly"),
    ...entry("/terms", 0.2, "yearly"),
  ];
}
