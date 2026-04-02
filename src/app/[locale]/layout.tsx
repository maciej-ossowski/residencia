import type { ReactNode } from "react";

import { isValidLocale } from "@/lib/i18n";

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return children;
  }

  return <>{children}</>;
}

