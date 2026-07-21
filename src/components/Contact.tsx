"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsappIcon,
} from "./Icons";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const phone = String(form.get("phone") ?? "");
    const serviceType = String(form.get("service") ?? "");
    const message = String(form.get("message") ?? "");

    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service needed: ${serviceType}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Service Request from ${name || "Website"}`
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative bg-ink-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600">
            Contact Us
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink-800 sm:text-4xl">
            Book a Chimney Expert Today
          </h2>
          <p className="mt-4 leading-relaxed text-ink-500">
            Call, WhatsApp, or send us your details and we&apos;ll get back
            to you the same day.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="space-y-5">
              <InfoRow icon={PhoneIcon} label="Call Us">
                <a href={site.phoneHref} className="hover:text-brand-600">
                  {site.phone}
                </a>
              </InfoRow>
              <InfoRow icon={MailIcon} label="Email Us">
                <a href={`mailto:${site.email}`} className="hover:text-brand-600 break-all">
                  {site.email}
                </a>
              </InfoRow>
              <InfoRow icon={MapPinIcon} label="Visit Us">
                {site.address}
              </InfoRow>
              <InfoRow icon={ClockIcon} label="Working Hours">
                <div className="space-y-0.5">
                  {site.hours.map((h) => (
                    <p key={h.day}>
                      <span className="text-ink-700">{h.day}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </InfoRow>
            </div>

            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <WhatsappIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>

            <div className="mt-7 overflow-hidden rounded-2xl ring-1 ring-ink-100">
              <iframe
                title="Trustwell Chimney Repair & Service location"
                src={site.mapEmbedSrc}
                className="h-56 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-ink-100 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Full Name" name="name" placeholder="Your name" required />
                <Field
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  required
                />
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-ink-700">
                    Service Needed
                  </label>
                  <select
                    name="service"
                    defaultValue="Chimney Repair"
                    className="w-full rounded-lg border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  >
                    <option>Chimney Repair</option>
                    <option>Deep Cleaning &amp; Servicing</option>
                    <option>Installation</option>
                    <option>Reinstallation / Uninstallation</option>
                    <option>Motor &amp; Suction Repair</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-ink-700">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about the issue or the service you need"
                    className="w-full resize-none rounded-lg border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/30 transition-colors hover:bg-brand-700 sm:w-auto"
              >
                Send Request
              </button>

              {submitted && (
                <p className="mt-4 text-sm font-medium text-brand-600">
                  Thanks! Your email app should have opened with your request
                  &mdash; hit send, or just call us directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: (props: { className?: string }) => React.ReactElement;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink-100">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <Icon className="h-5 w-5" />
      </span>
      <div className="text-sm leading-relaxed text-ink-500">
        <p className="font-display text-sm font-bold text-ink-800">{label}</p>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-ink-700">
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
      />
    </div>
  );
}
