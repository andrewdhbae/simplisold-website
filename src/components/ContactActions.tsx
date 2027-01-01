import {
  formatPhoneDisplay,
  getContactPhone,
  getPhoneHref,
  getSmsHref,
} from "@/config/site";

type ContactActionsProps = {
  variant?: "header" | "form" | "footer";
};

export function ContactActions({ variant = "header" }: ContactActionsProps) {
  const phone = getContactPhone();
  const display = formatPhoneDisplay(phone);
  const telHref = getPhoneHref(phone);
  const smsHref = getSmsHref(phone);
  const callLabel = "Call Now";
  const textLabel = "Text Now";

  if (variant === "form") {
    return (
      <div className="rounded-2xl border border-line bg-ice px-3 py-2 text-center">
        <p className="text-sm font-semibold text-navy">Prefer to talk now?</p>
        <div className="mt-1.5 flex items-center justify-center gap-2">
          <a
            href={telHref}
            className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full border border-trust bg-white px-3.5 text-sm font-semibold text-trust transition hover:bg-ice"
          >
            Call Now
          </a>
          <a
            href={smsHref}
            className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full border border-trust bg-white px-3.5 text-sm font-semibold text-trust transition hover:bg-ice"
          >
            Text Now
          </a>
        </div>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={telHref}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 px-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Call {display}
        </a>
        <a
          href={smsHref}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 px-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Text {display}
        </a>
      </div>
    );
  }

  return (
    <div className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2">
      <a
        href={telHref}
        className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-line px-2.5 text-[13px] font-semibold text-navy transition hover:border-trust hover:text-trust sm:px-3 sm:text-sm"
      >
        {callLabel}
      </a>
      <a
        href={smsHref}
        className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-line px-2.5 text-[13px] font-semibold text-navy transition hover:border-trust hover:text-trust sm:px-3 sm:text-sm"
      >
        {textLabel}
      </a>
    </div>
  );
}
