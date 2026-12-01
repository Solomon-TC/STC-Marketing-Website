import { motion, type Variants } from "framer-motion";

/**
 * Building blocks shared by the step-by-step forms (landing page lead form and
 * the contact form), so both look and move the same way.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

export const slide: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 48, filter: "blur(6px)" }),
  center: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: EASE } },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -48,
    filter: "blur(6px)",
    transition: { duration: 0.28, ease: EASE },
  }),
};

export const INPUT =
  "w-full rounded-lg border border-white/15 bg-ink px-4 py-3 text-paper placeholder:text-mist/60 focus:border-pine-light focus:outline-none focus:ring-1 focus:ring-pine-light";

export function StepProgress({ label, progress }: { label: string; progress: number }) {
  return (
    <>
      <div className="flex items-center justify-between text-xs uppercase tracking-widest text-mist">
        <span>{label}</span>
        <span aria-hidden>{progress}%</span>
      </div>
      <div
        className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-label="Form progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <motion.div
          className="h-full rounded-full bg-linear-to-r from-pine-light to-tan"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 110, damping: 20 }}
        />
      </div>
    </>
  );
}

/** Animated check mark for a form's finished state. */
export function SuccessCheck() {
  return (
    <svg viewBox="0 0 52 52" className="h-16 w-16" aria-hidden>
      <motion.circle
        cx="26"
        cy="26"
        r="24"
        fill="none"
        stroke="#6b8a72"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      />
      <motion.path
        d="M16 27l7 7 14-15"
        fill="none"
        stroke="#c9a06a"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, delay: 0.45, ease: EASE }}
      />
    </svg>
  );
}

export function OptionButton({
  children,
  selected,
  onClick,
}: {
  children: React.ReactNode;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={`group flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-colors duration-300 ${
        selected
          ? "border-pine-light bg-pine/25 text-paper"
          : "border-white/10 bg-ink/40 text-fog hover:border-white/25 hover:text-paper"
      }`}
    >
      <span>{children}</span>
      <span
        aria-hidden
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
          selected ? "border-pine-light bg-pine-light" : "border-white/25"
        }`}
      >
        <motion.svg
          viewBox="0 0 12 12"
          className="h-3 w-3"
          initial={false}
          animate={{ scale: selected ? 1 : 0, opacity: selected ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="#0b0b0c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </span>
    </motion.button>
  );
}

export function PrimaryButton({
  children,
  disabled,
  type = "button",
  onClick,
}: {
  children: React.ReactNode;
  disabled?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="group relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-pine-light px-8 py-3.5 text-sm uppercase tracking-wide text-ink transition-[background-color,box-shadow,opacity] duration-300 hover:bg-[#7c9b83] hover:shadow-[0_0_40px_-10px_rgba(107,138,114,0.75)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-none"
    >
      <span>{children}</span>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
        &rarr;
      </span>
    </button>
  );
}

export function BackButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="mt-8 inline-flex cursor-pointer items-center gap-2 text-sm text-mist transition-colors duration-300 hover:text-paper disabled:opacity-50"
    >
      <span aria-hidden>&larr;</span> Back
    </button>
  );
}

export function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  optional = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs uppercase tracking-widest text-mist">
        {label}
        {optional ? <span className="normal-case tracking-normal text-mist/70"> (optional)</span> : " *"}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-lg border bg-ink px-4 py-3 text-paper placeholder:text-mist/60 focus:outline-none focus:ring-1 ${
          error
            ? "border-red-400/70 focus:border-red-400 focus:ring-red-400"
            : "border-white/15 focus:border-pine-light focus:ring-pine-light"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
