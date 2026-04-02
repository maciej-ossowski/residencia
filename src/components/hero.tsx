import { HeroGlobeIllustration } from "@/components/geo-illustrations";
import { siteConfig } from "@/lib/site";
import type { LandingContent } from "@/types/content";

type HeroProps = {
  content: LandingContent["hero"];
  contactLabel: string;
};

export function Hero({ content, contactLabel }: HeroProps) {
  return (
    <section className="hero-section">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <div className="hero-title-block">
            <h1>{content.title}</h1>
            <p className="hero-motto" aria-label={content.motto}>
              {content.motto}
            </p>
          </div>
          <p className="hero-subtitle">{content.subtitle}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#contact">
              {contactLabel}
            </a>
            <a className="button button-secondary" href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">
              {content.secondaryCta}
            </a>
          </div>

          <div className="hero-highlights" aria-label="Highlights">
            {content.stats.map((item) => (
              <article key={item.label} className="highlight-item">
                <p className="highlight-kicker">{item.value}</p>
                <h3>{item.label}</h3>
              </article>
            ))}
          </div>
        </div>

        <div className="hero-art">
          <div className="logo-frame">
            <HeroGlobeIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
