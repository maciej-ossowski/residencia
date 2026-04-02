import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/lib/site";
import type { LandingContent, Locale } from "@/types/content";

type ContactSectionProps = {
  content: LandingContent["contact"];
  locale: Locale;
};

export function ContactSection({ content, locale }: ContactSectionProps) {
  return (
    <section id="contact" className="section-block section-contact">
      <div className="shell contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p>{content.description}</p>

          <div className="contact-cta-card">
            <span className="contact-cta-label">{content.whatsappLabel}</span>
            <p>{content.whatsappHint}</p>
            <a className="button button-secondary" href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">
              {content.whatsappLabel}
            </a>
          </div>
        </div>

        <div className="contact-panel">
          <div className="contact-panel-header">
            <h3>{content.formTitle}</h3>
            <p>{content.formDescription}</p>
          </div>

          <ContactForm content={content} locale={locale} />
        </div>
      </div>
    </section>
  );
}

