import { model, models, Schema } from "mongoose";

import type { ContactFormValues } from "../types/contact.types";

const contactSchema = new Schema<ContactFormValues>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

export const ContactModel = models.Contact ?? model<ContactFormValues>("Contact", contactSchema);

export default ContactModel;
