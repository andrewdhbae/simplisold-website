"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getContactPhone,
  getPhoneHref,
  getSmsHref,
} from "@/config/site";

export function MobileBottomBar() {
  const phone = getContactPhone();
  const telHref = getPhoneHref(phone);
  const smsHref = getSmsHref(phone);
  const [ready, setReady] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById("hero-form");
    if (!form) {
      setFormVisible(false);
      setReady(true);
      return;
    }

    const rect = form.getBoundingClientRect();
    setFormVisible(rect.bottom > 0 && rect.top < window.innerHeight);
    setReady(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFormVisible(entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  const hidden = !ready || formVisible;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 px-3 pt-2 shadow-[0_-10px_28px_rgba(30,64,175,0.14)] backdrop-blur transition-[opacity,transform] duration-300 ease-out md:hidden ${
        hidden
          ? "pointer-events-none translate-y-full opacity-0"
          : "translate-y-0 opacity-100"
      }`}
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      aria-hidden={hidden}
      inert={hidden ? true : undefined}
    >
      <nav
        className="mx-auto grid max-w-6xl grid-cols-3 gap-2"
        aria-label="Mobile contact actions"
      >
        <a
          href={telHref}
          className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-trust bg-white px-1.5 text-[12px] font-semibold text-trust min-[390px]:px-2 min-[390px]:text-[13px]"
        >
          Call Now
        </a>
        <a
          href={smsHref}
          className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-trust bg-white px-1.5 text-[12px] font-semibold text-trust min-[390px]:px-2 min-[390px]:text-[13px]"
        >
          Text Now
        </a>
        <Link
          href="/#hero-form"
          className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-trust px-1.5 text-[12px] font-semibold text-white min-[390px]:px-2 min-[390px]:text-[13px]"
        >
          Get My Free Offer
        </Link>
      </nav>
    </div>
  );
}
