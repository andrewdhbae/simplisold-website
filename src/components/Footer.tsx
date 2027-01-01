import Link from "next/link";
import { HeroTrust } from "@/components/HeroTrust";
import { Logo } from "@/components/Logo";
import {
  formatPhoneDisplay,
  getContactPhone,
  getMailtoHref,
  getPhoneHref,
  getSmsHref,
  siteConfig,
} from "@/config/site";
import { markets } from "@/lib/markets";

export function Footer() {
  const phone = getContactPhone();
  const display = formatPhoneDisplay(phone);
  const telHref = getPhoneHref(phone);
  const smsHref = getSmsHref(phone);

  return (
    <footer className="bg-[#1E3A8A] pb-[calc(7.5rem+env(safe-area-inset-bottom))] text-left text-blue-50 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-left sm:gap-10 sm:px-6 sm:py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="min-w-0">
          <Logo inverted />
          <div className="mt-4 max-w-sm">
            <p className="text-base font-semibold leading-6 text-white">
              Selling made simple.
            </p>
            <p className="mt-1 text-sm leading-5 text-[#BFDBFE]">
              Direct Cash Home Buyers Since 2007
            </p>
          </div>
          <div className="mt-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <a
                href={telHref}
                className="inline-flex min-h-11 items-center text-[1.35rem] font-extrabold tabular-nums tracking-tight text-white sm:text-2xl"
              >
                {display}
              </a>
              <div className="flex items-center gap-2">
                <a
                  href={telHref}
                  className="inline-flex min-h-9 items-center justify-center rounded-full border border-white/40 px-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Call
                </a>
                <a
                  href={smsHref}
                  className="inline-flex min-h-9 items-center justify-center rounded-full border border-white/40 px-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Text
                </a>
              </div>
            </div>
            <p className="mt-1 text-sm text-blue-100">{siteConfig.domain}</p>
          </div>
          <p className="mt-3 text-sm">
            <span className="text-blue-100">Email: </span>
            <a href={getMailtoHref()} className="inline-flex min-h-11 items-center font-semibold text-white hover:underline md:min-h-0">
              {siteConfig.email}
            </a>
          </p>
          <HeroTrust variant="footer" />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
            Local pages
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
            {markets.slice(0, 6).map((market) => (
              <li key={market.slug}>
                <Link href={`/markets/${market.slug}`} className="inline-flex min-h-11 items-center hover:text-white md:min-h-0">
                  {market.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
            Company
          </p>
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              <Link href="/#how-it-works" className="inline-flex min-h-11 items-center hover:text-white md:min-h-0">
                How It Works
              </Link>
            </li>
            <li>
              <Link href="/#offer-math" className="inline-flex min-h-11 items-center hover:text-white md:min-h-0">
                Offer Math
              </Link>
            </li>
            <li>
              <Link href="/#compare" className="inline-flex min-h-11 items-center hover:text-white md:min-h-0">
                Compare
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white md:min-h-0">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-white md:min-h-0">
                Terms of Service
              </Link>
            </li>
          </ul>
          <p className="mt-6 text-xs leading-5 text-blue-100">
            SMS: If you opt in, SimpliSold may text you about your cash offer
            inquiry. Msg frequency varies. Msg & data rates may apply. Reply
            STOP to opt out. Reply HELP for help. Consent is not a condition of
            purchase.
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-blue-100 sm:px-6">
          © 2026 {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
