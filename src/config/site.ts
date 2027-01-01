export const siteConfig = {
  name: "SimpliSold",
  legalName: "SimpliSold",
  domain: "simplisoldusa.com",
  url: "https://simplisoldusa.com",
  email: "contact@simplisoldusa.com",
  phoneDisplay: "(855) 780-0775",
  phoneTel: "tel:+18557800775",
  phoneSms: "sms:+18557800775",
  tagline: "Selling made simple.",
  description:
    "Selling made simple. SimpliSold is a direct cash home buyer. Get a fair written cash offer in 24 hours, sell strictly as-is, and close in as little as 14 days or on your timeline.",
} as const;

export const navLinks = [
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#offer-math", label: "Offer Math" },
  { href: "/#compare", label: "Compare" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const propertyConditions = [
  { value: "move-in-ready", label: "Move-in Ready" },
  { value: "minor-work", label: "Needs Minor Work" },
  { value: "major-repairs", label: "Needs Major Repairs" },
  { value: "vacant-inherited", label: "Vacant or Inherited" },
] as const;

export type PropertyCondition = (typeof propertyConditions)[number]["value"];

export const asSeenOnNetworks = ["ABC", "NBC", "FOX", "CBS"] as const;

export type PressLogo = {
  name: string;
  src: string;
  href?: string;
};

/** Add earned press logos here later. Leave empty to hide the press row. */
export const pressLogos: PressLogo[] = [];

export type GoogleReviewsConfig = {
  enabled: boolean;
  profileUrl: string;
  rating: string;
  reviewCount: string;
};

export type BbbConfig = {
  enabled: boolean;
  profileUrl: string;
  accredited: boolean;
};

function readPublicFlag(value: string | undefined): boolean {
  return value?.trim().toLowerCase() === "true";
}

export function getGoogleReviewsConfig(): GoogleReviewsConfig {
  return {
    enabled: readPublicFlag(process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_ENABLED),
    profileUrl: process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL?.trim() ?? "",
    rating: process.env.NEXT_PUBLIC_GOOGLE_RATING?.trim() ?? "",
    reviewCount: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_COUNT?.trim() ?? "",
  };
}

export function getBbbConfig(): BbbConfig {
  return {
    enabled: readPublicFlag(process.env.NEXT_PUBLIC_BBB_ENABLED),
    profileUrl: process.env.NEXT_PUBLIC_BBB_PROFILE_URL?.trim() ?? "",
    accredited: readPublicFlag(process.env.NEXT_PUBLIC_BBB_ACCREDITED),
  };
}

export function shouldShowTrustPlaceholders(): boolean {
  if (readPublicFlag(process.env.NEXT_PUBLIC_SHOW_TRUST_PLACEHOLDERS)) {
    return true;
  }
  return process.env.NODE_ENV !== "production";
}

export function getContactPhone(): string {
  const raw = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim();
  if (raw) return raw;
  return siteConfig.phoneDisplay;
}

function toUsDialNumber(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return null;
}

export function getPhoneHref(phone: string = getContactPhone()): string {
  const dial = toUsDialNumber(phone);
  if (!dial || phone === siteConfig.phoneDisplay) {
    return siteConfig.phoneTel;
  }
  return `tel:${dial}`;
}

export function getSmsHref(phone: string = getContactPhone()): string {
  const dial = toUsDialNumber(phone);
  if (!dial || phone === siteConfig.phoneDisplay) {
    return siteConfig.phoneSms;
  }
  return `sms:${dial}`;
}

export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return `(${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return phone;
}

export function getMailtoHref(): string {
  return `mailto:${siteConfig.email}`;
}
