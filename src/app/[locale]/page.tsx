import type { Metadata } from "next";

import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ServicesGrid } from "@/components/services-grid";
import { defaultLocale, getDictionary, isValidLocale, locales } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/types/content";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = isValidLocale(locale) ? locale : defaultLocale;
  const content = getDictionary(safeLocale);

  return {
    title: content.seo.title,
    description: content.seo.description,
    alternates: {
      canonical: `/${safeLocale}`,
      languages: {
        pl: "/pl",
        en: "/en",
        es: "/es",
        "x-default": "/pl"
      }
    },
    openGraph: {
      title: content.seo.title,
      description: content.seo.description,
      url: `${siteConfig.domain}/${safeLocale}`,
      siteName: siteConfig.name,
      locale: safeLocale,
      type: "website",
      images: [
        {
          url: "/images/residencia-logo.jpeg",
          width: 500,
          height: 500,
          alt: "Residencia logo"
        }
      ]
    }
  };
}

export default async function LocalePage({ params }: PageProps) {
  const { locale } = await params;
  const content = getDictionary(locale);
  const currentLocale = locale as Locale;

  return (
    <main>
      <Header content={content} locale={currentLocale} />
      <Hero content={content.hero} contactLabel={content.hero.primaryCta} />
      <ServicesGrid
        id="business"
        eyebrow={content.business.eyebrow}
        title={content.business.title}
        description={content.business.description}
        sections={content.business.sections}
      />
      <ServicesGrid
        id="individual"
        eyebrow={content.individual.eyebrow}
        title={content.individual.title}
        description={content.individual.description}
        items={content.individual.items}
      />
      <AboutSection content={content.about} />
      <ContactSection content={content.contact} locale={currentLocale} />
      <Footer content={content.footer} locale={currentLocale} />
    </main>
  );
}

