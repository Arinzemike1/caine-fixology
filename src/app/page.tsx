import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardList,
  Layers,
  Mail,
  MessageSquareText,
  ReceiptText,
  Wrench,
} from "lucide-react";
import { Hero } from "@/components/home/hero";
import { Reveal } from "@/components/reveal";
import { CATEGORIES } from "@/config/categories";

const STEPS = [
  {
    icon: Layers,
    title: "Choose what needs fixing",
    body: "Phones, laptops, ACs, fridges, generators and more. Just pick the item.",
  },
  {
    icon: MessageSquareText,
    title: "Tell us what's wrong",
    body: "Share the brand, model and what's happening. The more detail, the faster we can help.",
  },
  {
    icon: Wrench,
    title: "We get it working again",
    body: "We review your request, reach out with next steps and arrange the repair with you.",
  },
];

const REASONS = [
  {
    icon: BadgeCheck,
    title: "Skilled technicians",
    body: "Each repair is handled by a technician who knows that kind of device.",
  },
  {
    icon: ReceiptText,
    title: "Clear pricing",
    body: "You'll know what the repair involves and what it costs before any work starts.",
  },
  {
    icon: Mail,
    title: "You're kept in the loop",
    body: "You get a reference number and email updates, so you always know where things stand.",
  },
  {
    icon: ClipboardList,
    title: "One place for everything",
    body: "From your phone to your freezer, one simple request form for every repair at home.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero count={CATEGORIES.length - 1} />

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-16 border-y border-line bg-surface"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-brand">How it works</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-balance text-ink sm:text-[42px] sm:leading-[1.1]">
              From broken to fixed in three simple steps
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1} className="h-full">
                <div className="group relative h-full rounded-3xl border border-line bg-white p-7 transition-shadow duration-300 hover:shadow-soft">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <step.icon className="size-6" strokeWidth={1.75} />
                    </span>
                    <span className="text-5xl font-extrabold tracking-tighter text-brand-100 tabular-nums">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-6 text-ink-soft">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section id="why-us" className="scroll-mt-16">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="text-sm font-semibold text-brand">
              Why Caine Fixology
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-balance text-ink sm:text-[42px] sm:leading-[1.1]">
              Repairs without the guesswork
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-ink-soft">
              No more hunting for someone who &quot;knows about these
              things&quot;. Tell us what&apos;s broken once and we take it from
              there.
            </p>
            <Link
              href="/#services"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-10px_var(--brand)] transition-all hover:bg-brand-600"
            >
              Start a repair request
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {REASONS.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08}>
                <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand">
                  <r.icon className="size-5.5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink">
                  {r.title}
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-ink-soft">
                  {r.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-28">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-4xl bg-brand px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="absolute inset-0 opacity-25 [background:radial-gradient(600px_circle_at_15%_0%,white,transparent_55%),radial-gradient(500px_circle_at_100%_100%,white,transparent_50%)]"
          />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-balance text-white sm:text-5xl">
              Something broken? Let&apos;s fix it.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-white/80">
              It takes about two minutes to send a request. We&apos;ll take it
              from there.
            </p>
            <Link
              href="/#services"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-700 shadow-lg shadow-black/10 transition-transform hover:-translate-y-0.5"
            >
              Choose what to fix
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
