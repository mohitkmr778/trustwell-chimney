import { site } from "@/lib/site";
import { PhoneIcon, WhatsappIcon } from "./Icons";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
      >
        <WhatsappIcon className="h-6 w-6" />
      </a>
      <a
        href={site.phoneHref}
        aria-label="Call now"
        className="flex items-center justify-center rounded-full bg-brand-600 p-3.5 text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
      >
        <PhoneIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
