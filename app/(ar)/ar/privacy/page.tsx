import { LegalPageView } from "@/components/SimplePage";
import { bundles } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const lang = "ar" as const;
const doc = bundles[lang].legal.privacy;

export const metadata = pageMetadata(lang, "/privacy", { title: doc.metaTitle, description: doc.intro });

export default function Page() {
  return <LegalPageView lang={lang} path="/privacy" doc={doc} />;
}
