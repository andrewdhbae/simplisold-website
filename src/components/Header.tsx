"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getContactPhone, getPhoneHref, navLinks } from "@/config/site";
import { ContactActions } from "@/components/ContactActions";
import { Logo } from "@/components/Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const compact = pathname === "/offer";
  const telHref = getPhoneHref(getContactPhone());

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-6xl flex-nowrap items-center justify-between gap-2 px-3 sm:h-[4.25rem] sm:gap-4 sm:px-6">
        <Logo />

        {compact ? (
          <div className="ml-auto flex items-center">
            <div className="max-md:hidden md:contents">
              <ContactActions variant="header" />
            </div>
          </div>
        ) : (
          <>
            <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-slate transition hover:text-trust"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <ContactActions variant="header" />
              <a
                href="#hero-form"
                className="inline-flex min-h-11 items-center rounded-full bg-trust px-4 py-2 text-sm font-semibold text-white shadow-blue transition hover:bg-trust-bright"
              >
                Get My Free Offer
              </a>
            </div>

            <div className="ml-auto flex min-w-0 items-center gap-1.5 lg:hidden">
              <div className="max-md:hidden md:contents">
                <ContactActions variant="header" />
              </div>
              <a
                href={telHref}
                aria-label="Call (855) 780-0775"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-white text-trust md:hidden"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M7.2 3.8c.4-.4 1-.5 1.5-.3l2.2 1c.5.2.8.7.8 1.2v2.1c0 .4-.2.8-.5 1.1L10 10.1c.8 1.6 2.3 3.1 3.9 3.9l1.2-1.2c.3-.3.7-.5 1.1-.5h2.1c.5 0 1 .3 1.2.8l1 2.2c.2.5.1 1.1-.3 1.5l-1.3 1.3c-.4.4-1 .6-1.6.5-3.3-.5-6.4-2.4-8.8-4.8S4.4 8.6 3.9 5.3c-.1-.6.1-1.2.5-1.6L7.2 3.8Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <button
                type="button"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-navy"
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => setOpen((value) => !value)}
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {open ? (
                    <path
                      d="M6 6l12 12M18 6 6 18"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  ) : (
                    <path
                      d="M4 7h16M4 12h16M4 17h16"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  )}
                </svg>
              </button>
            </div>
          </>
        )}
      </div>

      {!compact && open ? (
        <div id="mobile-nav" className="border-t border-line bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center rounded-lg px-2 text-base font-medium text-navy"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="#hero-form"
              className="mt-1 inline-flex min-h-11 items-center justify-center rounded-full bg-trust px-4 text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Get My Free Offer
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
