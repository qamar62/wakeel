import { Nav } from "@/components/Nav";
import { SiteFooter } from "@/components/SiteFooter";
import type { LegalDoc } from "@/lib/content/legal";
import { bundles, type Lang, localPath, other } from "@/lib/i18n";
import { site } from "@/lib/site";

function Shell({ lang, path, children }: { lang: Lang; path: string; children: React.ReactNode }) {
  const { c } = bundles[lang];
  const home = localPath(lang, "/");
  const altHref = localPath(other(lang), path);
  return (
    <>
      <Nav t={c.nav} brand={c.brand} alt={c.alt} home={home} altHref={altHref} auditHref={`${home === "/" ? "" : home}/#audit`} />
      <main id="main" className="simple">
        <div className="wrap simple__wrap">{children}</div>
      </main>
      <SiteFooter lang={lang} altHref={altHref} />
    </>
  );
}

export function LegalPageView({ lang, path, doc }: { lang: Lang; path: string; doc: LegalDoc }) {
  return (
    <Shell lang={lang} path={path}>
      <article className="legal">
        <h1>{doc.title}</h1>
        <p className="legal__updated">{doc.updated}</p>
        <p className="legal__intro">{doc.intro}</p>
        {doc.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((p) => (
              <p key={p.slice(0, 30)}>{p}</p>
            ))}
          </section>
        ))}
      </article>
    </Shell>
  );
}

export function ThankYouView({ lang }: { lang: Lang }) {
  const { legal } = bundles[lang];
  const t = legal.thanks;
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t.waText)}`;
  return (
    <Shell lang={lang} path="/thank-you">
      <div className="thanks">
        <span className="thanks__icon" aria-hidden>
          <svg viewBox="0 0 24 24" width="30" height="30">
            <path d="M5 12.5l4.2 4L19 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h1>{t.title}</h1>
        <p className="thanks__text">{t.text}</p>
        <ul className="audit__list">
          {t.next.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <div className="hero__ctas">
          <a href={wa} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
            {t.wa}
          </a>
          <a href={localPath(lang, "/")} className="btn btn--ghost">
            {t.back}
          </a>
        </div>
      </div>
    </Shell>
  );
}
