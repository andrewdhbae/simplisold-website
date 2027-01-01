import type { CSSProperties } from "react";
import { NetProceedsCalculator } from "@/components/NetProceedsCalculator";

const simpliSoldGradient =
  "linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)";

function simpliSoldColumnStyle(index: number, rowCount: number): CSSProperties {
  return {
    backgroundImage: simpliSoldGradient,
    backgroundRepeat: "no-repeat",
    backgroundSize: `100% ${rowCount * 100}%`,
    backgroundPosition: `0 ${rowCount === 1 ? 0 : (index / (rowCount - 1)) * 100}%`,
  };
}

const rows = [
  {
    label: "Commissions",
    listing: "Typically 5–6%",
    cash: "$0",
  },
  {
    label: "Closing Costs",
    listing: "Often about 1–3%",
    cash: "We cover standard seller costs",
  },
  {
    label: "Repairs",
    listing: "Usually expected by buyers",
    cash: "None — we buy as-is",
  },
  {
    label: "Showings",
    listing: "Repeated showings and open houses",
    cash: "One walkthrough",
  },
  {
    label: "Financing Fall-Through Risk",
    listing: "Higher — appraisal and loan can fail",
    cash: "Low — cash, no loan contingency",
  },
  {
    label: "Closing Timeline",
    listing: "Often 90–115+ days",
    cash: "As little as 14 days",
  },
];

export function Compare() {
  return (
    <section id="compare" className="bg-white py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
          Compare your options
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-[1.7rem] leading-tight text-navy sm:text-4xl">
          Traditional agent listing vs. selling to SimpliSold
        </h2>
        <p className="mt-4 max-w-2xl text-slate">
          Listing can reach a higher sale price when the house is ready and you
          have time. A cash sale trades some of that price for speed, certainty,
          and zero prep. Use the table and calculator to see the cost side of
          that choice.
        </p>

        <div className="mt-6 space-y-3 md:hidden">
          {rows.map((row) => (
            <article
              key={row.label}
              className="rounded-2xl border border-line bg-white p-4 text-left shadow-[0_8px_20px_rgba(30,64,175,0.06)]"
            >
              <h3 className="text-sm font-semibold text-navy">{row.label}</h3>
              <dl className="mt-3 space-y-3">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">
                    Traditional Agent Listing
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-slate">{row.listing}</dd>
                </div>
                <div
                  className="rounded-xl px-3 py-2 text-white"
                  style={{ backgroundImage: simpliSoldGradient }}
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#BFDBFE]">
                    Selling to SimpliSold
                  </dt>
                  <dd className="mt-1 text-sm font-medium leading-6 text-white">{row.cash}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-8 hidden overflow-hidden rounded-3xl border border-line md:block">
          <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
            <thead className="bg-trust text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">What you are comparing</th>
                <th className="px-4 py-3 font-semibold">Traditional Agent Listing</th>
                <th className="border-l border-white/25 px-4 py-3 font-semibold">
                  Selling to SimpliSold
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr
                  key={row.label}
                  className={index % 2 === 0 ? "bg-white" : "bg-ice/70"}
                >
                  <th className="px-4 py-3 font-semibold text-navy">{row.label}</th>
                  <td className="px-4 py-3 text-slate">{row.listing}</td>
                  <td
                    className="border-l border-white/20 px-4 py-3 font-medium text-white"
                    style={simpliSoldColumnStyle(index, rows.length)}
                  >
                    {row.cash}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8">
          <NetProceedsCalculator />
        </div>
      </div>
    </section>
  );
}
