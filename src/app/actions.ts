"use server";

import { parseContactForm, type ContactFormState, validateContactForm } from "@/lib/contact";

const initialState: ContactFormState = {
  status: "idle"
};

export async function submitContactForm(
  _previousState: ContactFormState = initialState,
  formData: FormData
): Promise<ContactFormState> {
  void _previousState;

  const values = parseContactForm(formData);
  const result = validateContactForm(values);

  if (result.status === "error") {
    return result;
  }

  await new Promise((resolve) => setTimeout(resolve, 200));

  return result;
}

export { initialState as contactFormInitialState };
