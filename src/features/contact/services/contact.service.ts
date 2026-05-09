import type { ContactFormValues } from "../types/contact.types";

export async function submitContactMessage(values: ContactFormValues) {
  return {
    acknowledged: true,
    message: `Thanks ${values.name}, your message has been queued.`,
  };
}
