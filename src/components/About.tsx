import { brands, site } from "@/lib/site";
import { CheckIcon } from "./Icons";

const features = [
  {
    title: "Certified Technicians",
    description: "Trained specialists who work on chimneys, hobs, and cooktops every day.",
  },
  {
    title: "Genuine Spare Parts",
    description: "Only manufacturer-approved motors, filters, and capacitors — no shortcuts.",
  },
  {
    title: "All Major Brands",
    description: "Elica, Faber, Hindware, Kaff, Glen, and more — we know every model inside out.",
  },
  {
    title: "On-Time, Reliable Service",
    description: "We show up when we say we will, and we don't leave until it's fixed right.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto w-full max-w-md lg:mx-0">
            <div
              aria-hidden
              className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-gold-500/15 to-brand-500/10"
            />
            <div className="rounded-[2rem] bg-ink-50 p-8 shadow-sm ring-1 ring-ink-100 sm:p-10">
              <HobIllustration />
            </div>
            <div className="absolute -bottom-6 -right-4 rounded-2xl bg-white p-5 shadow-xl ring-1 ring-ink-100 sm:-right-8">
              <p className="font-display text-3xl font-extrabold text-brand-600">10+</p>
              <p className="mt-0.5 text-xs font-medium text-ink-400">
                Years of Trusted
                <br />
                Chimney Service
              </p>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center rounded-full bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600">
              About Us
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink-800 sm:text-4xl">
              Complete Chimney Care, Backed By Experience
            </h2>
            <p className="mt-5 leading-relaxed text-ink-500">
              {`${site.fullName} provides complete kitchen chimney solutions including repair, deep cleaning, routine servicing, installation, reinstallation, and uninstallation. From fixing suction issues, motor problems, and noisy operation to removing stubborn grease, carbon, and oil deposits, we handle it all with efficiency and care — right at your doorstep in Noida.`}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {features.map((f) => (
                <div key={f.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-ink-800">
                      {f.title}
                    </p>
                    <p className="mt-1 text-sm text-ink-400">{f.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
            >
              Talk to an Expert
            </a>
          </div>
        </div>

        <div className="mt-20 border-t border-ink-100 pt-10">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-ink-300">
            Brands We Service
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {brands.map((brand) => (
              <span
                key={brand}
                className="font-display text-lg font-bold text-ink-300 transition-colors hover:text-ink-500"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HobIllustration() {
  return (
    <svg viewBox="0 0 320 260" className="h-full w-full">
      <rect x="10" y="20" width="300" height="200" rx="16" fill="#171a22" />
      <rect x="26" y="36" width="268" height="168" rx="10" fill="#0f1117" />
      {[
        { cx: 95, cy: 90 },
        { cx: 225, cy: 90 },
        { cx: 95, cy: 165 },
        { cx: 225, cy: 165 },
      ].map((p, i) => (
        <g key={i}>
          <circle cx={p.cx} cy={p.cy} r="34" fill="#2e3340" />
          <circle cx={p.cx} cy={p.cy} r="26" fill="none" stroke="#c8952c" strokeWidth="2.5" />
          {Array.from({ length: 8 }).map((_, idx) => {
            const angle = (idx / 8) * Math.PI * 2;
            const x1 = p.cx + Math.cos(angle) * 10;
            const y1 = p.cy + Math.sin(angle) * 10;
            const x2 = p.cx + Math.cos(angle) * 20;
            const y2 = p.cy + Math.sin(angle) * 20;
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#e0b148"
                strokeWidth="2"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx={p.cx} cy={p.cy} r="4" fill="#e2585b" />
        </g>
      ))}
      <rect x="46" y="184" width="228" height="14" rx="4" fill="#2e3340" />
      {[80, 130, 180, 230].map((cx) => (
        <circle key={cx} cx={cx} cy="191" r="5" fill="#c2c6cf" />
      ))}
    </svg>
  );
}
