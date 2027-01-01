"use client";

import { useMemo, useState } from "react";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

const COMMISSION_RATE = 0.06;
const CLOSING_RATE = 0.02;
const HOLDING_MONTHS = 2.5;
const MONTHLY_HOLDING_RATE = 0.007;

export function NetProceedsCalculator() {
  const [homeValue, setHomeValue] = useState(425000);
  const [repairBudget, setRepairBudget] = useState(28000);

  const figures = useMemo(() => {
    const commission = homeValue * COMMISSION_RATE;
    const closing = homeValue * CLOSING_RATE;
    const holding = homeValue * MONTHLY_HOLDING_RATE * HOLDING_MONTHS;
    const listingCosts = commission + closing + repairBudget + holding;
    const listingNet = homeValue - listingCosts;

    return {
      commission,
      closing,
      holding,
      listingCosts,
      listingNet,
    };
  }, [homeValue, repairBudget]);

  return (
    <div className="rounded-3xl border border-line bg-white p-4 shadow-blue sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
        Illustrative calculator
      </p>
      <h3 className="mt-2 font-display text-2xl text-navy">
        Net proceeds comparison
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate">
        Adjust the estimated home value and repair budget. These figures are
        examples only. They are not an appraisal, a cash offer, or a promise of
        proceeds.
      </p>

      <div className="mt-6 space-y-5">
        <label className="block">
          <span className="flex items-center justify-between text-sm font-semibold text-navy">
            Estimated home value
            <span>{formatCurrency(homeValue)}</span>
          </span>
          <input
            type="range"
            min={150000}
            max={1500000}
            step={5000}
            value={homeValue}
            onChange={(event) => setHomeValue(Number(event.target.value))}
            className="mt-3 h-11 w-full rounded-full bg-ice accent-trust [color-scheme:light]"
          />
        </label>
        <label className="block">
          <span className="flex items-center justify-between text-sm font-semibold text-navy">
            Repair and prep budget
            <span>{formatCurrency(repairBudget)}</span>
          </span>
          <input
            type="range"
            min={0}
            max={150000}
            step={1000}
            value={repairBudget}
            onChange={(event) => setRepairBudget(Number(event.target.value))}
            className="mt-3 h-11 w-full rounded-full bg-ice accent-trust [color-scheme:light]"
          />
        </label>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-ice p-4">
          <p className="text-sm font-semibold text-navy">Traditional listing costs</p>
          <dl className="mt-3 space-y-2 text-sm text-slate">
            <div className="flex justify-between gap-3">
              <dt>Agent fees (6%)</dt>
              <dd className="font-semibold text-navy">
                {formatCurrency(figures.commission)}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>Seller closing costs (~2%)</dt>
              <dd className="font-semibold text-navy">
                {formatCurrency(figures.closing)}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>Repairs and prep</dt>
              <dd className="font-semibold text-navy">
                {formatCurrency(repairBudget)}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>Holding costs (~2.5 months)</dt>
              <dd className="font-semibold text-navy">
                {formatCurrency(figures.holding)}
              </dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-line pt-3 text-sm">
            Estimated listing costs:{" "}
            <span className="font-semibold text-navy">
              {formatCurrency(figures.listingCosts)}
            </span>
          </p>
          <p className="mt-1 text-sm">
            Illustrative net after those costs:{" "}
            <span className="font-semibold text-navy">
              {formatCurrency(figures.listingNet)}
            </span>
          </p>
        </div>

        <div
          className="rounded-xl p-4 text-white"
          style={{
            backgroundImage: "linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)",
          }}
        >
          <p className="text-sm font-semibold">SimpliSold cash sale</p>
          <dl className="mt-3 space-y-2 text-sm text-blue-100">
            <div className="flex justify-between gap-3">
              <dt>Agent commissions</dt>
              <dd className="font-semibold text-white">$0</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>Seller closing costs</dt>
              <dd className="font-semibold text-white">$0 — we cover them</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>Repairs required</dt>
              <dd className="font-semibold text-white">$0 — sold as-is</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>Months of holding</dt>
              <dd className="font-semibold text-white">As little as 14 days</dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-white/15 pt-3 text-sm text-blue-100">
            Your cash-sale net equals the written offer. A cash offer is
            typically lower than a fully prepared listing price. Request an
            offer to compare real numbers for your house.
          </p>
        </div>
      </div>
    </div>
  );
}
