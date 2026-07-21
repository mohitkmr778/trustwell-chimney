import { site, stats } from "@/lib/site";
import { ChevronRightIcon, ClockIcon, MailIcon, PhoneIcon } from "./Icons";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ink-900 pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(600px circle at 85% 15%, rgba(215,38,61,0.28), transparent 60%), radial-gradient(500px circle at 10% 90%, rgba(200,149,44,0.18), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <div className="animate-rise-in">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-200 ring-1 ring-white/15">
            Trusted Chimney Experts in Noida
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Expert Chimney Repair &amp; Service You Can Trust
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-200 sm:text-lg">
            {`From suction issues and noisy motors to deep cleaning and fresh installations, ${site.fullName} keeps your kitchen chimney running safely and efficiently — for every major brand.`}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition-colors hover:bg-brand-700"
            >
              <PhoneIcon className="h-4 w-4" />
              Call {site.phone}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Get Free Quote
              <ChevronRightIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-ink-200">
            <MailIcon className="h-4 w-4 shrink-0 text-gold-400" />
            <span>{site.email}</span>
            <span className="h-1 w-1 rounded-full bg-ink-500" />
            <ClockIcon className="h-4 w-4 shrink-0 text-gold-400" />
            <span>Same-day service available</span>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 pr-20 sm:pr-0 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold text-white">
                  {s.value}
                </dd>
                <dd className="mt-1 text-xs text-ink-300">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:ml-auto">
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-600/30 to-gold-500/20 blur-2xl"
          />
          <div className="relative animate-float-slow rounded-[2rem] bg-gradient-to-br from-ink-700 to-ink-800 p-8 shadow-2xl ring-1 ring-white/10 sm:p-10">
            <HeroChimneyIllustration />
          </div>

          <div className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-10">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <PhoneIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-ink-400">Call anytime</p>
              <p className="font-display text-sm font-bold text-ink-800">
                {site.phone}
              </p>
            </div>
          </div>

          <div className="absolute -top-5 -right-3 rounded-2xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-ink-900 shadow-xl sm:-right-6">
            All Brands Serviced
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroChimneyIllustration() {
  return (
    <svg viewBox="0 0 320 320" className="h-full w-full">
      <defs>
        <linearGradient id="hoodGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e2585b" />
          <stop offset="100%" stopColor="#941525" />
        </linearGradient>
      </defs>
      <rect x="24" y="230" width="272" height="14" rx="7" fill="#0f1117" opacity="0.4" />
      <rect x="120" y="30" width="80" height="130" rx="10" fill="#2e3340" />
      <rect x="132" y="46" width="56" height="98" rx="6" fill="#171a22" />
      <path
        d="M60 190 L130 150 Q160 138 190 150 L260 190 Q260 220 220 224 L100 224 Q60 220 60 190Z"
        fill="url(#hoodGrad)"
      />
      <rect x="95" y="222" width="130" height="16" rx="4" fill="#4a0a13" />
      <circle cx="120" cy="230" r="4" fill="#e0b148" />
      <circle cx="140" cy="230" r="4" fill="#f4f5f7" />
      <circle cx="160" cy="230" r="4" fill="#c2c6cf" />
      <circle cx="180" cy="230" r="4" fill="#c2c6cf" />
      <path
        d="M70 260 h180"
        stroke="#454b57"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M85 260 v18 a6 6 0 0 0 6 6 h138 a6 6 0 0 0 6 -6 v-18"
        fill="#2e3340"
      />
      {[100, 140, 180, 220].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="278" r="12" fill="#171a22" />
          <circle cx={cx} cy="278" r="5" fill="#c8952c" />
        </g>
      ))}
      <path
        d="M150 130 q-14 -22 2 -38"
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M172 122 q-10 -18 4 -32"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
