import { AuditForm } from "@/components/AuditForm";
import { FloatingCta } from "@/components/FloatingCta";
import { Nav } from "@/components/Nav";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ServiceLinks } from "@/components/ServiceLinks";
import { SiteFooter } from "@/components/SiteFooter";
import type { ServicePage } from "@/lib/content/services-en";
import { bundles, type Lang, localPath, other } from "@/lib/i18n";
import { ServiceJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export function ServicePageView({ lang, page }: { lang: Lang; page: ServicePage }) {
  const { c, sui } = bundles[lang];
  const home = localPath(lang, "/");
  const altHref = localPath(other(lang), `/services/${page.slug}`);
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`${c.fcta.waText} (${page.short})`)}`;

  return (
    <>
      <Nav t={c.nav} brand={c.brand} alt={c.alt} home={home} altHref={altHref} />
      <main id="main">
        <section className="hero sp-hero" id="top">
          <div className="wrap">
            <nav className="crumbs" aria-label={sui.breadcrumbAria}>
              <a href={home}>{sui.home}</a>
              <span aria-hidden>/</span>
              <a href={`${home === "/" ? "" : home}/#services`}>{sui.services}</a>
              <span aria-hidden>/</span>
              <span aria-current="page">{page.short}</span>
            </nav>
            <div className="sp-hero__grid">
              <div>
                <h1>
                  <span className="hero__seo">{page.kicker}</span>
                  {page.h1}
                </h1>
                <div className="sp-intro">
                  {page.intro.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </div>
                <div className="hero__ctas">
                  <a href="#audit" className="btn btn--primary">
                    {sui.auditCta}
                  </a>
                  <a href={wa} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
                    {sui.waCta}
                  </a>
                </div>
              </div>
              <aside className="sp-facts" aria-label={sui.benefitsTitle}>
                <ul>
                  {c.facts.map((f) => (
                    <li key={f.value}>
                      <strong>{f.value}</strong>
                      <span>{f.label}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </section>

        <section className="section section--deep">
          <div className="wrap">
            <div className="head" data-reveal>
              <h2>{sui.benefitsTitle}</h2>
            </div>
            <div className="principles">
              {page.benefits.map((b, i) => (
                <article key={b.title} className="principle" data-reveal style={{ ["--i" as string]: i % 2 }}>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap sp-split">
            <div className="head" data-reveal>
              <h2>{sui.deliverablesTitle}</h2>
            </div>
            <ul className="sp-list" data-reveal>
              {page.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section--sand">
          <div className="wrap">
            <div className="head" data-reveal>
              <h2>{sui.useCasesTitle}</h2>
            </div>
            <div className="sp-cases">
              {page.useCases.map((u, i) => (
                <article key={u.title} className="sp-case" data-reveal style={{ ["--i" as string]: i }}>
                  <h3>{u.title}</h3>
                  <p>{u.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--deep">
          <div className="wrap">
            <div className="head" data-reveal>
              <h2>{c.process.title}</h2>
              <p>{c.process.text}</p>
            </div>
            <ol className="steps">
              {c.process.steps.map((s, i) => (
                <li key={s.title} className="step" data-reveal style={{ ["--i" as string]: i }}>
                  <span className="step__n" aria-hidden>
                    {i + 1}
                  </span>
                  <h3>{s.title}</h3>
                  <p className="step__time">{s.time}</p>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="wrap faq">
            <div className="head">
              <h2>{sui.faqTitle}</h2>
            </div>
            <div className="faq__list">
              {page.faqs.map((f) => (
                <details key={f.q} className="qa">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="audit" className="section audit">
          <div className="wrap audit__grid">
            <div className="audit__copy">
              <h2>{sui.ctaTitle}</h2>
              <p>{sui.ctaText}</p>
              <ul className="audit__list">
                {c.audit.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            </div>
            <AuditForm t={c.audit.form} lang={lang} defaultInterest={page.interest} />
          </div>
        </section>

        <ServiceLinks lang={lang} exclude={page.slug} title={sui.relatedTitle} />
      </main>
      <SiteFooter lang={lang} altHref={altHref} />
      <FloatingCta t={c.fcta} />
      <ScrollReveal />
      <ServiceJsonLd lang={lang} page={page} />
    </>
  );
}
