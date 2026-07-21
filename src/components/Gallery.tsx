import { galleryItems } from "@/lib/site";
import { DropletIcon, MoveIcon, ToolboxIcon, WrenchIcon } from "./Icons";

const categoryIcons = {
  Installation: ToolboxIcon,
  Servicing: DropletIcon,
  Repair: WrenchIcon,
  Reinstallation: MoveIcon,
} as const;

const categoryGradients = {
  Installation: "from-brand-600 to-brand-800",
  Servicing: "from-gold-500 to-brand-700",
  Repair: "from-ink-700 to-brand-800",
  Reinstallation: "from-brand-500 to-ink-800",
} as const;

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600">
            Our Work
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink-800 sm:text-4xl">
            Explore Recent Jobs
          </h2>
          <p className="mt-4 leading-relaxed text-ink-500">
            A look at real repair, cleaning, and installation jobs completed
            by our team across Noida.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => {
            const Icon = categoryIcons[item.category as keyof typeof categoryIcons];
            const gradient =
              categoryGradients[item.category as keyof typeof categoryGradients];
            return (
              <div
                key={item.title}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm ring-1 ring-ink-100"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-transform duration-500 group-hover:scale-105`}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.5), transparent 45%)",
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-start justify-between p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
                      {item.category}
                    </span>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      {item.title}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-ink-300">
          Photo gallery of completed jobs coming soon.
        </p>
      </div>
    </section>
  );
}
