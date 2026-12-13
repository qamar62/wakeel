import { ThankYouView } from "@/components/SimplePage";
import { bundles } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const lang = "ar" as const;
const t = bundles[lang].legal.thanks;

// Not indexed: it exists so ad platforms can count leads by URL.
export const metadata = pageMetadata(lang, "/thank-you", { title: t.metaTitle, description: t.text, noindex: true });

export default function Page() {
  return <ThankYouView lang={lang} />;
}
