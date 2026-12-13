import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageView } from "@/components/ServicePageView";
import { bundles, serviceSlugs } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const lang = "ar" as const;

export const dynamicParams = false;
export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

const find = (slug: string) => bundles[lang].services.find((s) => s.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = find((await params).slug);
  if (!page) return {};
  return pageMetadata(lang, `/services/${page.slug}`, {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
  });
}

export default async function ServiceRoute({ params }: { params: Promise<{ slug: string }> }) {
  const page = find((await params).slug);
  if (!page) notFound();
  return <ServicePageView lang={lang} page={page} />;
}
