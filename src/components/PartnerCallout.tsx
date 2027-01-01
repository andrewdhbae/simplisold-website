import { getMailtoHref } from "@/config/site";

export function PartnerCallout() {
  return (
    <section className="border-y border-line bg-white py-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-trust">
            For Real Estate Agents & Estate Attorneys
          </p>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-slate">
            Representing a seller or settling an estate? We can review the
            property, share a written cash offer, and coordinate timing with the
            listing agent or estate attorney. If a traditional listing is the
            better path, we will say so.
          </p>
        </div>
        <a
          href={getMailtoHref()}
          className="inline-flex shrink-0 items-center justify-center rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy transition hover:border-trust hover:text-trust"
        >
          Email SimpliSold
        </a>
      </div>
    </section>
  );
}
