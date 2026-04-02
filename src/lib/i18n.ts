import { notFound } from "next/navigation";

import type { LandingContent, Locale } from "@/types/content";

export const locales: Locale[] = ["pl", "en", "es"];
export const defaultLocale: Locale = "pl";

const dictionaries: Record<Locale, LandingContent> = {
  pl: {
    localeLabel: "Polski",
    navigation: {
      business: "Klienci biznesowi",
      individual: "Klienci indywidualni",
      about: "O nas",
      contact: "Kontakt",
      language: "Język",
      menu: "Menu",
      closeMenu: "Zamknij menu"
    },
    hero: {
      eyebrow: "Business immigration i mobilność międzynarodowa",
      title: "Residencia",
      motto: "Bez granic",
      subtitle:
        "Wspieramy przedsiębiorców, pracodawców i klientów indywidualnych w sprawach imigracyjnych, pobytowych oraz transgranicznych w Polsce.",
      primaryCta: "Skontaktuj się",
      secondaryCta: "WhatsApp",
      stats: [
        { value: "PL / EN / ES", label: "obsługa wielojęzyczna" },
        { value: "Biznes + osoby prywatne", label: "dwie ścieżki wsparcia" },
        { value: "Praktyczne doradztwo", label: "czytelny proces i decyzje" }
      ]
    },
    business: {
      eyebrow: "Dla klientów biznesowych",
      title: "Doradztwo dla firm zatrudniających i rozwijających działalność w Polsce",
      description:
        "Projektujemy wsparcie tak, aby łączyć zgodność formalną z tempem działania biznesu.",
      sections: [
        {
          title: "Jesteś pracodawcą zatrudniającym cudzoziemców",
          description:
            "Pomagamy uporządkować legalność zatrudnienia i pobytu pracowników oraz ograniczyć ryzyka operacyjne.",
          items: [
            { title: "Audyt legalizacji pobytu pracowników i legalności zatrudnienia" },
            { title: "Bieżące doradztwo" },
            { title: "Zezwolenia na pracę" },
            { title: "Legalizacja pobytu pracowników" },
            { title: "Legalizacja pobytu pracowników delegowanych" },
            { title: "Rejestracja agencji zatrudnienia" }
          ]
        },
        {
          title: "Jesteś inwestorem lub rozwijasz działalność gospodarczą",
          description:
            "Wspieramy inwestorów, founderów i przedsiębiorców wybierających Polskę jako miejsce prowadzenia działalności.",
          items: [
            { title: "Założenie spółki lub działalności gospodarczej dla cudzoziemców" },
            { title: "Wizy dla inwestorów i founderów" },
            { title: "Wsparcie przy uzyskaniu zezwolenia na pracę ze względu na działalność" },
            { title: "Legalizacja pobytu przedsiębiorcy" },
            { title: "Bieżące doradztwo" }
          ]
        }
      ]
    },
    individual: {
      eyebrow: "Dla klientów indywidualnych",
      title: "Wsparcie w sprawach pobytowych i rodzinnych",
      description:
        "Prowadzimy sprawy wymagające spokoju, klarowności i praktycznego podejścia do procedur.",
      items: [
        { title: "Legalizacja pobytu w Polsce" },
        { title: "Legalizacja ze względu na małżeństwo i konkubinat" },
        { title: "Łączenie rodzin" },
        { title: "Ciąża i macierzyństwo cudzoziemki" },
        { title: "Zobowiązanie do powrotu" },
        { title: "Bezpieczny powrót do kraju pochodzenia" },
        { title: "Ochrona międzynarodowa" },
        { title: "Zaświadczenia z rejestru karnego" },
        { title: "Apostille i legalizacja dokumentów" }
      ]
    },
    about: {
      eyebrow: "O nas",
      title: "Kancelaria zbudowana wokół spraw imigracyjnych i mobilności międzynarodowej",
      lead:
        "Residencia to kancelaria skoncentrowana na wsparciu w sprawach imigracyjnych i mobilności międzynarodowej. Łączy praktyczne podejście do indywidualnych spraw pobytowych z doradztwem dla przedsiębiorców zarówno zatrudniających cudzoziemców, jak i wybierających Polskę jako miejsce prowadzenia działalności.",
      pillars: [
        "Indywidualne wsparcie dla osób potrzebujących pomocy w sprawach pobytowych.",
        "Praktyczne doradztwo dla pracodawców zatrudniających cudzoziemców.",
        "Wsparcie dla przedsiębiorców rozwijających działalność w Polsce lub prowadzących działalność z elementem polskim."
      ],
      founderTitle: "Maria Ossowska",
      founderDescription:
        "Za marką stoi Maria Ossowska — prawniczka rozwijająca praktykę na styku business immigration, zatrudniania cudzoziemców, mobilności międzynarodowej i spraw transgranicznych dla biznesu."
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Porozmawiajmy o Twojej sprawie lub potrzebach firmy",
      description: "Napisz krótko, czego potrzebujesz. Odpowiemy z propozycją dalszego kroku.",
      whatsappLabel: "WhatsApp",
      whatsappHint: "Szybki kontakt dla krótkich pytań i wstępnego omówienia sprawy.",
      formTitle: "Formularz kontaktowy",
      formDescription: "Podaj podstawowe informacje, a wrócimy z odpowiedzią.",
      fields: {
        name: "Imię i nazwisko",
        email: "Adres e-mail",
        phone: "Telefon",
        clientType: "Typ klienta",
        message: "Wiadomość",
        consent: "Wyrażam zgodę na kontakt w celu odpowiedzi na moje zapytanie."
      },
      placeholders: {
        name: "np. Anna Kowalska",
        email: "anna@example.com",
        phone: "+48 000 000 000",
        message: "Opisz krótko swoją sprawę lub potrzeby firmy."
      },
      clientTypes: {
        business: "Klient biznesowy",
        individual: "Klient indywidualny"
      },
      submit: "Wyślij wiadomość",
      success: "Dziękujemy. Formularz został wysłany.",
      errors: {
        generic: "Nie udało się wysłać formularza. Spróbuj ponownie.",
        name: "Podaj imię i nazwisko.",
        email: "Podaj poprawny adres e-mail.",
        message: "Wpisz wiadomość.",
        consent: "Zaznacz zgodę na kontakt."
      }
    },
    footer: {
      rights: "Residencia. Wszystkie prawa zastrzeżone.",
      languages: "Wersje językowe"
    },
    seo: {
      title: "Residencia | Business immigration i legalizacja pobytu w Polsce",
      description:
        "Landing page kancelarii Residencia: wsparcie dla pracodawców, inwestorów i klientów indywidualnych w sprawach imigracyjnych, pobytowych i transgranicznych."
    }
  },
  en: {
    localeLabel: "English",
    navigation: {
      business: "Business clients",
      individual: "Individual clients",
      about: "About",
      contact: "Contact",
      language: "Language",
      menu: "Menu",
      closeMenu: "Close menu"
    },
    hero: {
      eyebrow: "Business immigration and international mobility",
      title: "Residencia",
      motto: "Beyond borders",
      subtitle:
        "We support entrepreneurs, employers and individual clients in immigration, residence and cross-border matters in Poland.",
      primaryCta: "Get in touch",
      secondaryCta: "WhatsApp",
      stats: [
        { value: "PL / EN / ES", label: "multilingual support" },
        { value: "Business + private clients", label: "two service tracks" },
        { value: "Practical guidance", label: "clear process and decisions" }
      ]
    },
    business: {
      eyebrow: "For business clients",
      title: "Advisory for employers and companies expanding in Poland",
      description:
        "Our support combines formal compliance with the operational pace of business.",
      sections: [
        {
          title: "You are an employer hiring foreign nationals",
          description:
            "We help organize employment and residence compliance while reducing operational risk.",
          items: [
            { title: "Audit of employees' residence status and employment legality" },
            { title: "Ongoing advisory" },
            { title: "Work permits" },
            { title: "Residence legalization for employees" },
            { title: "Residence legalization for posted workers" },
            { title: "Employment agency registration" }
          ]
        },
        {
          title: "You are an investor or expanding a business in Poland",
          description:
            "We support investors, founders and entrepreneurs choosing Poland as a place to build their business presence.",
          items: [
            { title: "Company incorporation or sole proprietorship setup for foreign nationals" },
            { title: "Visas for investors and founders" },
            { title: "Support in obtaining a work permit related to business activity" },
            { title: "Residence legalization for entrepreneurs" },
            { title: "Ongoing advisory" }
          ]
        }
      ]
    },
    individual: {
      eyebrow: "For individual clients",
      title: "Support in residence, family and personal immigration matters",
      description:
        "We handle cases that require clarity, calm communication and practical procedural support.",
      items: [
        { title: "Residence legalization in Poland" },
        { title: "Residence based on marriage or partnership" },
        { title: "Family reunification" },
        { title: "Pregnancy and maternity matters for foreign nationals" },
        { title: "Return obligation proceedings" },
        { title: "Safe return to the country of origin" },
        { title: "International protection" },
        { title: "Criminal record certificates" },
        { title: "Apostille and document legalization" }
      ]
    },
    about: {
      eyebrow: "About",
      title: "A practice focused on immigration and international mobility",
      lead:
        "Residencia is a law practice focused on immigration and international mobility matters. It combines practical support in individual residence cases with advisory for entrepreneurs employing foreign nationals and choosing Poland as a place to do business.",
      pillars: [
        "Individual support for people who need help in residence matters.",
        "Practical advisory for employers hiring foreign nationals.",
        "Support for entrepreneurs expanding in Poland or operating with a Polish element."
      ],
      founderTitle: "Maria Ossowska",
      founderDescription:
        "Residencia was founded by Maria Ossowska, a lawyer developing a practice at the intersection of business immigration, foreign workforce matters, international mobility and cross-border support for business."
    },
    contact: {
      eyebrow: "Contact",
      title: "Let us discuss your case or your company's needs",
      description: "Send a short message and we will come back with the next practical step.",
      whatsappLabel: "WhatsApp",
      whatsappHint: "A quick contact channel for initial questions and short case introductions.",
      formTitle: "Contact form",
      formDescription: "Share the basics and we will follow up.",
      fields: {
        name: "Full name",
        email: "E-mail address",
        phone: "Phone",
        clientType: "Client type",
        message: "Message",
        consent: "I agree to be contacted in order to receive a response to my inquiry."
      },
      placeholders: {
        name: "e.g. Anna Kowalska",
        email: "anna@example.com",
        phone: "+48 000 000 000",
        message: "Briefly describe your case or business need."
      },
      clientTypes: {
        business: "Business client",
        individual: "Individual client"
      },
      submit: "Send message",
      success: "Thank you. Your form has been submitted.",
      errors: {
        generic: "The form could not be submitted. Please try again.",
        name: "Please provide your full name.",
        email: "Please provide a valid e-mail address.",
        message: "Please enter a message.",
        consent: "Please agree to be contacted."
      }
    },
    footer: {
      rights: "Residencia. All rights reserved.",
      languages: "Language versions"
    },
    seo: {
      title: "Residencia | Business immigration and residence matters in Poland",
      description:
        "Residencia landing page: support for employers, investors and individual clients in immigration, residence and cross-border matters in Poland."
    }
  },
  es: {
    localeLabel: "Español",
    navigation: {
      business: "Clientes empresariales",
      individual: "Clientes individuales",
      about: "Sobre nosotros",
      contact: "Contacto",
      language: "Idioma",
      menu: "Menú",
      closeMenu: "Cerrar menú"
    },
    hero: {
      eyebrow: "Business immigration y movilidad internacional",
      title: "Residencia",
      motto: "Sin fronteras",
      subtitle:
        "Apoyamos a empresarios, empleadores y clientes individuales en asuntos migratorios, de residencia y transfronterizos en Polonia.",
      primaryCta: "Contactar",
      secondaryCta: "WhatsApp",
      stats: [
        { value: "PL / EN / ES", label: "atención multilingüe" },
        { value: "Empresas + particulares", label: "dos líneas de apoyo" },
        { value: "Asesoría práctica", label: "proceso y decisiones claras" }
      ]
    },
    business: {
      eyebrow: "Para clientes empresariales",
      title: "Asesoría para empleadores y empresas que desarrollan actividad en Polonia",
      description:
        "Diseñamos el apoyo para combinar cumplimiento formal con el ritmo operativo del negocio.",
      sections: [
        {
          title: "Eres un empleador que contrata a extranjeros",
          description:
            "Ayudamos a ordenar la legalidad del empleo y de la residencia de los trabajadores, reduciendo riesgos operativos.",
          items: [
            { title: "Auditoría del estatus de residencia y de la legalidad del empleo" },
            { title: "Asesoría continua" },
            { title: "Permisos de trabajo" },
            { title: "Regularización de residencia de empleados" },
            { title: "Regularización de residencia de trabajadores desplazados" },
            { title: "Registro de agencia de empleo" }
          ]
        },
        {
          title: "Eres inversor o desarrollas una actividad empresarial",
          description:
            "Apoyamos a inversores, founders y empresarios que eligen Polonia como lugar para desarrollar su actividad.",
          items: [
            { title: "Constitución de sociedad o actividad empresarial para extranjeros" },
            { title: "Visados para inversores y founders" },
            { title: "Apoyo para obtener permiso de trabajo relacionado con la actividad" },
            { title: "Regularización de residencia del empresario" },
            { title: "Asesoría continua" }
          ]
        }
      ]
    },
    individual: {
      eyebrow: "Para clientes individuales",
      title: "Apoyo en asuntos de residencia, familia e inmigración personal",
      description:
        "Llevamos casos que requieren claridad, serenidad y un enfoque práctico de los procedimientos.",
      items: [
        { title: "Regularización de residencia en Polonia" },
        { title: "Residencia por matrimonio o convivencia" },
        { title: "Reagrupación familiar" },
        { title: "Embarazo y maternidad de mujer extranjera" },
        { title: "Procedimiento de obligación de retorno" },
        { title: "Retorno seguro al país de origen" },
        { title: "Protección internacional" },
        { title: "Certificados de antecedentes penales" },
        { title: "Apostilla y legalización de documentos" }
      ]
    },
    about: {
      eyebrow: "Sobre nosotros",
      title: "Una práctica centrada en inmigración y movilidad internacional",
      lead:
        "Residencia es un despacho centrado en asuntos migratorios y de movilidad internacional. Combina un enfoque práctico en casos individuales de residencia con asesoría para empresarios que contratan extranjeros y eligen Polonia como lugar para desarrollar su actividad.",
      pillars: [
        "Apoyo individual para personas que necesitan ayuda en asuntos de residencia.",
        "Asesoría práctica para empleadores que contratan a extranjeros.",
        "Apoyo para empresarios que desarrollan actividad en Polonia o con un elemento polaco."
      ],
      founderTitle: "Maria Ossowska",
      founderDescription:
        "La marca está liderada por Maria Ossowska, abogada que desarrolla su práctica en la intersección de business immigration, empleo de extranjeros, movilidad internacional y asuntos transfronterizos para empresas."
    },
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos de tu caso o de las necesidades de tu empresa",
      description: "Escríbenos brevemente qué necesitas y responderemos con el siguiente paso.",
      whatsappLabel: "WhatsApp",
      whatsappHint: "Canal rápido para preguntas iniciales y una primera introducción del caso.",
      formTitle: "Formulario de contacto",
      formDescription: "Comparte la información básica y volveremos contigo.",
      fields: {
        name: "Nombre y apellidos",
        email: "Correo electrónico",
        phone: "Teléfono",
        clientType: "Tipo de cliente",
        message: "Mensaje",
        consent: "Acepto ser contactado para responder a mi consulta."
      },
      placeholders: {
        name: "p. ej. Anna Kowalska",
        email: "anna@example.com",
        phone: "+48 000 000 000",
        message: "Describe brevemente tu caso o necesidad empresarial."
      },
      clientTypes: {
        business: "Cliente empresarial",
        individual: "Cliente individual"
      },
      submit: "Enviar mensaje",
      success: "Gracias. El formulario se ha enviado correctamente.",
      errors: {
        generic: "No se pudo enviar el formulario. Inténtalo de nuevo.",
        name: "Indica tu nombre y apellidos.",
        email: "Indica un correo electrónico válido.",
        message: "Escribe un mensaje.",
        consent: "Acepta el contacto para continuar."
      }
    },
    footer: {
      rights: "Residencia. Todos los derechos reservados.",
      languages: "Versiones de idioma"
    },
    seo: {
      title: "Residencia | Business immigration y residencia en Polonia",
      description:
        "Landing page de Residencia: apoyo para empleadores, inversores y clientes individuales en asuntos migratorios, de residencia y transfronterizos en Polonia."
    }
  }
};

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export function getDictionary(locale: string): LandingContent {
  if (!isValidLocale(locale)) {
    notFound();
  }

  return dictionaries[locale];
}
