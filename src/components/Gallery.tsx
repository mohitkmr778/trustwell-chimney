import Image from "next/image";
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

const categoryTints = {
  Installation: "rgba(185,28,46,0.22)",
  Servicing: "rgba(200,149,44,0.28)",
  Repair: "rgba(23,26,34,0.4)",
  Reinstallation: "rgba(226,88,91,0.28)",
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
            const tint = categoryTints[item.category as keyof typeof categoryTints];
            const hasImage = "image" in item && Boolean(item.image);
            const isContain = "fit" in item && item.fit === "contain";
            return (
              <div
                key={item.title}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm ring-1 ring-ink-100"
              >
                {hasImage ? (
                  <div
                    className={`absolute inset-0 transition-transform duration-500 group-hover:scale-105 ${isContain ? "bg-white" : ""}`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      style={
                        "imagePosition" in item && item.imagePosition
                          ? { objectPosition: item.imagePosition }
                          : undefined
                      }
                      className={isContain ? "object-contain p-8" : "object-cover"}
                    />
                  </div>
                ) : (
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-transform duration-500 group-hover:scale-105`}
                  />
                )}
                {hasImage && (
                  <div
                    aria-hidden
                    className="absolute inset-0 mix-blend-multiply"
                    style={{ backgroundColor: tint }}
                  />
                )}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent"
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
