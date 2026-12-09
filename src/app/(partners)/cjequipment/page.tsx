import type { Metadata } from "next";
import Image from "next/image";
import { Oswald } from "next/font/google";
import FiveStars from "../FiveStars";

/**
 * Landing page for CJ Equipment Rentals, printed on their Newberg Spotlight
 * card. We don't manage their website, so it lives here. Deliberately unlisted:
 * noindex, not in the sitemap, and not linked from anywhere on our site.
 */

const oswald = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-cj" });

export const metadata: Metadata = {
  title: { absolute: "CJ Equipment Rentals | Equipment Rental near Newberg, OR" },
  description:
    "Mini excavators, skid steers, lifts, and trailers for rent. Daily, weekly, and monthly rentals, with $75–$100 delivery to Newberg or pickup in Aurora, OR.",
  alternates: { canonical: "/cjequipment" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    title: "CJ Equipment Rentals",
    description: "Daily, weekly & monthly equipment rentals. $75–$100 delivery to Newberg, or pickup in Aurora.",
    url: "/cjequipment",
    siteName: "CJ Equipment Rentals",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CJ Equipment Rentals",
    description: "Daily, weekly & monthly equipment rentals. $75–$100 delivery to Newberg, or pickup in Aurora.",
  },
};

const ORANGE = "#F49B22";
const SITE = "https://www.cjequipmentrentalsllc.com";
const PHONE = { display: "(503) 902-2540", href: "tel:+15039022540" };
const EMAIL = "cjrentalsllc22@gmail.com";
const ADDRESS = { line1: "9003 Broadacres RD NE", line2: "Aurora, OR 97002" };
const DIRECTIONS = "https://www.google.com/maps/search/?api=1&query=9003+Broadacres+RD+NE+Aurora+OR+97002";
const REQUEST = `${SITE}/requestpage`;
const FACEBOOK = "https://www.facebook.com/profile.php?id=100076668368321";

const EQUIPMENT = [
  {
    name: "Mini Excavators",
    detail: "4,000–12,000 lb, open or enclosed cab",
    image: "excavator",
    href: `${SITE}/mini-excavators`,
  },
  {
    name: "Skid Steers",
    detail: "3,000–10,000 lb track loaders, plus attachments",
    image: "skid-steer",
    href: `${SITE}/skid-steers`,
  },
  {
    name: "Man Lifts",
    detail: "Scissor lifts, towable booms & 72' spider lifts",
    image: "man-lift",
    href: `${SITE}/man-lifts`,
  },
  {
    name: "Trailers",
    detail: "Dump and tilt deck trailers in several sizes",
    image: "trailer",
    href: `${SITE}/trailers`,
  },
  {
    name: "More Equipment",
    detail: "Telehandlers, wood chippers, stump grinders & rollers",
    image: "telehandler",
    href: `${SITE}/miscellaneous-rental`,
  },
];

/** Quoted word for word from their website. */
const REVIEWS = [
  {
    quote:
      "5 star for sure. Communication was perfect. Quote was spot on. The delivery was on time and quick. Equipment worked perfectly and very comfortable. Super clean. We rented for one day and will rent again for further needs.",
    name: "Abe H.",
  },
  {
    quote:
      "Just finished a 5 day rental of the 317G skidloader and 7x14 low side dump trailer, and I was highly impressed by both machines. They were ready for pickup at my requested time, and Justin gave me a quick rundown on how to use them. I had a few operator errors and Justin was quick to answer my calls/texts and get me back to work. CJ Equipment rentals has earned a future customer for sure.",
    name: "Blake C.",
  },
];

const HOURS = [
  { days: "Mon – Sat", time: "7:00 am – 5:30 pm" },
  { days: "Sunday", time: "9:00 am – 12:00 pm" },
];

const heading = { fontFamily: "var(--font-cj), system-ui, sans-serif" };

