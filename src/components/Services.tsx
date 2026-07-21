import { process, services } from "@/lib/site";
import {
  BadgeIcon,
  DropletIcon,
  FanIcon,
  MoveIcon,
  ToolboxIcon,
  WrenchIcon,
} from "./Icons";

const icons = {
  wrench: WrenchIcon,
  droplet: DropletIcon,
  toolbox: ToolboxIcon,
  move: MoveIcon,
  fan: FanIcon,
  badge: BadgeIcon,
};

export default function Services() {
  return (
    <section id="services" className="relative bg-ink-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600">
            Our Services
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink-800 sm:text-4xl">
            A to Z Chimney Solutions, Under One Roof
          </h2>
          <p className="mt-4 leading-relaxed text-ink-500">
            Whatever your kitchen chimney needs, our technicians handle it
            with the right tools, genuine parts, and years of hands-on
            experience.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.icon as keyof typeof icons];
            return (
              <div
                key={service.title}
                className="group rounded-2xl bg-white p-7 shadow-sm ring-1 ring-ink-100 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink-800">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="font-display text-2xl font-extrabold text-ink-800 sm:text-3xl">
              Get Our Service In 4 Simple Steps
            </h3>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <div key={p.step} className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-900 font-display text-lg font-extrabold text-white">
                  {p.step}
                </div>
                <h4 className="mt-5 font-display text-base font-bold text-ink-800">
                  {p.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {p.description}
                </p>
                {i < process.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute right-0 top-7 hidden h-px w-1/2 translate-x-1/2 bg-ink-200 lg:block"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
