import { site } from "@/config/site";
import { theme } from "@/config/theme";

export type EmailRequest = {
  reference: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  itemName: string;
  model: string;
  year: string;
  description: string;
  submittedAt: Date;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const nl2br = (s: string) => esc(s).replace(/\r?\n/g, "<br/>");

const fmtDate = (d: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  }).format(d);

const FONT = `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`;

function layout({ preheader, body }: { preheader: string; body: string }) {
  const logoUrl = `${site.url.replace(/\/$/, "")}/logo-email.png`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="light only" />
<title>${esc(site.name)}</title>
</head>
<body style="margin:0;padding:0;background:#f4f6fb;font-family:${FONT};color:${theme.ink};">
<span style="display:none!important;opacity:0;color:transparent;height:0;width:0;overflow:hidden;">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6fb;padding:32px 12px;">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
      <tr><td style="padding:0 8px 20px;">
        <img src="${logoUrl}" width="150" alt="${esc(site.name)}" style="display:block;border:0;height:auto;width:150px;" />
      </td></tr>
      <tr><td style="background:#ffffff;border-radius:16px;border:1px solid #e6e9f2;padding:32px 28px;">
        ${body}
      </td></tr>
      <tr><td style="padding:20px 8px 0;font-size:12px;line-height:18px;color:#8a8ca3;">
        ${esc(site.name)} · ${esc(site.contact.location)}<br/>
        <a href="${site.url}" style="color:#8a8ca3;">${esc(site.url.replace(/^https?:\/\//, ""))}</a>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

function detailsTable(rows: [string, string][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:20px 0 8px;">
${rows
  .filter(([, v]) => v)
  .map(
    ([k, v]) => `<tr>
  <td style="padding:10px 0;border-top:1px solid #eef0f6;font-size:13px;color:#6b6d86;width:38%;vertical-align:top;">${esc(k)}</td>
  <td style="padding:10px 0;border-top:1px solid #eef0f6;font-size:14px;color:${theme.ink};font-weight:600;vertical-align:top;">${v}</td>
</tr>`,
  )
  .join("")}
</table>`;
}

function issueBlock(description: string) {
  return `<p style="margin:20px 0 8px;font-size:13px;color:#6b6d86;">Problem description</p>
<div style="background:#f6f8fd;border-radius:12px;padding:16px;font-size:14px;line-height:22px;color:${theme.ink};">${nl2br(description)}</div>`;
}

function badge(text: string) {
  return `<span style="display:inline-block;background:${theme.brand}14;color:${theme.brand};border-radius:999px;padding:6px 12px;font-size:12px;font-weight:700;letter-spacing:.04em;">${esc(text)}</span>`;
}

/** Email sent to you (the admin) for every new request. */
export function adminEmail(r: EmailRequest) {
  const name = `${r.firstName} ${r.lastName}`;
  const subject = `You've got a new request: ${r.itemName} (${r.reference})`;
  const html = layout({
    preheader: `${name} sent a repair request: ${r.model} (${r.itemName})`,
    body: `${badge(r.reference)}
<h1 style="margin:16px 0 6px;font-size:22px;line-height:30px;font-weight:800;color:${theme.ink};">You've got a new request</h1>
<p style="margin:0;font-size:15px;line-height:24px;color:#4a4c66;">${esc(name)} sent a repair request for <strong>${esc(r.model)}</strong> (${esc(r.itemName)}).</p>
${detailsTable([
  ["Item", esc(r.itemName)],
  ["Brand & model", esc(r.model)],
  ["Year", esc(r.year)],
  ["Customer", esc(name)],
  ["Email", `<a href="mailto:${esc(r.email)}" style="color:${theme.brand};text-decoration:none;">${esc(r.email)}</a>`],
  ["Phone", `<a href="tel:${esc(r.phone.replace(/[^\d+]/g, ""))}" style="color:${theme.brand};text-decoration:none;">${esc(r.phone)}</a>`],
  ["Submitted", esc(fmtDate(r.submittedAt))],
])}
${issueBlock(r.description)}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px;"><tr><td style="border-radius:999px;background:${theme.brand};">
  <a href="mailto:${esc(r.email)}?subject=${encodeURIComponent(`Your ${site.name} request ${r.reference}`)}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">Reply to ${esc(r.firstName)}</a>
</td></tr></table>`,
  });

  const text = [
    `You've got a new request (${r.reference})`,
    ``,
    `Item: ${r.itemName}`,
    `Brand & model: ${r.model}`,
    r.year ? `Year: ${r.year}` : "",
    `Customer: ${name}`,
    `Email: ${r.email}`,
    `Phone: ${r.phone}`,
    `Submitted: ${fmtDate(r.submittedAt)}`,
    ``,
    `Problem description:`,
    r.description,
  ]
    .filter((l) => l !== "")
    .join("\n");

  return { subject, html, text };
}

/** Confirmation sent to the customer. */
export function customerEmail(r: EmailRequest) {
  const subject = `${site.name} has received your request (${r.reference})`;
  const html = layout({
    preheader: `Thanks ${r.firstName}, we've got your repair request for ${r.model}.`,
    body: `${badge(`Reference ${r.reference}`)}
<h1 style="margin:16px 0 6px;font-size:22px;line-height:30px;font-weight:800;color:${theme.ink};">${esc(site.name)} has received your request</h1>
<p style="margin:0;font-size:15px;line-height:24px;color:#4a4c66;">Hi ${esc(r.firstName)}, thanks for reaching out. We've received your request to fix your <strong>${esc(r.model)}</strong> and one of our technicians will review it shortly.</p>
${detailsTable([
  ["Item", esc(r.itemName)],
  ["Brand & model", esc(r.model)],
  ["Year", esc(r.year)],
  ["Phone", esc(r.phone)],
])}
${issueBlock(r.description)}
<h2 style="margin:28px 0 8px;font-size:15px;font-weight:700;color:${theme.ink};">What happens next</h2>
<ol style="margin:0;padding-left:18px;font-size:14px;line-height:22px;color:#4a4c66;">
  <li style="margin-bottom:6px;">We review the details you've shared.</li>
  <li style="margin-bottom:6px;">We contact you by phone or email to confirm the next steps and the cost.</li>
  <li>We arrange the repair with you.</li>
</ol>
<p style="margin:24px 0 0;font-size:14px;line-height:22px;color:#4a4c66;">Need to add something? Just reply to this email and quote your reference <strong>${esc(r.reference)}</strong>.</p>`,
  });

  const text = [
    `${site.name} has received your request`,
    `Reference: ${r.reference}`,
    ``,
    `Hi ${r.firstName}, thanks for reaching out. We've received your request to fix your ${r.model} (${r.itemName}) and one of our technicians will review it shortly.`,
    ``,
    `Item: ${r.itemName}`,
    `Brand & model: ${r.model}`,
    r.year ? `Year: ${r.year}` : "",
    ``,
    `Problem description:`,
    r.description,
    ``,
    `What happens next:`,
    `1. We review the details you've shared.`,
    `2. We contact you by phone or email to confirm the next steps and the cost.`,
    `3. We arrange the repair with you.`,
    ``,
    `Need to add something? Reply to this email and quote your reference ${r.reference}.`,
  ].join("\n");

  return { subject, html, text };
}
