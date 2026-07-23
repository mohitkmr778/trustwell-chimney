import Image from "next/image";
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
          <div className="relative aspect-square animate-float-slow overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-white/10">
            <Image
              src="/images/hero-chimney.jpg"
              alt="Trustwell auto-clean kitchen chimney"
              fill
              priority
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-contain p-10"
            />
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
