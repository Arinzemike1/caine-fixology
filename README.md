# Caine Fixology

Website for [cainefixology.com](https://www.cainefixology.com). Customers pick what they want fixed, fill in a two-step form, and the request is saved to Turso. Resend then emails you and the customer.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Motion · Turso (libSQL) · Resend · Zod

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run db:migrate           # optional: the app also creates the table on first submit
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used in emails (logo image) and metadata. |
| `TURSO_DATABASE_URL` | `turso db show <db> --url`. For offline testing you can use `file:local.db`. |
| `TURSO_AUTH_TOKEN` | `turso db tokens create <db>`. Not needed for `file:` URLs. |
| `RESEND_API_KEY` | Resend API key with sending access. |
| `EMAIL_FROM` | Sender, e.g. `Caine Fixology <requests@cainefixology.com>`. The domain must be verified in Resend. |
| `ADMIN_EMAIL` | Where "You've got a new request" emails go. Comma-separate several addresses. |
| `REPLY_TO_EMAIL` | Optional. Where customer replies go; defaults to the first `ADMIN_EMAIL`. |

Before your domain is verified in Resend, you can test with `EMAIL_FROM="Caine Fixology <onboarding@resend.dev>"`. Resend only delivers those emails to the address on your Resend account.

## Making changes

| To change… | Edit |
| --- | --- |
| Brand colours (blue, text, section background) | `src/config/theme.ts`. Tints and shades are generated from the one blue, and the emails use it too. |
| Things customers can fix, their icons and model examples | `src/config/categories.ts` |
| Contact email, phone, location, social links, legal "last updated" date | `src/config/site.ts` |
| Landing page copy | `src/app/page.tsx` and `src/components/home/hero.tsx` |
| Form fields and validation messages | `src/components/request/request-form.tsx` and `src/lib/validation.ts` |
| Email wording and layout | `src/lib/email-templates.ts` |
| Terms & Privacy text | `content/terms.md` and `content/privacy.md` |

The logo is a traced vector of the brand logo (`src/components/logo-path.ts`), so it stays sharp at any size and takes the text colour. `public/logo-email.png` is the version used in emails.

### Legal pages

The Terms and Privacy pages are drafts. The questions in **`docs/LEGAL_QUESTIONS.md`** fill the gaps. Anything still waiting on an answer appears on the page as a yellow `[[highlight]]`, so it's easy to spot before launch.

## How a request flows

1. `/` shows "What would you like to fix today?" with a searchable, filterable grid.
2. Choosing an item opens `/fix/<item>` with that item already selected.
3. **Step 1:** first name, last name, email, phone. **Step 2:** the item (can be changed), brand & model, year (optional), a problem description, and agreement to the terms.
4. `src/app/actions/submit-request.ts` validates the form again on the server. It then saves the request to the `repair_requests` table and sends both emails. Each request gets a reference such as `CF-7K3Q9P`.
5. If the database is down but your email still goes out (or the other way round), the customer still sees a success message. The request only fails if neither worked.

A hidden honeypot field drops most spam bots.

## Database

Schema: `db/schema.sql`. To look at requests:

```bash
turso db shell <db-name> "SELECT reference, first_name, item_name, model, created_at FROM repair_requests ORDER BY created_at DESC LIMIT 20"
```

The `status` column (`new` by default) is ready for an admin view later.

## Deploying

This works on Vercel or any Node host. Add the same environment variables in your host's dashboard and set `NEXT_PUBLIC_SITE_URL` to the live domain.
