export type Locale = "pl" | "en" | "es";

export type ClientType = "business" | "individual";

export type ServiceItem = {
  title: string;
  description?: string;
};

export type BusinessSection = {
  title: string;
  description: string;
  items: ServiceItem[];
};

export type ContactLabels = {
  eyebrow: string;
  title: string;
  description: string;
  whatsappLabel: string;
  whatsappHint: string;
  formTitle: string;
  formDescription: string;
  fields: {
    name: string;
    email: string;
    phone: string;
    clientType: string;
    message: string;
    consent: string;
  };
  placeholders: {
    name: string;
    email: string;
    phone: string;
    message: string;
  };
  clientTypes: Record<ClientType, string>;
  submit: string;
  success: string;
  errors: {
    generic: string;
    name: string;
    email: string;
    message: string;
    consent: string;
  };
};

export type LandingContent = {
  localeLabel: string;
  navigation: {
    business: string;
    individual: string;
    about: string;
    contact: string;
    language: string;
    menu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    motto: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: Array<{
      label: string;
      value: string;
    }>;
  };
  business: {
    eyebrow: string;
    title: string;
    description: string;
    sections: BusinessSection[];
  };
  individual: {
    eyebrow: string;
    title: string;
    description: string;
    items: ServiceItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    pillars: string[];
    founderTitle: string;
    founderDescription: string;
  };
  contact: ContactLabels;
  footer: {
    rights: string;
    languages: string;
  };
  seo: {
    title: string;
    description: string;
  };
};
