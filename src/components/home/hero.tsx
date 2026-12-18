"use client";

import { motion } from "motion/react";
import { CategoryPicker } from "@/components/category-picker";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ count }: { count: number }) {
  return (
    <section id="services" className="relative scroll-mt-16 overflow-hidden">
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <motion.div
          className="absolute top-[-180px] left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand/15 blur-[110px]"
          animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.05, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20 lg:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 py-1.5 pr-4 pl-2 text-[13px] font-medium text-ink-soft shadow-soft backdrop-blur"
          >
            <span className="relative flex size-5 items-center justify-center rounded-full bg-brand-100">
              <span className="absolute inline-flex size-2 animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-brand" />
            </span>
            Repairs for {count}+ kinds of devices &amp; appliances
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-6 text-[40px] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance text-ink sm:text-6xl lg:text-[68px]"
          >
            What would you like to{" "}
            <span className="relative inline-block text-brand">
              fix
              <motion.svg
                viewBox="0 0 120 16"
                preserveAspectRatio="none"
                aria-hidden
                className="absolute -bottom-2 left-0 h-3 w-full sm:-bottom-3 sm:h-4"
              >
                <motion.path
                  d="M3 11 C 30 3, 70 3, 117 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="opacity-30"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.6, ease }}
                />
              </motion.svg>
            </span>{" "}
            today?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mx-auto mt-6 max-w-xl text-base leading-7 text-pretty text-ink-soft sm:text-lg"
          >
            Pick the item, tell us what&apos;s wrong, and a Caine technician will get back to you with the next
            steps.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.26, ease }}
          className="mt-10"
        >
          <CategoryPicker mode="link" />
        </motion.div>
      </div>
    </section>
  );
}
