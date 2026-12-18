import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./logo";
import { site } from "@/config/site";
import { CATEGORIES } from "@/config/categories";

const POPULAR = ["phones", "laptops", "tvs", "air-conditioners", "fridges", "washing-machines"];

export function SiteFooter() {
  const phones = [site.contact.phone, site.contact.secondaryPhone].filter(Boolean);
  const popular = POPULAR.map((slug) => CATEGORIES.find((c) => c.slug === slug)!).filter(Boolean);

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Link href="/" aria-label="Caine Fixology home" className="inline-block text-ink">
            <Logo className="h-9 w-auto" />
          </Link>
          <p className="mt-4 text-sm leading-6 text-ink-soft">{site.description}</p>
        </div>

        <FooterColumn title="Popular repairs">
          {popular.map((c) => (
            <FooterLink key={c.slug} href={`/fix/${c.slug}`}>
              {c.name}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Company">
          <FooterLink href="/#how-it-works">How it works</FooterLink>
          <FooterLink href="/#why-us">Why Caine</FooterLink>
          <FooterLink href="/terms">Terms &amp; Conditions</FooterLink>
          <FooterLink href="/privacy">Privacy Policy</FooterLink>
        </FooterColumn>

        <FooterColumn title="Get in touch">
          <li>
            <a href={`mailto:${site.contact.email}`} className="flex items-center gap-2 text-sm text-ink-soft hover:text-brand">
              <Mail className="size-4 shrink-0" /> {site.contact.email}
            </a>
          </li>
          {phones.map((phone) => (
            <li key={phone}>
              <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 text-sm text-ink-soft hover:text-brand">
                <Phone className="size-4 shrink-0" /> {phone}
              </a>
            </li>
          ))}
          <li className="flex items-center gap-2 text-sm text-ink-soft">
            <MapPin className="size-4 shrink-0" /> {site.contact.location}
          </li>
        </FooterColumn>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © <CopyrightYear /> {site.legal.companyName}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/terms" className="hover:text-ink">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">{title}</h3>
      <ul className="mt-4 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-ink-soft transition-colors hover:text-brand">
        {children}
      </Link>
    </li>
  );
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
