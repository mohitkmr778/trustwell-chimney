import Image from "next/image";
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
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-ink-50 shadow-sm ring-1 ring-ink-100">
              <Image
                src="/images/about-hob.jpg"
                alt="4-burner gas hob serviced by Trustwell"
                fill
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-contain p-8 sm:p-10"
              />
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
