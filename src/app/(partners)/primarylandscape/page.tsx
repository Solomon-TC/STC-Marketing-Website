import type { Metadata } from "next";
import Image from "next/image";
import { Marcellus } from "next/font/google";
import localFont from "next/font/local";
import FiveStars from "../FiveStars";

/**
 * Landing page for Primary Landscape Services, printed on their Newberg
 * Spotlight card. We don't manage their website, so it lives here. Deliberately
 * unlisted: noindex, not in the sitemap, and not linked from anywhere on our site.
 */

const serif = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-pl-serif" });
// Lexend is self-hosted: loading it through next/font/google broke the Vercel
// build ("next/font/google queries have exactly one entry"). This is the same
// Google Fonts file (variable, latin subset), so it covers weights 400–700.
const sans = localFont({
  src: "./lexend-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-pl-sans",
});

export const metadata: Metadata = {
  title: { absolute: "Primary Landscape Services | Landscaping in Newberg, OR" },
  description:
    "Reliable lawn care, custom landscape design, and expert maintenance in Newberg, OR. 5.0 stars on Google. Mention the Spotlight for 10% off your first month of full maintenance.",
  alternates: { canonical: "/primarylandscape" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    title: "Primary Landscape Services",
    description: "Reliable lawn care. Custom designs. Expert maintenance. Locally owned in Newberg, OR.",
    url: "/primarylandscape",
    siteName: "Primary Landscape Services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Primary Landscape Services",
    description: "Reliable lawn care. Custom designs. Expert maintenance. Locally owned in Newberg, OR.",
  },
};

const GOLD = "#E3C35F";
const CHARCOAL = "#232323";
const SITE = "https://www.primarylandscapeservices.com";
const PHONE = { display: "(503) 487-2650", tel: "tel:+15034872650", sms: "sms:+15034872650" };
const EMAIL = "daniel@primarylandscapeservices.com";
const FACEBOOK = "https://www.facebook.com/PrimaryLandscapeServices/";
const GOOGLE =
  "https://www.google.com/maps/place/Primary+Landscape+Services/@45.3588,-122.8400435,14z/data=!3m1!4b1!4m6!3m5!1s0x4fa476222b95f9b:0x152573a4ab68bc72!8m2!3d45.3588!4d-122.8400435!16s%2Fg%2F11sdzt5rc7";
const RATING = { score: "5.0", count: 70 };

/** Their services, as described on their website. */
const SERVICES = [
  {
    name: "Lawn care & maintenance",
    detail: "Weekly mowing, flowerbed upkeep, weed control, trimming, and seasonal cleanups.",
    href: `${SITE}/lawn-care-mowing`,
  },
  {
    name: "Landscape installation",
    detail: "Sod, rock and mulch, dry creek beds, and more, built for Oregon's climate.",
    href: SITE,
  },
  {
    name: "Custom landscape design",
    detail: "Plant selection, layout, and materials planned around your space.",
    href: `${SITE}/residential-commercial-landscape-design`,
  },
  {
    name: "Irrigation & French drains",
    detail: "Sprinkler repair, better watering, and drainage that protects your property.",
    href: `${SITE}/irrigation-repair`,
  },
  {
    name: "Fencing",
    detail: "Wood fence installation and repair for privacy and curb appeal.",
    href: `${SITE}/wood-fence-installation-repair`,
  },
];

/** Photos of their finished jobs, from their Google Business Profile. */
const WORK = [
  { image: "creek", caption: "Dry creek bed", alt: "Winding dry creek bed with river rock and fresh mulch beside a white house" },
  { image: "water-feature", caption: "Water feature", alt: "Bubbling stone water feature surrounded by river rock and new plantings" },
  { image: "stone-path", caption: "Stone path", alt: "Flagstone path through rock and mulch beds under a weeping tree" },
  { image: "sod-patio", caption: "New sod", alt: "Fresh green sod lawn beside a covered patio and gravel border" },
  { image: "new-lawn", caption: "Lawn install", alt: "Newly installed lawn in front of a dark gray house" },
  { image: "creek-path", caption: "Creek bed & pavers", alt: "Dry creek bed and stepping stones running along the side of a house" },
];