export default function CjEquipmentPage() {
  return (
    <div className={`${oswald.variable} flex min-h-dvh flex-col bg-[#0d0d0d] text-white`}>
      {/* Hero: their "CJ" pattern, like the top of the ad. */}
      <header className="relative isolate overflow-hidden border-b-4" style={{ borderColor: ORANGE }}>
        <Image
          src="/images/cjequipment/pattern.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-black/20 via-black/30 to-black/70" />

        <div className="mx-auto max-w-xl px-5 pb-10 pt-12 text-center sm:pt-16">
          <FiveStars
            starColor={ORANGE}
            className="rise-in mb-7 border-white/20 bg-black/50 text-white backdrop-blur-sm"
            style={heading}
          />
          <Image
            src="/images/cjequipment/logo.webp"
            alt="CJ Equipment Rentals"
            width={900}
            height={367}
            priority
            className="rise-in mx-auto h-auto w-64 sm:w-80"
          />

          <h1
            className="rise-in mt-8 text-balance text-4xl font-bold uppercase leading-[1.05] sm:text-5xl"
            style={{ ...heading, animationDelay: "100ms" }}
          >
            Equipment rentals, <span style={{ color: ORANGE }}>delivered to Newberg.</span>
          </h1>
          <p className="rise-in mx-auto mt-4 max-w-md text-lg leading-relaxed text-white/80" style={{ animationDelay: "160ms" }}>
            Mini excavators, skid steers, lifts, and trailers for your next project. Daily, weekly, and monthly
            rentals, delivered for $75–$100 or ready for pickup in Aurora.
          </p>

          <div className="rise-in mt-8 grid gap-3" style={{ animationDelay: "220ms" }}>
            <a
              href={PHONE.href}
              className="flex items-center justify-center gap-3 rounded-xl px-6 py-4 text-2xl font-bold uppercase tracking-wide text-[#0d0d0d] shadow-[0_14px_40px_-14px_rgba(244,155,34,0.9)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
              style={{ ...heading, backgroundColor: ORANGE }}
            >
              <PhoneIcon className="h-6 w-6" />
              Call {PHONE.display}
            </a>
            <a
              href={REQUEST}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border-2 border-white/80 px-6 py-3.5 text-lg font-semibold uppercase tracking-wide transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#0d0d0d]"
              style={heading}
            >
              Request a rental online <Arrow />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Deal */}
        <section className="px-5 py-5 text-center text-[#0d0d0d]" style={{ backgroundColor: ORANGE }}>
          <p className="text-2xl font-bold uppercase leading-tight sm:text-3xl" style={heading}>
            50% off all trailers
          </p>
          <p className="mt-0.5 text-base font-semibold">when rented with a machine</p>
        </section>

        {/* Delivery, pickup, and terms, laid out like the ad's blocks. */}
        <section className="mx-auto grid max-w-xl gap-3 px-5 pt-10 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <TruckIcon className="h-7 w-7" style={{ color: ORANGE }} />
            <h2 className="mt-4 text-2xl font-bold uppercase" style={heading}>
              $75–$100 delivery
            </h2>
            <p className="mt-1 text-white/70">Dropped off at your job site in Newberg.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <PinIcon className="h-7 w-7" style={{ color: ORANGE }} />
            <h2 className="mt-4 text-2xl font-bold uppercase" style={heading}>
              Or pick it up
            </h2>
            <p className="mt-1 text-white/70">
              {ADDRESS.line1}
              <br />
              {ADDRESS.line2}
            </p>
            <a
              href={DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
              style={{ color: ORANGE }}
            >
              Get directions <Arrow />
            </a>
          </div>
          <div className="rounded-2xl p-6 text-center text-[#0d0d0d] sm:col-span-2" style={{ backgroundColor: ORANGE }}>
            <p className="text-2xl font-bold uppercase sm:text-3xl" style={heading}>
              Daily, weekly &amp; monthly rentals
            </p>
          </div>
        </section>

        {/* Equipment */}
        <section className="mx-auto max-w-xl px-5 pt-14">
          <h2 className="text-center text-3xl font-bold uppercase" style={heading}>
            What we <span style={{ color: ORANGE }}>rent</span>
          </h2>
          <p className="mt-2 text-center text-white/60">Well-maintained machines for pros and DIYers alike.</p>

          <ul className="mt-7 grid grid-cols-2 gap-3">
            {EQUIPMENT.map((item, i) => {
              // The odd one out spans both columns, so it gets a shorter, wider photo.
              const wide = i === EQUIPMENT.length - 1;
              return (
              <li key={item.name} className={wide ? "col-span-2" : undefined}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#F49B22]/60"
                >
                  <div className={`relative ${wide ? "aspect-[5/2]" : "aspect-[7/5]"} bg-linear-to-b from-white/[0.07] to-transparent`}>
                    <Image
                      src={`/images/cjequipment/${item.image}.webp`}
                      alt={`${item.name} for rent`}
                      fill
                      sizes="(max-width: 640px) 50vw, 280px"
                      className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 pt-1">
                    <h3 className="flex items-center justify-between gap-2 text-lg font-bold uppercase" style={heading}>
                      {item.name}
                      <span className="text-white/40 transition-colors duration-300 group-hover:text-[#F49B22]">
                        <Arrow />
                      </span>
                    </h3>
                    <p className="mt-1 text-sm leading-snug text-white/60">{item.detail}</p>
                  </div>
                </a>
              </li>
              );
            })}
          </ul>
        </section>

        {/* Reviews */}
        <section className="mx-auto max-w-xl px-5 pt-14">
          <h2 className="text-center text-3xl font-bold uppercase" style={heading}>
            Happy <span style={{ color: ORANGE }}>customers</span>
          </h2>
          <div className="mt-7 grid gap-3">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="rounded-2xl border-l-4 bg-white/[0.04] p-6" style={{ borderColor: ORANGE }}>
                <blockquote className="leading-relaxed text-white/85">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm font-semibold uppercase tracking-wider" style={{ ...heading, color: ORANGE }}>
                  {r.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="mx-auto max-w-xl px-5 pb-6 pt-14">
          <h2 className="text-center text-3xl font-bold uppercase" style={heading}>
            Get in <span style={{ color: ORANGE }}>touch</span>
          </h2>

          <nav aria-label="Contact CJ Equipment Rentals" className="mt-7 grid grid-cols-1 gap-3">
            <ContactLink href={PHONE.href} label="Call" detail={PHONE.display} icon={<PhoneIcon className="h-5 w-5" />} />
            <ContactLink href={REQUEST} label="Request a rental" detail="Online request form" icon={<ClipboardIcon />} external />
            <ContactLink href={SITE} label="Website" detail="cjequipmentrentalsllc.com" icon={<GlobeIcon />} external />
            <ContactLink href={FACEBOOK} label="Facebook" detail="CJ Equipment Rentals" icon={<FacebookIcon />} external />
            <ContactLink
              href={`mailto:${EMAIL}`}
              label="Email"
              detail={<>cjrentalsllc22@<wbr />gmail.com</>}
              icon={<MailIcon />}
            />
            <ContactLink
              href={DIRECTIONS}
              label="Directions"
              detail={`${ADDRESS.line1}, ${ADDRESS.line2}`}
              icon={<PinIcon className="h-5 w-5" />}
              external
            />
          </nav>

          <div className="mt-6 rounded-2xl border border-white/10 p-6">
            <h3 className="text-lg font-bold uppercase" style={{ ...heading, color: ORANGE }}>
              Business hours
            </h3>
            <dl className="mt-3 grid gap-2">
              {HOURS.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 text-white/80">
                  <dt className="font-semibold">{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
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

function ContactLink({
  href,
  label,
  detail,
  icon,
  external,
}: {
  href: string;
  label: string;
  detail: React.ReactNode;
  icon: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#F49B22]/60 hover:bg-[#F49B22]/[0.06] active:translate-y-0"
    >
      <span className="flex min-w-0 items-center gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F49B22]/15 text-[#F49B22]">
          {icon}
        </span>
        <span className="min-w-0 text-left">
          <span className="block text-base font-bold">{label}</span>
          <span className="block text-sm text-white/60 [overflow-wrap:anywhere]">{detail}</span>
        </span>
      </span>
      <span className="text-white/40 transition-colors duration-300 group-hover:text-[#F49B22]">
        <Arrow />
      </span>
    </a>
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

function TruckIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg {...ICON} className={className} style={style}>
      <path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7" />
      <circle cx="6.5" cy="17" r="1.8" />
      <circle cx="17" cy="17" r="1.8" />
    </svg>
  );
}

function PinIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg {...ICON} className={className} style={style}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

function ClipboardIcon() {
  return (
    <svg {...ICON} className="h-5 w-5">
      <rect x="5" y="4.5" width="14" height="16" rx="2" />
      <path d="M9 4.5h6V7H9zM8.5 12h7M8.5 15.5h5" />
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
