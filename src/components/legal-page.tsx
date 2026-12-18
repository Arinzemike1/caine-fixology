import { readFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";
import { cacheLife } from "next/cache";
import { site } from "@/config/site";

/** Reads a markdown file from /content and fills in {{placeholders}} from site config. */
async function renderMarkdown(file: string) {
  "use cache";
  cacheLife("max");
  const raw = await readFile(path.join(process.cwd(), "content", file), "utf8");
  const filled = raw
    .replaceAll("{{companyName}}", site.legal.companyName)
    .replaceAll("{{siteName}}", site.name)
    .replaceAll("{{siteUrl}}", site.url)
    .replaceAll("{{email}}", site.contact.email)
    .replaceAll("{{phones}}", [site.contact.phone, site.contact.secondaryPhone].filter(Boolean).join(" or "))
    .replaceAll("{{phone}}", site.contact.phone)
    .replaceAll("{{secondaryPhone}}", site.contact.secondaryPhone)
    .replaceAll("{{location}}", site.contact.location)
    .replaceAll("{{lastUpdated}}", site.legal.lastUpdated)
    // [[Something to confirm]] → highlighted so unanswered bits stand out.
    .replace(/\[\[(.+?)\]\]/g, "<mark>$1</mark>");
  return marked.parse(filled, { async: false });
}

export async function LegalPage({ title, intro, file }: { title: string; intro: string; file: string }) {
  const html = await renderMarkdown(file);
  return (
    <div>
      <div className="border-b border-line bg-surface">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-sm font-semibold text-brand">Legal</p>
          <h1 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-ink-soft">{intro}</p>
          <p className="mt-6 text-sm text-ink-muted">Last updated: {site.legal.lastUpdated}</p>
        </div>
      </div>
      <article
        className="prose-legal mx-auto max-w-3xl px-5 pt-4 pb-24 sm:px-8"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
