import { LanguageSwitcher } from "@/components/language-switcher";
import type { LandingContent, Locale } from "@/types/content";

type MobileMenuProps = {
  content: LandingContent;
  locale: Locale;
};

export function MobileMenu({ content, locale }: MobileMenuProps) {
  return (
    <details className="mobile-menu">
      <summary className="menu-toggle" aria-label={content.navigation.menu}>
        <span />
        <span />
        <span />
      </summary>

      <div id="mobile-navigation" className="mobile-menu-panel">
        <nav className="mobile-nav" aria-label="Mobile Primary">
          <a href="#business">{content.navigation.business}</a>
          <a href="#individual">{content.navigation.individual}</a>
          <a href="#about">{content.navigation.about}</a>
          <a href="#contact">{content.navigation.contact}</a>
        </nav>

        <LanguageSwitcher currentLocale={locale} label={content.navigation.language} />
      </div>
    </details>
  );
}
