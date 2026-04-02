import Link from "next/link";

import { locales } from "@/lib/i18n";
import type { Locale } from "@/types/content";

type LanguageSwitcherProps = {
  currentLocale: Locale;
  label: string;
};

export function LanguageSwitcher({ currentLocale, label }: LanguageSwitcherProps) {
  return (
    <div className="language-switcher" aria-label={label}>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}`}
          className={locale === currentLocale ? "language-pill is-active" : "language-pill"}
          hrefLang={locale}
          locale={false}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

