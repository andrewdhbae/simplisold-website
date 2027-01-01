const stats = [
  {
    value: "Since 2016",
    label: "Direct cash home buyers",
  },
  {
    value: "400+",
    label: "Properties closed",
  },
  {
    value: "24 hours",
    label: "Written cash offer",
  },
  {
    value: "14 days",
    label: "Close in as little as 14 days",
  },
] as const;

export function StatsStrip() {
  return (
    <section
      className="border-b border-line bg-white"
      aria-label="SimpliSold experience and closing stats"
    >
      <div className="mx-auto grid max-w-6xl gap-3 px-4 py-5 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-line bg-ice px-4 py-4 text-center shadow-[0_8px_20px_rgba(30,64,175,0.06)]"
          >
            <p className="font-display text-2xl tracking-tight text-navy sm:text-[1.7rem]">
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-medium leading-5 text-slate">
              {stat.label}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
