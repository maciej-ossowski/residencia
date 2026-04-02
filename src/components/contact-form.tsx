"use client";

import { useActionState } from "react";

import { submitContactForm, contactFormInitialState } from "@/app/actions";
import type { LandingContent, Locale } from "@/types/content";

type ContactFormProps = {
  content: LandingContent["contact"];
  locale: Locale;
};

export function ContactForm({ content, locale }: ContactFormProps) {
  const [state, formAction, isPending] = useActionState(submitContactForm, contactFormInitialState);

  return (
    <form action={formAction} className="contact-form" noValidate>
      <input type="hidden" name="locale" value={locale} />

      <div className="field-group">
        <label htmlFor="name">{content.fields.name}</label>
        <input id="name" name="name" type="text" placeholder={content.placeholders.name} />
        {state.fieldErrors?.name ? <p className="field-error">{state.fieldErrors.name}</p> : null}
      </div>

      <div className="field-row">
        <div className="field-group">
          <label htmlFor="email">{content.fields.email}</label>
          <input id="email" name="email" type="email" placeholder={content.placeholders.email} />
          {state.fieldErrors?.email ? <p className="field-error">{state.fieldErrors.email}</p> : null}
        </div>

        <div className="field-group">
          <label htmlFor="phone">{content.fields.phone}</label>
          <input id="phone" name="phone" type="tel" placeholder={content.placeholders.phone} />
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="clientType">{content.fields.clientType}</label>
        <select id="clientType" name="clientType" defaultValue="individual">
          <option value="individual">{content.clientTypes.individual}</option>
          <option value="business">{content.clientTypes.business}</option>
        </select>
      </div>

      <div className="field-group">
        <label htmlFor="message">{content.fields.message}</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder={content.placeholders.message}
        />
        {state.fieldErrors?.message ? <p className="field-error">{state.fieldErrors.message}</p> : null}
      </div>

      <div className="field-group field-checkbox">
        <label htmlFor="consent">
          <input id="consent" name="consent" type="checkbox" />
          <span>{content.fields.consent}</span>
        </label>
        {state.fieldErrors?.consent ? <p className="field-error">{state.fieldErrors.consent}</p> : null}
      </div>

      <button type="submit" className="button button-primary" disabled={isPending}>
        {isPending ? `${content.submit}...` : content.submit}
      </button>

      <p
        className={state.status === "success" ? "form-message is-success" : "form-message is-error"}
        aria-live="polite"
      >
        {state.message}
      </p>
    </form>
  );
}

