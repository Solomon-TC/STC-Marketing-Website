"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { submitContact } from "./actions";
import {
  BackButton,
  Field,
  INPUT,
  OptionButton,
  PrimaryButton,
  StepProgress,
  SuccessCheck,
  slide,
} from "@/components/StepForm";
import { SITE } from "@/lib/site";

type Step =
  | { kind: "single"; id: "interest"; title: string; subtitle?: string; options: string[] }
  | { kind: "message"; id: "message"; title: string; subtitle?: string; placeholder: string }
  | { kind: "contact"; id: "contact"; title: string; subtitle?: string };

const STEPS: Step[] = [
  {
    kind: "single",
    id: "interest",
    title: "What can we help you with?",
    options: ["A new website", "My current website", "The Spotlights (direct mail)", "Something else"],
  },
  {
    kind: "message",
    id: "message",
    title: "Tell us about your project.",
    subtitle: "A few sentences is plenty. What you do, what you need, and when you need it.",
    placeholder: "e.g. We're a roofing company in Denver and want a site that brings in more estimate requests.",
  },
  {
    kind: "contact",
    id: "contact",
    title: "Where should we reach you?",
    subtitle: "We respond within one business day. No spam, ever.",
  },
];

type Answers = {
  interest: string;
  message: string;
  name: string;
  business: string;
  email: string;
  phone: string;
  company: string;
};

const EMPTY: Answers = {
  interest: "",
  message: "",
  name: "",
  business: "",
  email: "",
  phone: "",
  company: "",
};

type Errors = Partial<Record<"name" | "email" | "phone", string>>;

function validate(a: Answers): Errors {
  const errors: Errors = {};
  if (!a.name.trim()) errors.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(a.email.trim())) errors.email = "Please enter a valid email address.";
  if (a.phone.replace(/\D/g, "").length < 10) errors.phone = "Please enter a phone number we can call.";
  return errors;
}

