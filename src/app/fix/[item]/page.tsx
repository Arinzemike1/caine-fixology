import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CATEGORIES, getCategory } from "@/config/categories";
import { RequestFlow } from "@/components/request/request-form";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ item: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/fix/[item]">): Promise<Metadata> {
  const { item } = await params;
  const category = getCategory(item);
  if (!category) return { title: "Request a repair" };
  return {
    title: `${category.name} repair`,
    description: `Request a ${category.name.toLowerCase()} repair from Caine Fixology. Tell us what's wrong and we'll get back to you.`,
  };
}

export default function FixPage({ params }: PageProps<"/fix/[item]">) {
  return (
    <section className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-brand-50 to-white" />
      <div className="mx-auto max-w-6xl px-5 pt-8 pb-24 sm:px-8 sm:pt-12">
        <Suspense fallback={<FormSkeleton />}>
          <Content params={params} />
        </Suspense>
      </div>
    </section>
  );
}

async function Content({ params }: Pick<PageProps<"/fix/[item]">, "params">) {
  const { item } = await params;
  if (!getCategory(item)) notFound();
  return <RequestFlow initialItem={item} />;
}

function FormSkeleton() {
  return (
    <div className="grid animate-pulse gap-10 lg:grid-cols-[340px_1fr] lg:gap-14">
      <div className="space-y-4">
        <div className="h-4 w-24 rounded bg-brand-100" />
        <div className="h-14 w-56 rounded-2xl bg-brand-100" />
        <div className="h-16 rounded-xl bg-brand-50" />
      </div>
      <div className="h-[520px] rounded-3xl border border-line bg-white" />
    </div>
  );
}
