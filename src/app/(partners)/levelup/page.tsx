import type { Metadata } from "next";
import Image from "next/image";
import { Alfa_Slab_One, Montserrat } from "next/font/google";
import FiveStars from "../FiveStars";

/**
 * Link page for Level Up Cycle and Fitness, printed on their Newberg Spotlight
 * card. We don't manage their website, so it lives here. Deliberately unlisted:
 * noindex, not in the sitemap, and not linked from anywhere on our site.
 */

const slab = Alfa_Slab_One({ subsets: ["latin"], weight: "400", variable: "--font-lu-slab" });
const sans = Montserrat({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-lu-sans" });

export const metadata: Metadata = {
  title: { absolute: "Level Up Cycle and Fitness | Newberg, OR" },
  description:
    "Cycle, strength, barre, and yoga classes in Newberg, Oregon. Sign up in January for your first month free.",
  alternates: { canonical: "/levelup" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    title: "Level Up Cycle and Fitness",
    description: "Sign up in January for your first month free! Contact for details.",
    url: "/levelup",
    siteName: "Level Up Cycle and Fitness",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Level Up Cycle and Fitness",
    description: "Sign up in January for your first month free! Contact for details.",
  },
};

const SERVICES = ["Personal Training", "Strength Training", "Barre", "Yoga"];

type LinkItem = {
  label: string;
  detail: React.ReactNode;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
};

const LINKS: LinkItem[] = [
  {
    label: "Call",
    detail: "971-281-8681",
    href: "tel:+19712818681",
    icon: <PhoneIcon />,
  },
  {
    label: "Email",
    detail: <>levelupcyclefitness@<wbr />gmail.com</>,
    href: "mailto:levelupcyclefitness@gmail.com",
    icon: <MailIcon />,
  },
  {
    label: "Instagram",
    detail: "@level_up_cycleandfitness",
    href: "https://www.instagram.com/level_up_cycleandfitness/",
    icon: <InstagramIcon />,
    external: true,
  },
  {
    label: "Facebook",
    detail: "LevelUpCycleAndFitness",
    href: "https://www.facebook.com/LevelUpCycleAndFitness",
    icon: <FacebookIcon />,
    external: true,
  },
];

const ORANGE = "#ff7a1a";

export default function LevelUpPage() {
  return (
    <div
      className={`${slab.variable} ${sans.variable} relative isolate flex min-h-dvh flex-col overflow-hidden bg-[#0a060e] text-white`}
      style={{ fontFamily: "var(--font-lu-sans), system-ui, sans-serif" }}
    >
      {/* Studio lighting: magenta and violet glow, with the platform's LED strip below the hero. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#ff3fb4]/30 blur-[120px]" />
        <div className="absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-[#7b2cff]/25 blur-[120px]" />
        <div className="absolute -bottom-40 right-0 h-[26rem] w-[26rem] rounded-full bg-[#ff7a1a]/15 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_40%,#0a060e_85%)]" />
      </div>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-10 pt-12 sm:pt-16">
        <header className="rise-in text-center">
          <FiveStars starColor={ORANGE} className="mb-7 border-[#ff3fb4]/35 bg-[#ff3fb4]/10 text-[#ffc2e6]" />
          <Image
            src="/images/levelup/logo.webp"
            alt="Level Up Cycle and Fitness logo"
            width={640}
            height={474}
            priority
            className="mx-auto h-auto w-28 drop-shadow-[0_0_24px_rgba(255,63,180,0.45)] sm:w-32"
          />
          <h1 className="mt-6" style={{ color: ORANGE }}>
            <span
              className="block text-5xl leading-none tracking-wide sm:text-6xl"
              style={{ fontFamily: "var(--font-lu-slab)" }}
            >
              LEVEL UP
            </span>
            <span
              className="mt-2 block text-xl tracking-[0.12em] sm:text-2xl"
              style={{ fontFamily: "var(--font-lu-slab)" }}
            >
              CYCLE AND FITNESS
            </span>
          </h1>
          <p className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-white/60">Newberg, Oregon</p>

          {/* The LED strip that runs under their bikes. */}
          <div aria-hidden className="mx-auto mt-7 h-px w-48 bg-linear-to-r from-transparent via-[#5ad8ff] to-transparent shadow-[0_0_14px_2px_rgba(90,216,255,0.55)]" />
        </header>

        <section
          className="rise-in mt-8 rounded-2xl bg-linear-to-br from-[#ff3fb4] via-[#e84fa8] to-[#ff7a1a] p-px shadow-[0_18px_60px_-20px_rgba(255,63,180,0.7)]"
          style={{ animationDelay: "120ms" }}
        >
          <div className="rounded-[15px] bg-[#140a1a]/80 px-6 py-5 text-center">
            <p className="text-xl font-extrabold leading-snug sm:text-2xl">
              Sign up in January for your <span className="text-[#ff8fd4]">first month free!</span>
            </p>
            <p className="mt-1.5 text-sm font-medium text-white/70">Contact for details.</p>
          </div>
        </section>

        <ul
          aria-label="Services"
          className="rise-in mt-6 flex flex-wrap justify-center gap-2"
          style={{ animationDelay: "200ms" }}
        >
          {SERVICES.map((s) => (
            <li
              key={s}
              className="rounded-full border border-[#ff3fb4]/35 bg-[#ff3fb4]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#ffc2e6]"
            >
              {s}
            </li>
          ))}
        </ul>

        <nav aria-label="Contact Level Up" className="mt-8 grid grid-cols-1 gap-3">
          <a
            href="https://levelupcycleandfitness.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rise-in group flex items-center justify-between gap-4 rounded-2xl bg-linear-to-r from-[#ff3fb4] to-[#ff7a1a] px-5 py-4 font-extrabold text-white shadow-[0_14px_40px_-14px_rgba(255,90,140,0.9)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
            style={{ animationDelay: "280ms" }}
          >
            <span className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20">
                <GlobeIcon />
              </span>
              <span className="text-left">
                <span className="block text-base">Visit our website</span>
                <span className="block text-xs font-semibold text-white/85">Classes, schedule &amp; more</span>
              </span>
            </span>
            <Arrow />
          </a>

          {LINKS.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="rise-in group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur-sm transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#ff3fb4]/50 hover:bg-[#ff3fb4]/[0.08] active:translate-y-0"
              style={{ animationDelay: `${340 + i * 60}ms` }}
            >
              <span className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ff3fb4]/15 text-[#ff8fd4]">
                  {link.icon}
                </span>
                <span className="min-w-0 text-left">
                  <span className="block text-base font-bold">{link.label}</span>
                  <span className="block text-sm text-white/60 [overflow-wrap:anywhere]">{link.detail}</span>
                </span>
              </span>
              <span className="text-white/40 transition-colors duration-300 group-hover:text-[#ff8fd4]">
                <Arrow />
              </span>
            </a>
          ))}
        </nav>

        <footer className="mt-auto pt-12 text-center text-xs text-white/35">
          Page by{" "}
          <a
            href="https://www.stcmarketingco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 transition-colors hover:text-white/70 hover:underline"
          >
            STC Marketing
          </a>{" "}
          &middot; The Newberg Spotlight
        </footer>
      </main>
    </div>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

const ICON = {
  viewBox: "0 0 24 24",
  className: "h-5 w-5",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function GlobeIcon() {
  return (
    <svg {...ICON}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg {...ICON}>
      <path d="M5 4h3.5l1.5 4-2 1.3a11 11 0 0 0 6.7 6.7L16 14l4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg {...ICON}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 6.5 12 13l8.5-6.5" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg {...ICON}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg {...ICON}>
      <path d="M14.5 8H16V4.5h-2.2C11.4 4.5 10 6 10 8.4V10H8v3.4h2V20h3.4v-6.6h2.3l.4-3.4h-2.7V8.7c0-.5.3-.7.7-.7z" />
    </svg>
  );
}
