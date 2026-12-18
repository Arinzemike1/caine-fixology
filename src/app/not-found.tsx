import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-28 text-center sm:py-36">
      <p className="text-sm font-semibold text-brand">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">This page needs fixing</h1>
      <p className="mt-4 text-base leading-7 text-ink-soft">
        We couldn&apos;t find what you were looking for. Let&apos;s get you back on track.
      </p>
      <Link
        href="/#services"
        className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600"
      >
        See what we can fix <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
