"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Search, X } from "lucide-react";
import {
  CATEGORY_GROUPS,
  searchCategories,
  type Category,
  type CategoryGroup,
} from "@/config/categories";

type Props =
  | { mode: "link"; selected?: never; onSelect?: never; autoFocus?: boolean; compact?: boolean }
  | {
      mode: "select";
      selected?: string;
      onSelect: (slug: string) => void;
      autoFocus?: boolean;
      compact?: boolean;
    };

export function CategoryPicker(props: Props) {
  const { mode, autoFocus, compact } = props;
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<CategoryGroup | "All">("All");
  const searchId = useId();

  const results = useMemo(() => {
    const found = searchCategories(query);
    return group === "All" || query ? found : found.filter((c) => c.group === group);
  }, [query, group]);

  return (
    <div>
      <div className={`flex flex-col gap-4 ${compact ? "" : "items-center"}`}>
        <label htmlFor={searchId} className="sr-only">
          Search for an item to fix
        </label>
        <div className={`relative w-full ${compact ? "" : "max-w-xl"}`}>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-muted" />
          <input
            id={searchId}
            type="search"
            value={query}
            autoFocus={autoFocus}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search phones, fridges, ACs…"
            autoComplete="off"
            className="h-14 w-full rounded-2xl border border-line bg-white pr-12 pl-12 text-[15px] text-ink shadow-soft transition-[border-color,box-shadow] outline-none placeholder:text-ink-muted focus:border-brand-300 focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--brand)_14%,transparent)] [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-3 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-brand-50 hover:text-ink"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {!query && (
          <div
            className={`-mx-5 flex max-w-full gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 ${
              compact ? "" : "sm:justify-center"
            }`}
            role="tablist"
            aria-label="Filter by type"
          >
            {(["All", ...CATEGORY_GROUPS] as const).map((g) => {
              const active = group === g;
              return (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setGroup(g)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    active ? "text-white" : "text-ink-soft hover:bg-brand-50 hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`chip-${mode}`}
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    />
                  )}
                  <span className="relative">{g}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <motion.ul
        layout
        className={`mt-8 grid gap-3 ${
          compact
            ? "grid-cols-2 sm:grid-cols-3"
            : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        }`}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {results.map((c, i) => (
            <motion.li
              key={c.slug}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, delay: Math.min(i * 0.015, 0.2), ease: [0.22, 1, 0.36, 1] }}
            >
              {mode === "link" ? (
                <Link href={`/fix/${c.slug}`} className={tileClass(false)}>
                  <TileContent category={c} />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => props.onSelect(c.slug)}
                  className={tileClass(props.selected === c.slug)}
                  aria-pressed={props.selected === c.slug}
                >
                  <TileContent category={c} selected={props.selected === c.slug} />
                </button>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {results.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-surface px-6 py-10 text-center">
          <p className="font-medium text-ink">We couldn&apos;t find “{query}”.</p>
          <p className="mt-1 text-sm text-ink-soft">Choose “Something else” and tell us what it is.</p>
          {mode === "link" ? (
            <Link
              href="/fix/other"
              className="mt-4 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Something else
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => props.onSelect("other")}
              className="mt-4 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Something else
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function tileClass(selected: boolean) {
  return `group relative flex h-full w-full flex-col items-start gap-4 rounded-2xl border bg-white p-4 text-left transition-all duration-300 sm:p-5 ${
    selected
      ? "border-brand shadow-lift ring-4 ring-brand/10"
      : "border-line hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift"
  }`;
}

function TileContent({ category, selected = false }: { category: Category; selected?: boolean }) {
  const Icon = category.icon;
  return (
    <>
      <span
        className={`inline-flex size-11 items-center justify-center rounded-xl transition-colors duration-300 ${
          selected ? "bg-brand text-white" : "bg-brand-50 text-brand group-hover:bg-brand group-hover:text-white"
        }`}
      >
        <Icon className="size-[22px]" strokeWidth={1.75} />
      </span>
      <span className="text-[14px] leading-snug font-semibold text-ink sm:text-[15px]">{category.name}</span>
      <span
        className={`absolute top-4 right-4 inline-flex size-6 items-center justify-center rounded-full transition-all duration-300 ${
          selected
            ? "bg-brand text-white opacity-100"
            : "translate-x-[-4px] text-brand opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
        }`}
      >
        {selected ? <Check className="size-3.5" strokeWidth={3} /> : <ArrowUpRight className="size-4" />}
      </span>
    </>
  );
}

