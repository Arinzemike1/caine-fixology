"use server";

import { randomBytes, randomUUID } from "node:crypto";
import { getCategory } from "@/config/categories";
import { isDatabaseConfigured, saveRepairRequest } from "@/lib/db";
import { isEmailConfigured, sendRequestEmails } from "@/lib/email";
import { requestSchema, toFieldErrors, type FieldErrors } from "@/lib/validation";

export type SubmitState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: FieldErrors }
  | { status: "success"; reference: string; email: string; firstName: string };

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I

function makeReference() {
  const bytes = randomBytes(6);
  let out = "";
  for (const b of bytes) out += ALPHABET[b % ALPHABET.length];
  return `CF-${out}`;
}

export async function submitRequest(_prev: SubmitState, formData: FormData): Promise<SubmitState> {
  // Honeypot: real people never see or fill this field.
  if (String(formData.get("company") ?? "").length > 0) {
    return { status: "success", reference: makeReference(), email: "", firstName: "" };
  }

  const parsed = requestSchema.safeParse({
    firstName: formData.get("firstName") ?? "",
    lastName: formData.get("lastName") ?? "",
    email: formData.get("email") ?? "",
    phone: formData.get("phone") ?? "",
    item: formData.get("item") ?? "",
    model: formData.get("model") ?? "",
    year: formData.get("year") ?? "",
    description: formData.get("description") ?? "",
    agree: formData.get("agree") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: toFieldErrors(parsed.error),
    };
  }

  const data = parsed.data;
  const category = getCategory(data.item)!;
  const reference = makeReference();
  const submittedAt = new Date();

  const record = {
    id: randomUUID(),
    reference,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,
    itemSlug: category.slug,
    itemName: category.name,
    model: data.model,
    year: data.year,
    description: data.description,
  };

  let saved = false;
  if (isDatabaseConfigured()) {
    try {
      await saveRepairRequest(record);
      saved = true;
    } catch (err) {
      console.error("[submit-request] could not save to database", err);
    }
  } else {
    console.warn("[submit-request] TURSO_DATABASE_URL is not set — request not saved", { reference });
  }

  let adminNotified = false;
  if (isEmailConfigured()) {
    const result = await sendRequestEmails({ ...record, submittedAt });
    adminNotified = result.admin;
  } else {
    console.warn("[submit-request] Resend env vars are not set — no emails sent", { reference });
  }

  // As long as the request reached you one way or another, treat it as received.
  const devMode = process.env.NODE_ENV !== "production";
  if (!saved && !adminNotified && !devMode) {
    return {
      status: "error",
      message: "We couldn't send your request just now. Please try again in a moment.",
    };
  }

  return { status: "success", reference, email: data.email, firstName: data.firstName };
}
