import { LegalPageView } from "@/components/SimplePage";
import { bundles } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const lang = "en" as const;
const doc = bundles[lang].legal.terms;

export const metadata = pageMetadata(lang, "/terms", { title: doc.metaTitle, description: doc.intro });

export default function Page() {
  return <LegalPageView lang={lang} path="/terms" doc={doc} />;
}
