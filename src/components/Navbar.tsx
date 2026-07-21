"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { MenuIcon, PhoneIcon, XIcon } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur shadow-md shadow-ink-900/5"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white shadow-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M6 3h12l1.5 6H4.5L6 3z" />
              <path d="M5 10h14l1 4H4l1-4z" opacity="0.75" />
              <path d="M3.5 15.5h17L22 21H2l1.5-5.5z" />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <span
              className={`font-display text-lg font-bold tracking-tight ${
                scrolled ? "text-ink-800" : "text-white"
              }`}
            >
              {site.name}
            </span>
            <span
              className={`text-[11px] font-medium uppercase tracking-wider ${
                scrolled ? "text-ink-400" : "text-white/75"
              }`}
            >
              {site.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-brand-500 ${
                scrolled ? "text-ink-600" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.phoneHref}
            className={`flex items-center gap-2 text-sm font-semibold ${
              scrolled ? "text-ink-700" : "text-white"
            }`}
          >
            <PhoneIcon className="h-4 w-4 text-brand-500" />
            {site.phone}
          </a>
          <a
            href={site.phoneHref}
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/30 transition-colors hover:bg-brand-700"
          >
            Call Now
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className={`flex h-10 w-10 items-center justify-center rounded-lg lg:hidden ${
            scrolled ? "text-ink-700" : "text-white"
          }`}
        >
          {open ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink-100 bg-white px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-ink-50"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={site.phoneHref}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white"
          >
            <PhoneIcon className="h-4 w-4" />
            Call {site.phone}
          </a>
        </div>
      )}
    </header>
  );
}
