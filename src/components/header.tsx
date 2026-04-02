import Link from "next/link";

import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileMenu } from "@/components/mobile-menu";
import { ResidenciaLogo } from "@/components/residencia-logo";
import type { LandingContent, Locale } from "@/types/content";

type HeaderProps = {
  content: LandingContent;
  locale: Locale;
};

export function Header({ content, locale }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href={`/${locale}`} className="brand-mark" locale={false} aria-label="Residencia">
          <ResidenciaLogo className="brand-mark-icon" />
          <span className="brand-copy">
            <span className="brand-name">Residencia</span>
            <span className="brand-motto">{content.hero.motto}</span>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Primary">
          <a href="#business">{content.navigation.business}</a>
          <a href="#individual">{content.navigation.individual}</a>
          <a href="#about">{content.navigation.about}</a>
          <a href="#contact">{content.navigation.contact}</a>
        </nav>

        <LanguageSwitcher currentLocale={locale} label={content.navigation.language} />
        <MobileMenu content={content} locale={locale} />
      </div>
    </header>
  );
}
