import {
  formatPhoneDisplay,
  getContactPhone,
  getPhoneHref,
  siteConfig,
} from "@/config/site";

type PhoneAboveUrlProps = {
  tone?: "light" | "dark";
};

export function PhoneAboveUrl({ tone = "light" }: PhoneAboveUrlProps) {
  const phone = getContactPhone();
  const display = formatPhoneDisplay(phone);
  const telHref = getPhoneHref(phone);
  const phoneClass =
    tone === "dark"
      ? "text-[1.35rem] font-extrabold tabular-nums tracking-tight text-white sm:text-2xl"
      : "text-[1.35rem] font-extrabold tabular-nums tracking-tight text-navy sm:text-2xl";
  const urlClass =
    tone === "dark" ? "text-sm text-blue-100" : "text-sm text-slate";

  return (
    <div className="mt-4">
      <a href={telHref} className={`inline-flex min-h-11 items-center ${phoneClass}`}>
        {display}
      </a>
      <p className={`mt-1 ${urlClass}`}>{siteConfig.domain}</p>
    </div>
  );
}