/** Quoted word for word from their Google reviews. */
const REVIEWS = [
  {
    quote:
      "Primary Landscape does a great job maintaining our yard. The new landscaping in our front yard turned out better than I had envisioned. We really appreciate Daniel and his crew. They take pride in their work, and strive to make their customers happy. Thank you Daniel and crew! We appreciate your hardwork!",
    name: "Ashley R.",
  },
  {
    quote:
      "The crew was very professional and thorough. I am beyond happy with the results and the quick work to remove my old mossy lawn and replace with sod. I am grateful that they replaced faulty sprinklers and fine-tuned them all for proper irrigation.",
    name: "Benjamin K.",
  },
  {
    quote:
      "We interviewed Daniel to do a project for us after we did an addition on our home. They took our vision of a long, winding dry creek bed, a pretty sitting area and a bubbling water feature at the bottom of the yard and turned it into a stunning reality. We love it!",
    name: "Shannon E.",
  },
];

const HOURS = [
  { days: "Mon – Fri", time: "7:00 am – 6:00 pm" },
  { days: "Sat – Sun", time: "Closed" },
];

const serifStyle = { fontFamily: "var(--font-pl-serif), Georgia, serif" };
const goldText = {
  backgroundImage: "linear-gradient(180deg, #F6DD8A 0%, #E3C35F 45%, #B8892A 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
} as const;

