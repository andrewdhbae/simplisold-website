import Image from "next/image";

const propertyTypes = [
  "Single-family homes",
  "Inherited homes",
  "Mobile and manufactured homes",
  "Land and lots",
  "Small multifamily (2 to 4 units)",
] as const;

const situations = [
  {
    title: "Inherited / probate property",
    body: "Settle an estate without repairing, staging, or coordinating showings from out of town. We can work with heirs and the estate attorney on timing.",
  },
  {
    title: "A simpler timeline",
    body: "If you need a clearer path than a traditional listing, we will review the property and tell you plainly whether a written cash offer can fit your schedule.",
  },
  {
    title: "Tired landlord / tenant issues",
    body: "Sell a rental as-is, including properties with tenants in place. Share the lease details and we will factor occupancy into the offer.",
  },
  {
    title: "Major repairs, code violations, or fire damage",
    body: "You do not need to fix the roof, clear a code case, or restore a damaged house before requesting an offer. We buy in the current condition.",
  },
  {
    title: "Divorce or life transition",
    body: "When two owners need a clean split, a written cash offer and a chosen close date can be simpler than months of listing uncertainty.",
  },
  {
    title: "Relocating or vacant home",
    body: "If you already moved, or the house is sitting empty, skip the holding costs of a traditional sale and close on a date that matches your next step.",
  },
];

export function Situations() {
  return (
    <section className="bg-ice py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-white shadow-blue">
            <Image
              src="/images/situations-home.jpg"
              alt="Dated single-story home with a dry lawn that needs cosmetic work"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
              Situations we help with
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl text-navy sm:text-4xl">
              We buy properties strictly as-is
            </h2>
            <p className="mt-4 max-w-2xl text-slate">
              Occupied, vacant, inherited, tenant-occupied, or in need of
              repairs — start with a clear written offer and decide from there.
              You’ll talk to a real local person, not a call center.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {propertyTypes.map((type) => (
                <li
                  key={type}
                  className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-navy"
                >
                  {type}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-slate">
              Every property type is bought strictly as-is.
            </p>
          </div>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {situations.map((item) => (
            <article key={item.title} className="rounded-3xl bg-white p-6 shadow-blue">
              <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
