import type { ReactNode } from "react";
import {
  getBbbConfig,
  getGoogleReviewsConfig,
} from "@/config/site";
import { isSafeHttpUrl } from "@/lib/urls";

type HeroTrustProps = {
  variant?: "hero" | "footer";
};

export function HeroTrust({ variant = "hero" }: HeroTrustProps) {
  const google = getGoogleReviewsConfig();
  const bbb = getBbbConfig();
  const stacked = variant === "footer";
  const googleUrl =
    google.enabled && google.profileUrl && isSafeHttpUrl(google.profileUrl)
      ? google.profileUrl
      : null;
  const bbbUrl =
    bbb.enabled && bbb.profileUrl && isSafeHttpUrl(bbb.profileUrl)
      ? bbb.profileUrl
      : null;
  const googleHasScore = Boolean(google.rating && google.reviewCount);

  const googleLabel = googleHasScore
    ? `${google.rating} from ${google.reviewCount} Google reviews`
    : "Google Reviews";

  return (
    <div className="mt-4">
      <div
        className={
          stacked
            ? "flex w-full max-w-sm flex-col items-start gap-3 rounded-2xl border border-white/80 bg-white px-3.5 py-3 text-left shadow-[0_12px_28px_rgba(15,40,110,0.16)]"
            : "flex w-full flex-col items-start gap-3 rounded-2xl border border-white/80 bg-white px-3.5 py-3 text-left shadow-[0_12px_28px_rgba(15,40,110,0.16)] sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-4 sm:py-2.5"
        }
      >
        <TrustSide href={googleUrl} label={googleLabel}>
          <GoogleMark />
          <div className="min-w-0">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <GoldStar key={index} />
              ))}
            </div>
            <p className="mt-0.5 whitespace-nowrap text-sm font-semibold leading-5 text-navy">
              Google Reviews
            </p>
            {googleHasScore ? (
              <p className="text-xs leading-4 text-slate">
                {google.rating} · {google.reviewCount} reviews
              </p>
            ) : null}
          </div>
        </TrustSide>

        {stacked ? null : (
          <span
            className="hidden h-8 w-px shrink-0 bg-line sm:block"
            aria-hidden="true"
          />
        )}

        <TrustSide href={bbbUrl} label="BBB Accredited Business">
          <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#0A5B78] px-3 py-1.5 text-left text-white">
            <BbbTorch />
            <span className="text-sm font-bold tracking-wide">BBB</span>
            <span className="h-6 w-px bg-white/35" aria-hidden="true" />
            <span className="text-[11px] font-semibold leading-4">
              Accredited
              <br />
              Business
            </span>
          </span>
        </TrustSide>
      </div>
    </div>
  );
}

function TrustSide({
  href,
  label,
  children,
}: {
  href: string | null;
  label: string;
  children: ReactNode;
}) {
  const className = "flex max-w-full items-center gap-2.5 text-left";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        className={`${className} rounded-full transition hover:opacity-90`}
      >
        {children}
      </a>
    );
  }

  return (
    <div className={className} aria-label={label}>
      {children}
    </div>
  );
}

function GoogleMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );
}

function GoldStar() {
  return (
    <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
      <path
        fill="#F4B400"
        d="M10 1.6 12.47 7l5.93.54-4.5 3.9 1.36 5.8L10 14.3 4.74 17.24 6.1 11.44 1.6 7.54 7.53 7 10 1.6Z"
      />
    </svg>
  );
}

function BbbTorch() {
  return (
    <svg
      width="16"
      height="18"
      viewBox="0 0 16 18"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill="#F4B400"
        d="M8.1 1.2c.2 1.5-.3 2.5-1.2 3.4C5.6 5.8 5 7 5.2 8.4c.1.8.6 1.5 1.3 1.9-.9-.1-1.8-.7-2.2-1.6C3.4 10.4 4.6 12 6.4 12.4c-.3-1.1.1-2.1.9-2.8.4 1.3 1.4 2.1 2.6 2.4 1.7.4 3.1-.6 3.4-2.1.3-1.6-.6-2.8-1.6-3.8C10.6 5 10 3.7 10.3 2.2 9.4 2.8 8.7 2.2 8.1 1.2Z"
      />
      <path
        fill="#FFFFFF"
        d="M6.2 13.1h3.6l.5 1.3H5.7l.5-1.3Zm-.8 2h5.2v1.5H5.4V15.1Z"
      />
    </svg>
  );
}
