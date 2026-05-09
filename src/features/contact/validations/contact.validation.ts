import type { ContactFormValues } from "../types/contact.types";

export function isContactFormValues(value: unknown): value is ContactFormValues {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    "email" in value &&
    "message" in value
  );
}
