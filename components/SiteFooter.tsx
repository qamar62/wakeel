import { Logo } from "@/components/Logo";
import { bundles, type Lang, localPath, other } from "@/lib/i18n";
import { site } from "@/lib/site";

// Shared footer: services (internal links for SEO), company links, full contact details.
export function SiteFooter({ lang, altHref, onHome = false }: { lang: Lang; altHref?: string; onHome?: boolean }) {
  const { c, services, legal } = bundles[lang];
  const home = localPath(lang, "/");
  const wa = `https://wa.me/${site.whatsapp}`;
  const section = (h: string) => (onHome ? h : `${home === "/" ? "" : home}/${h}`);
  return (
    <footer className="footer">
      <div className="wrap footer__grid footer__grid--4">
        <div className="footer__brand">
          <a href={onHome ? "#top" : home} className="brand" aria-label={c.nav.home}>
            <Logo />
            <span className="brand__name">{c.brand}</span>
            <span className="brand__ar" lang={c.brandAltLang}>
              {c.brandAlt}
            </span>
          </a>
          <p>{c.footer.tagline}</p>
        </div>
        <nav aria-label={legal.ui.servicesTitle} className="footer__nav">
          <p className="footer__title">{legal.ui.servicesTitle}</p>
          {services.map((s) => (
            <a key={s.slug} href={localPath(lang, `/services/${s.slug}`)}>
              {s.short}
            </a>
          ))}
        </nav>
        <nav aria-label={c.footer.aria} className="footer__nav">
          <p className="footer__title">{legal.ui.companyTitle}</p>
          {c.nav.links.map((l) => (
            <a key={l.href} href={section(l.href)}>
              {l.label}
            </a>
          ))}
          <a href={localPath(lang, "/privacy")}>{legal.ui.privacy}</a>
          <a href={localPath(lang, "/terms")}>{legal.ui.terms}</a>
        </nav>
        <div className="footer__contact">
          <p className="footer__title">{legal.ui.contactTitle}</p>
          <a href={`mailto:${site.email}`} dir="ltr">
            {site.email}
          </a>
          <a href={`tel:+${site.whatsapp}`} dir="ltr">
            {site.phoneDisplay}
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer">
            {c.footer.whatsappUs}
          </a>
          <span>{c.footer.location}</span>
          <a href={altHref || localPath(other(lang), "/")} hrefLang={c.alt.lang} lang={c.alt.lang}>
            {c.alt.label}
          </a>
        </div>
      </div>
      <div className="wrap footer__base">
        <span>
          © {new Date().getFullYear()} {c.brand}. {c.footer.rights}
        </span>
        <span className="credit" lang="en" dir="ltr">
          {c.footer.credit}
        </span>
      </div>
    </footer>
  );
}
