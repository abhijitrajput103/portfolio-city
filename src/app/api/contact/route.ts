import { NextResponse } from "next/server";

import { submitContactMessage } from "../../../features/contact/services/contact.service";
import { isContactFormValues } from "../../../features/contact/validations/contact.validation";

export async function POST(request: Request) {
  const body: unknown = await request.json();

  if (!isContactFormValues(body)) {
    return NextResponse.json({ message: "Invalid contact payload." }, { status: 400 });
  }

  const result = await submitContactMessage(body);
  return NextResponse.json(result, { status: 202 });
}
