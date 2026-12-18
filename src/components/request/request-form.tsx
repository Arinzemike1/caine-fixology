"use client";

import Link from "next/link";
import { startTransition, useActionState, useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, LoaderCircle, Lock, PenLine } from "lucide-react";
import { getCategory } from "@/config/categories";
import { site } from "@/config/site";
import { submitRequest, type SubmitState } from "@/app/actions/submit-request";
import {
  PERSONAL_FIELDS,
  personalSchema,
  requestSchema,
  toFieldErrors,
  type FieldErrors,
  type FieldName,
} from "@/lib/validation";
import { TextAreaField, TextField } from "./field";
import { ItemPickerDialog } from "./item-picker-dialog";

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  model: string;
  year: string;
  description: string;
  agree: boolean;
};

const EMPTY: Values = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  model: "",
  year: "",
  description: "",
  agree: false,
};

const STEPS = ["Your details", "Repair details"] as const;
const ease = [0.22, 1, 0.36, 1] as const;

/** Wraps the form so it can be fully reset after a successful submission. */
export function RequestFlow({ initialItem }: { initialItem: string }) {
  const [run, setRun] = useState(0);
  return <RequestForm key={run} initialItem={initialItem} onReset={() => setRun((n) => n + 1)} />;
}

function RequestForm({ initialItem, onReset }: { initialItem: string; onReset: () => void }) {
  const [item, setItem] = useState(initialItem);
  const [step, setStep] = useState<1 | 2>(1);
  const [direction, setDirection] = useState(1);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pickerOpen, setPickerOpen] = useState(false);
  const [state, formAction, pending] = useActionState<SubmitState, FormData>(submitRequest, { status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const category = getCategory(item) ?? getCategory("other")!;
  const Icon = category.icon;

  // Server-side validation errors come back here.
  useEffect(() => {
    if (state.status !== "error" || !state.fieldErrors) return;
    setErrors(state.fieldErrors);
    const personalError = PERSONAL_FIELDS.some((f) => state.fieldErrors?.[f]);
    if (personalError) goTo(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  useEffect(() => {
    if (state.status === "success") topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [state.status]);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key as FieldName]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  function goTo(next: 1 | 2) {
    setDirection(next > step ? 1 : -1);
    setStep(next);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function focusFirstError(errs: FieldErrors) {
    const first = Object.keys(errs)[0];
    if (first) requestAnimationFrame(() => document.getElementById(first)?.focus());
  }

  function continueToDetails() {
    const result = personalSchema.safeParse(values);
    if (!result.success) {
      const errs = toFieldErrors(result.error);
      setErrors(errs);
      focusFirstError(errs);
      return;
    }
    setErrors({});
    goTo(2);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step === 1) return continueToDetails();

    const result = requestSchema.safeParse({ ...values, item, agree: values.agree ? "on" : "" });
    if (!result.success) {
      const errs = toFieldErrors(result.error);
      setErrors(errs);
      if (PERSONAL_FIELDS.some((f) => errs[f])) goTo(1);
      focusFirstError(errs);
      return;
    }
    const fd = new FormData(e.currentTarget);
    startTransition(() => formAction(fd));
  }

  const changeItem = useCallback((slug: string) => {
    setItem(slug);
    // Keep the address bar in sync so a refresh keeps the choice.
    window.history.replaceState(null, "", `/fix/${slug}`);
  }, []);
  const closePicker = useCallback(() => setPickerOpen(false), []);

  if (state.status === "success") {
    return (
      <div ref={topRef} className="scroll-mt-24">
        <SuccessView
          reference={state.reference}
          email={state.email || values.email}
          firstName={state.firstName}
          itemName={category.name}
          onLeave={onReset}
        />
      </div>
    );
  }

  return (
    <div ref={topRef} className="grid scroll-mt-24 gap-10 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-14">
      {/* Left column */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <Link
          href="/#services"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-brand"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
          All repairs
        </Link>

        <div className="mt-6 flex items-center gap-4">
          <motion.span
            key={category.slug}
            initial={{ scale: 0.8, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_12px_28px_-12px_var(--brand)]"
          >
            <Icon className="size-7" strokeWidth={1.75} />
          </motion.span>
          <div>
            <p className="text-sm font-medium text-ink-muted">Repair request</p>
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[28px]">{category.name}</h1>
          </div>
        </div>

        <p className="mt-5 text-[15px] leading-7 text-ink-soft">
          Tell us a little about yourself and what&apos;s wrong. It takes about two minutes.
        </p>

        <ol className="mt-8 hidden space-y-1 lg:block">
          {STEPS.map((label, i) => {
            const n = (i + 1) as 1 | 2;
            const done = step > n;
            const active = step === n;
            return (
              <li key={label} className="flex items-center gap-3 py-2">
                <span
                  className={`inline-flex size-8 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-300 ${
                    done ? "bg-brand text-white" : active ? "bg-brand-100 text-brand ring-2 ring-brand" : "bg-surface text-ink-muted ring-1 ring-line"
                  }`}
                >
                  {done ? <Check className="size-4" strokeWidth={3} /> : n}
                </span>
                <span className={`text-sm font-medium ${active || done ? "text-ink" : "text-ink-muted"}`}>{label}</span>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 hidden items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-[13px] leading-5 text-ink-soft lg:flex">
          <Lock className="mt-0.5 size-4 shrink-0 text-brand" />
          <p>
            Your details are only used to handle this repair. See our{" "}
            <Link href="/privacy" className="font-medium text-brand hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </aside>

      {/* Form card */}
      <div className="rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-[13px] font-medium">
            <span className="text-brand">
              Step {step} of {STEPS.length}
            </span>
            <span className="text-ink-muted">{STEPS[step - 1]}</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-brand-50">
            <motion.div
              className="h-full rounded-full bg-brand"
              initial={false}
              animate={{ width: step === 1 ? "50%" : "100%" }}
              transition={{ duration: 0.5, ease }}
            />
          </div>
        </div>

        <form ref={formRef} onSubmit={onSubmit} noValidate>
          {/* Honeypot */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>
          <input type="hidden" name="item" value={item} />
          <input type="hidden" name="agree" value={values.agree ? "on" : ""} />

          {/* Padding + negative margin keeps focus rings from being clipped by overflow-hidden */}
          <div className="relative -m-2 overflow-hidden p-2">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              {/* Both steps stay in the form so every value is submitted. */}
              <motion.div
                key={step}
                custom={direction}
                initial={{ opacity: 0, x: direction * 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -32 }}
                transition={{ duration: 0.35, ease }}
              >
                {step === 1 ? (
                  <fieldset className="space-y-5">
                    <legend className="mb-6">
                      <span className="block text-xl font-bold tracking-tight text-ink">Your details</span>
                      <span className="mt-1 block text-sm text-ink-soft">So we know who to contact about this repair.</span>
                    </legend>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField
                        id="firstName"
                        label="First name"
                        autoComplete="given-name"
                        value={values.firstName}
                        onChange={(e) => set("firstName", e.target.value)}
                        error={errors.firstName}
                        placeholder="Ada"
                      />
                      <TextField
                        id="lastName"
                        label="Last name"
                        autoComplete="family-name"
                        value={values.lastName}
                        onChange={(e) => set("lastName", e.target.value)}
                        error={errors.lastName}
                        placeholder="Okafor"
                      />
                    </div>
                    <TextField
                      id="email"
                      type="email"
                      label="Email address"
                      autoComplete="email"
                      inputMode="email"
                      value={values.email}
                      onChange={(e) => set("email", e.target.value)}
                      error={errors.email}
                      placeholder="you@example.com"
                      hint="We'll send your confirmation here."
                    />
                    <TextField
                      id="phone"
                      type="tel"
                      label="Phone number"
                      autoComplete="tel"
                      inputMode="tel"
                      value={values.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      error={errors.phone}
                      placeholder="0803 123 4567"
                    />
                  </fieldset>
                ) : (
                  <fieldset className="space-y-6">
                    <legend className="mb-6">
                      <span className="block text-xl font-bold tracking-tight text-ink">Repair details</span>
                      <span className="mt-1 block text-sm text-ink-soft">The more you tell us, the quicker we can help.</span>
                    </legend>

                    <div>
                      <p className="mb-2 text-sm font-semibold text-ink">What needs fixing</p>
                      <div className="flex items-center gap-4 rounded-2xl border border-brand-200 bg-brand-50/60 p-3 pr-3 sm:p-4">
                        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-soft">
                          <Icon className="size-[22px]" strokeWidth={1.75} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-semibold text-ink">{category.name}</span>
                          <span className="block text-[13px] text-ink-soft">{category.group}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setPickerOpen(true)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white px-4 py-2 text-[13px] font-semibold text-brand transition-colors hover:border-brand hover:bg-brand hover:text-white"
                        >
                          <PenLine className="size-3.5" />
                          Change
                        </button>
                      </div>
                      {errors.item && <p className="mt-2 text-[13px] font-medium text-red-600">{errors.item}</p>}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-[1fr_180px]">
                      <TextField
                        id="model"
                        label="Brand & model"
                        value={values.model}
                        onChange={(e) => set("model", e.target.value)}
                        error={errors.model}
                        placeholder={`e.g. ${category.modelExample.split(",")[0]}`}
                        autoComplete="off"
                      />
                      <TextField
                        id="year"
                        label="Year"
                        optional
                        value={values.year}
                        onChange={(e) => set("year", e.target.value)}
                        error={errors.year}
                        placeholder="e.g. 2021"
                        autoComplete="off"
                      />
                    </div>

                    <TextAreaField
                      id="description"
                      label="Describe the problem"
                      value={values.description}
                      onChange={(e) => set("description", e.target.value)}
                      error={errors.description}
                      maxLength={2000}
                      placeholder="What's happening? When did it start? Has it been dropped, exposed to water, or repaired before?"
                      aside={
                        <span className={`text-xs tabular-nums ${values.description.length > 1900 ? "text-red-600" : "text-ink-muted"}`}>
                          {values.description.length}/2000
                        </span>
                      }
                    />

                    <div>
                      <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-ink-soft">
                        <input
                          id="agree"
                          type="checkbox"
                          checked={values.agree}
                          onChange={(e) => set("agree", e.target.checked)}
                          className="mt-1 size-4 shrink-0 cursor-pointer rounded border-line accent-[var(--brand)]"
                        />
                        <span>
                          I agree to the{" "}
                          <Link href="/terms" target="_blank" className="font-medium text-brand hover:underline">
                            Terms &amp; Conditions
                          </Link>{" "}
                          and{" "}
                          <Link href="/privacy" target="_blank" className="font-medium text-brand hover:underline">
                            Privacy Policy
                          </Link>
                          .
                        </span>
                      </label>
                      {errors.agree && <p className="mt-2 text-[13px] font-medium text-red-600">{errors.agree}</p>}
                    </div>
                  </fieldset>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Keep step 1 values in the form while step 2 is showing */}
          {step === 2 &&
            (["firstName", "lastName", "email", "phone"] as const).map((k) => (
              <input key={k} type="hidden" name={k} value={values[k]} />
            ))}

          {state.status === "error" && !state.fieldErrors && (
            <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {state.message}
            </p>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            {step === 2 ? (
              <button
                type="button"
                onClick={() => goTo(1)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold text-ink-soft transition-colors hover:bg-brand-50 hover:text-ink"
              >
                <ArrowLeft className="size-4" /> Back
              </button>
            ) : (
              <span className="hidden sm:block" />
            )}

            <button
              type="submit"
              disabled={pending}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_var(--brand)] transition-all hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {pending ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" /> Sending request…
                </>
              ) : step === 1 ? (
                <>
                  Continue <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </>
              ) : (
                <>
                  Submit request <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <ItemPickerDialog open={pickerOpen} selected={item} onClose={closePicker} onSelect={changeItem} />
    </div>
  );
}

function SuccessView({
  reference,
  email,
  firstName,
  itemName,
  onLeave,
}: {
  reference: string;
  email: string;
  firstName: string;
  itemName: string;
  onLeave: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease }}
      className="mx-auto max-w-xl rounded-3xl border border-line bg-white px-6 py-12 text-center shadow-soft sm:px-12"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
        className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand text-white shadow-[0_16px_36px_-12px_var(--brand)]"
      >
        <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
          />
        </svg>
      </motion.div>

      <h1 className="mt-7 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
        {firstName ? `Thanks, ${firstName}!` : "Thank you!"} We&apos;ve got your request.
      </h1>
      <p className="mx-auto mt-3 max-w-md text-[15px] leading-7 text-ink-soft">
        {site.name} has received your repair request ({itemName}).
        {email ? (
          <>
            {" "}
            A confirmation is on its way to <span className="font-semibold text-ink">{email}</span>.
          </>
        ) : null}
      </p>

      <div className="mx-auto mt-8 inline-flex flex-col items-center rounded-2xl border border-dashed border-brand-300 bg-brand-50 px-8 py-4">
        <span className="text-xs font-semibold tracking-[0.14em] text-ink-muted uppercase">Your reference</span>
        <span className="mt-1 font-mono text-xl font-bold tracking-wider text-brand">{reference}</span>
      </div>

      <p className="mx-auto mt-8 max-w-sm text-sm leading-6 text-ink-soft">
        A technician will review the details and contact you about the next steps.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/#services"
          onClick={onLeave}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600"
        >
          Fix something else
        </Link>
        <Link
          href="/"
          onClick={onLeave}
          className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-ink-soft hover:bg-brand-50 hover:text-ink"
        >
          Back to home
        </Link>
      </div>
    </motion.div>
  );
}
