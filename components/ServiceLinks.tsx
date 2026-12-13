import { bundles, type Lang, localPath } from "@/lib/i18n";

// Cards linking to each service page: internal links that help those pages rank.
export function ServiceLinks({ lang, exclude, title, id }: { lang: Lang; exclude?: string; title?: string; id?: string }) {
  const { services, sui } = bundles[lang];
  const list = services.filter((s) => s.slug !== exclude);
  return (
    <section className="section svc-links" id={id}>
      <div className="wrap">
        <div className="head" data-reveal>
          <h2>{title || sui.exploreTitle}</h2>
          {!exclude && <p>{sui.exploreText}</p>}
        </div>
        <ul className="svc-links__grid">
          {list.map((s, i) => (
            <li key={s.slug} data-reveal style={{ ["--i" as string]: i % 3 }}>
              <a href={localPath(lang, `/services/${s.slug}`)} className="svc-card">
                <span className="svc-card__kicker">{s.kicker}</span>
                <strong>{s.short}</strong>
                <span className="svc-card__text">{s.card}</span>
                <span className="svc-card__more" aria-hidden>
                  {sui.learnMore}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
