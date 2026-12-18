import "server-only";
import { Resend } from "resend";
import { adminEmail, customerEmail, type EmailRequest } from "./email-templates";

let resend: Resend | null = null;

export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM && process.env.ADMIN_EMAIL);
}

function getResend() {
  if (!resend) resend = new Resend(process.env.RESEND_API_KEY);
  return resend;
}

function adminRecipients() {
  return (process.env.ADMIN_EMAIL ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Sends the "new request" email to you and the confirmation to the customer.
 * Returns whether each one went out so the caller can decide what to do.
 */
export async function sendRequestEmails(r: EmailRequest) {
  const client = getResend();
  const from = process.env.EMAIL_FROM!;
  const admin = adminRecipients();
  const toAdmin = adminEmail(r);
  const toCustomer = customerEmail(r);

  const [adminResult, customerResult] = await Promise.allSettled([
    client.emails.send({
      from,
      to: admin,
      replyTo: r.email,
      subject: toAdmin.subject,
      html: toAdmin.html,
      text: toAdmin.text,
      tags: [{ name: "type", value: "admin_new_request" }],
    }),
    client.emails.send({
      from,
      to: [r.email],
      replyTo: process.env.REPLY_TO_EMAIL || admin[0],
      subject: toCustomer.subject,
      html: toCustomer.html,
      text: toCustomer.text,
      tags: [{ name: "type", value: "customer_confirmation" }],
    }),
  ]);

  const ok = (res: PromiseSettledResult<Awaited<ReturnType<typeof client.emails.send>>>, label: string) => {
    if (res.status === "rejected") {
      console.error(`[email] ${label} failed`, res.reason);
      return false;
    }
    if (res.value.error) {
      console.error(`[email] ${label} failed`, res.value.error);
      return false;
    }
    return true;
  };

  return {
    admin: ok(adminResult, "admin notification"),
    customer: ok(customerResult, "customer confirmation"),
  };
}
