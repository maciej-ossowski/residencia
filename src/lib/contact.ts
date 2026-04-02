import type { ClientType, Locale } from "@/types/content";
import { getDictionary } from "@/lib/i18n";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message" | "consent", string>>;
};

export type ContactFormData = {
  name: string;
  email: string;
  phone?: string;
  clientType: ClientType;
  message: string;
  consent: boolean;
  locale: Locale;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseContactForm(formData: FormData): ContactFormData {
  return {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    clientType:
      formData.get("clientType") === "business" ? "business" : "individual",
    message: String(formData.get("message") ?? "").trim(),
    consent: formData.get("consent") === "on",
    locale: (String(formData.get("locale") ?? "pl") as Locale)
  };
}

export function validateContactForm(values: ContactFormData): ContactFormState {
  const copy = getDictionary(values.locale).contact.errors;
  const fieldErrors: ContactFormState["fieldErrors"] = {};

  if (!values.name) {
    fieldErrors.name = copy.name;
  }

  if (!emailPattern.test(values.email)) {
    fieldErrors.email = copy.email;
  }

  if (!values.message) {
    fieldErrors.message = copy.message;
  }

  if (!values.consent) {
    fieldErrors.consent = copy.consent;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: copy.generic,
      fieldErrors
    };
  }

  return {
    status: "success",
    message: getDictionary(values.locale).contact.success
  };
}