export default function PrimaryLandscapePage() {
  return (
    <div
      className={`${serif.variable} ${sans.variable} flex min-h-dvh flex-col bg-[#161616] text-white`}
      style={{ fontFamily: "var(--font-pl-sans), system-ui, sans-serif" }}
    >
      {/* Hero: one of their finished jobs behind the logo. */}
      <header className="relative isolate overflow-hidden">
        <Image
          src="/images/primarylandscape/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-[#161616]/80 via-[#161616]/75 to-[#161616]" />

        <div className="mx-auto max-w-xl px-5 pb-12 pt-12 text-center sm:pt-16">
          <FiveStars
            starColor={GOLD}
            className="rise-in mb-8 border-[#E3C35F]/40 bg-black/45 text-[#F3DE9B] backdrop-blur-sm"
          />
          <Image
            src="/images/primarylandscape/logo-gold.webp"
            alt="Primary Landscape Services, Your First Choice"
            width={907}
            height={517}
            priority
            className="rise-in mx-auto block h-auto w-[19.5rem] max-w-full sm:w-[25rem]"
          />

          <h1
            className="rise-in mt-9 text-balance text-[2rem] leading-[1.15] sm:text-[2.6rem]"
            style={{ ...serifStyle, animationDelay: "100ms" }}
          >
            Reliable lawn care. Custom designs. <span style={goldText}>Expert maintenance.</span>
          </h1>
          <p className="rise-in mx-auto mt-4 max-w-md text-lg leading-relaxed text-white/75" style={{ animationDelay: "160ms" }}>
            Locally owned and operated in Newberg. Estimates available for any landscaping service, so call or text
            us today.
          </p>

          <a
            href={GOOGLE}
            target="_blank"
            rel="noopener noreferrer"
            className="rise-in group mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-sm backdrop-blur-sm transition-colors duration-300 hover:border-[#E3C35F]/60"
            style={{ animationDelay: "200ms" }}
          >
            <GoogleIcon />
            <span className="font-semibold">{RATING.score}</span>
            <Stars />
            <span className="text-white/65 transition-colors group-hover:text-white">{RATING.count} Google reviews</span>
          </a>

          <div className="rise-in mt-8 grid gap-3" style={{ animationDelay: "240ms" }}>
            <a
              href={PHONE.tel}
              className="flex items-center justify-center gap-3 rounded-xl px-6 py-4 text-xl font-bold shadow-[0_14px_40px_-14px_rgba(227,195,95,0.85)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
              style={{ backgroundColor: GOLD, color: CHARCOAL }}
            >
              <PhoneIcon className="h-6 w-6" />
              Call {PHONE.display}
            </a>
            <a
              href={SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2.5 rounded-xl border-2 border-[#E3C35F]/70 px-6 py-3.5 text-lg font-semibold text-[#F3DE9B] transition-colors duration-300 hover:border-[#E3C35F] hover:bg-[#E3C35F] hover:text-[#232323]"
            >
              <GlobeIcon />
              Visit our website
              <Arrow />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Deal, styled after the ad's gold panel and badge. */}
        <section className="mx-auto max-w-xl px-5">
          <div className="relative overflow-hidden rounded-3xl p-7 text-center sm:p-9" style={{ backgroundColor: GOLD, color: CHARCOAL }}>
            <p className="text-xs font-bold uppercase tracking-[0.22em]">Newberg Spotlight deal</p>
            <p className="mt-3 text-6xl font-bold leading-none tracking-tight sm:text-7xl">10% OFF</p>
            <p className="mt-3 text-balance text-xl font-semibold leading-snug sm:text-2xl">
              your first month of full maintenance
            </p>
            <p className="mx-auto mt-4 max-w-xs text-sm font-medium text-[#232323]/75">
              Just mention this ad when you call or text.
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="mx-auto max-w-xl px-5 pt-16">
          <SectionHeading eyebrow="What we do" title="Landscaping services" />
          <ul className="mt-7 grid gap-3">
            {SERVICES.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#E3C35F]/55 hover:bg-[#E3C35F]/[0.06]"
                >
                  <span className="min-w-0">
                    <span className="block text-lg" style={serifStyle}>
                      {s.name}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-white/60">{s.detail}</span>
                  </span>
                  <span className="text-white/35 transition-colors duration-300 group-hover:text-[#E3C35F]">
                    <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Recent work */}
        <section className="mx-auto max-w-xl px-5 pt-16">
          <SectionHeading eyebrow="Recent work" title="Yards around Newberg" />
          <ul className="mt-7 grid grid-cols-2 gap-3">
            {WORK.map((w) => (
              <li key={w.image} className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10">
                <Image
                  src={`/images/primarylandscape/${w.image}.webp`}
                  alt={w.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 280px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/75 to-transparent" />
                <p className="absolute bottom-3 left-3.5 text-sm font-medium text-white">{w.caption}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Reviews */}
        <section className="mx-auto max-w-xl px-5 pt-16">
          <SectionHeading eyebrow={`${RATING.score} stars on Google`} title="What customers say" />
          <div className="mt-7 grid gap-3">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <Stars />
                <blockquote className="mt-3 leading-relaxed text-white/85">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm font-semibold tracking-wide text-[#E3C35F]">{r.name}</figcaption>
              </figure>
            ))}
          </div>
          <a
            href={GOOGLE}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 flex items-center justify-center gap-1.5 text-sm font-semibold text-[#E3C35F] underline-offset-4 hover:underline"
          >
            Read all {RATING.count} reviews on Google <Arrow />
          </a>
        </section>

        {/* Contact */}
        <section className="mx-auto max-w-xl px-5 pb-6 pt-16">
          <SectionHeading eyebrow="Your first choice" title="Get in touch" />

          <nav aria-label="Contact Primary Landscape Services" className="mt-7 grid grid-cols-1 gap-3">
            <ContactLink href={PHONE.tel} label="Call" detail={PHONE.display} icon={<PhoneIcon className="h-5 w-5" />} />
            <ContactLink href={PHONE.sms} label="Text" detail={PHONE.display} icon={<TextIcon />} />
            <ContactLink
              href={`mailto:${EMAIL}`}
              label="Email"
              detail={<>daniel@<wbr />primarylandscapeservices.com</>}
              icon={<MailIcon />}
              compact
            />
            <ContactLink href={SITE} label="Website" detail="primarylandscapeservices.com" icon={<GlobeIcon />} external compact />
            <ContactLink href={FACEBOOK} label="Facebook" detail="Primary Landscape Services" icon={<FacebookIcon />} external />
            <ContactLink
              href={GOOGLE}
              label="Google"
              detail={`${RATING.score} stars · ${RATING.count} reviews`}
              icon={<GoogleIcon mono />}
              external
            />
          </nav>

          <div className="mt-6 rounded-2xl border border-white/10 p-6">
            <h3 className="text-lg text-[#E3C35F]" style={serifStyle}>
              Business hours
            </h3>
            <dl className="mt-3 grid gap-2">
              {HOURS.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 text-white/80">
                  <dt className="font-medium">{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 border-t border-white/10 pt-4 text-sm text-white/55">
              Serving Newberg, OR and the surrounding areas.
            </p>
          </div>
        </section>
      </main>

      <footer className="px-5 pb-8 pt-8 text-center text-xs text-white/35">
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
    </div>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E3C35F]">{eyebrow}</p>
      <h2 className="mt-2 text-3xl sm:text-4xl" style={serifStyle}>
        {title}
      </h2>
    </div>
  );
}

function ContactLink({
  href,
  label,
  detail,
  icon,
  external,
  compact,
}: {
  href: string;
  label: string;
  detail: React.ReactNode;
  icon: React.ReactNode;
  external?: boolean;
  /** Smaller detail text on phones, so the long domain fits on one line. */
  compact?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#E3C35F]/55 hover:bg-[#E3C35F]/[0.06] active:translate-y-0"
    >
      <span className="flex min-w-0 items-center gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E3C35F]/15 text-[#E3C35F]">
          {icon}
        </span>
        <span className="min-w-0 text-left">
          <span className="block text-base font-semibold">{label}</span>
          <span
            className={`block text-white/60 [overflow-wrap:anywhere] ${compact ? "text-[0.8rem] tracking-tight sm:text-sm sm:tracking-normal" : "text-sm"}`}
          >
            {detail}
          </span>
        </span>
      </span>
      <span className="text-white/35 transition-colors duration-300 group-hover:text-[#E3C35F]">
        <Arrow />
      </span>
    </a>
  );
}

function Stars() {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill={GOLD} aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L10 14.9l-5.25 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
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
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg {...ICON} className={className}>
      <path d="M5 4h3.5l1.5 4-2 1.3a11 11 0 0 0 6.7 6.7L16 14l4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z" />
    </svg>
  );
}

function TextIcon() {
  return (
    <svg {...ICON} className="h-5 w-5">
      <path d="M4 5.5h16v10H9l-5 4v-14z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg {...ICON} className="h-5 w-5">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg {...ICON} className="h-5 w-5">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 6.5 12 13l8.5-6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg {...ICON} className="h-5 w-5">
      <path d="M14.5 8H16V4.5h-2.2C11.4 4.5 10 6 10 8.4V10H8v3.4h2V20h3.4v-6.6h2.3l.4-3.4h-2.7V8.7c0-.5.3-.7.7-.7z" />
    </svg>
  );
}

/** Google "G". Full color in the rating pill; single color in the contact list. */
function GoogleIcon({ mono }: { mono?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden>
      <path fill={mono ? "currentColor" : "#4285F4"} d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" />
      <path fill={mono ? "currentColor" : "#34A853"} d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" />
      <path fill={mono ? "currentColor" : "#FBBC05"} d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14z" />
      <path fill={mono ? "currentColor" : "#EA4335"} d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.4 3-4.1 5.6-4.1z" />
    </svg>
  );
}