export default function ContactForm() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<"sent" | "failed" | null>(null);

  const topRef = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    };
  }, []);

  // Move focus into each new step so keyboard and screen-reader users land in
  // the right place: the input on write-in steps, the heading everywhere else.
  // Skipped on first load so the page doesn't jump.
  const focusOnMount = useCallback((el: HTMLElement | null) => {
    if (el && interacted.current) el.focus({ preventScroll: true });
  }, []);

  const step = STEPS[index];
  const done = outcome !== null;
  const progress = done ? 100 : Math.round(((index + 1) / (STEPS.length + 1)) * 100);

  function goTo(next: number) {
    interacted.current = true;
    setDirection(next > index ? 1 : -1);
    setIndex(next);
    const top = topRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 80) topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function chooseSingle(value: string) {
    interacted.current = true;
    setAnswers((a) => ({ ...a, interest: value }));
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    // A short pause lets the selection register visually before moving on.
    advanceTimer.current = setTimeout(() => goTo(index + 1), 280);
  }

  function updateField(field: keyof Answers, value: string) {
    setAnswers((a) => ({ ...a, [field]: value }));
    if (field in errors) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function send(e: FormEvent) {
    e.preventDefault();
    const found = validate(answers);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    const result = await submitContact(answers).catch(
      (): { ok: false; invalid: false; message: string } => ({
        ok: false,
        invalid: false,
        message: "Network error",
      })
    );
    setSubmitting(false);

    if (!result.ok && result.invalid) {
      setErrors({ email: result.message });
      return;
    }

    interacted.current = true;
    setDirection(1);
    setOutcome(result.ok ? "sent" : "failed");
  }

  const firstName = answers.name.trim().split(/\s+/)[0] || "there";

  return (
    <div ref={topRef} className="scroll-mt-28 rounded-3xl border border-white/10 bg-charcoal p-6 shadow-2xl shadow-black/40 sm:p-10">
      <StepProgress label={done ? "All set" : `Step ${index + 1} of ${STEPS.length}`} progress={progress} />

      <div className="relative mt-8 min-h-[320px]">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          {done ? (
            <motion.div
              key="done"
              custom={direction}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex min-h-[320px] flex-col items-center justify-center text-center"
            >
              {outcome === "failed" ? (
                <>
                  <h3 ref={focusOnMount} tabIndex={-1} className="font-display text-3xl text-paper outline-none">
                    Almost there.
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-fog">
                    We couldn&apos;t send your message just now. Please email{" "}
                    <a href={`mailto:${SITE.email}`} className="text-pine-light underline underline-offset-2">
                      {SITE.email}
                    </a>{" "}
                    or call{" "}
                    <a href={`tel:${SITE.phoneRaw}`} className="text-pine-light underline underline-offset-2">
                      {SITE.phone}
                    </a>{" "}
                    and we&apos;ll take it from there.
                  </p>
                </>
              ) : (
                <>
                  <SuccessCheck />
                  <h3 ref={focusOnMount} tabIndex={-1} className="font-display mt-6 text-3xl text-paper outline-none">
                    Thanks, {firstName}.
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-fog">
                    We&apos;ve got your message and will reply to {answers.email} within one business day.
                  </p>
                </>
              )}
            </motion.div>
          ) : (
            <motion.div
              key={step.id}
              custom={direction}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <h3
                ref={step.kind === "message" ? undefined : focusOnMount}
                tabIndex={-1}
                className="font-display text-balance text-2xl text-paper outline-none sm:text-3xl"
              >
                {step.title}
              </h3>
              {step.subtitle && <p className="mt-2 text-fog">{step.subtitle}</p>}

              {step.kind === "single" && (
                <div role="radiogroup" aria-label={step.title} className="mt-7 grid gap-3 sm:grid-cols-2">
                  {step.options.map((opt) => (
                    <OptionButton key={opt} selected={answers.interest === opt} onClick={() => chooseSingle(opt)}>
                      {opt}
                    </OptionButton>
                  ))}
                </div>
              )}

              {step.kind === "message" && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (answers.message.trim()) goTo(index + 1);
                  }}
                  className="mt-7"
                >
                  <label htmlFor="cf-message" className="sr-only">
                    {step.title}
                  </label>
                  <textarea
                    id="cf-message"
                    ref={focusOnMount}
                    rows={5}
                    value={answers.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder={step.placeholder}
                    className={`${INPUT} resize-y`}
                  />
                  <div className="mt-8 flex justify-end">
                    <PrimaryButton type="submit" disabled={!answers.message.trim()}>
                      Continue
                    </PrimaryButton>
                  </div>
                </form>
              )}

              {step.kind === "contact" && (
                <form onSubmit={send} noValidate className="mt-7 grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="cf-name" label="Your name" autoComplete="name" value={answers.name} error={errors.name} onChange={(v) => updateField("name", v)} />
                    <Field id="cf-business" label="Business name" autoComplete="organization" optional value={answers.business} onChange={(v) => updateField("business", v)} />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="cf-email" label="Email" type="email" autoComplete="email" value={answers.email} error={errors.email} onChange={(v) => updateField("email", v)} />
                    <Field id="cf-phone" label="Phone" type="tel" autoComplete="tel" value={answers.phone} error={errors.phone} onChange={(v) => updateField("phone", v)} />
                  </div>

                  {/* Honeypot: hidden from people, irresistible to bots. */}
                  <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="cf-company">Company</label>
                    <input
                      id="cf-company"
                      tabIndex={-1}
                      autoComplete="off"
                      value={answers.company}
                      onChange={(e) => updateField("company", e.target.value)}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-end">
                    <PrimaryButton type="submit" disabled={submitting}>
                      {submitting ? "Sending…" : "Send message"}
                    </PrimaryButton>
                  </div>
                </form>
              )}

              {index > 0 && <BackButton onClick={() => goTo(index - 1)} disabled={submitting} />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
