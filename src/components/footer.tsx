import type { LandingContent, Locale } from "@/types/content";
import { locales } from "@/lib/i18n";

type FooterProps = {
  content: LandingContent["footer"];
  locale: Locale;
};

export function Footer({ content, locale }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>{content.rights}</p>
        <div className="footer-locales" aria-label={content.languages}>
          {locales.map((item) => (
            <a
              key={item}
              href={`/${item}`}
              className={item === locale ? "footer-locale is-active" : "footer-locale"}
            >
              {item.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

