"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  FileX2,
  GitCompareArrows,
  Minus,
} from "lucide-react";
import { useKitchenStore } from "@/context/KitchenStoreContext";

export function ComparisonPanel() {
  const { salesHistory, getSalesByDate, todayIso } = useKitchenStore();
  const [dateA, setDateA] = useState<string>("2026-11-27");
  const [dateB, setDateB] = useState<string>("2026-12-06");

  const availableDates = useMemo(
    () => Object.keys(salesHistory).sort(),
    [salesHistory]
  );

  const recordA = getSalesByDate(dateA);
  const recordB = getSalesByDate(dateB);

  const comparison = useMemo(() => {
    if (!recordA || !recordB) return null;

    const moneyDiff = recordB.grandTotal - recordA.grandTotal;
    const qtyDiff = recordB.grandQuantity - recordA.grandQuantity;
    const growthPct =
      recordA.grandTotal > 0
        ? ((moneyDiff / recordA.grandTotal) * 100)
        : recordB.grandTotal > 0
        ? 100
        : 0;

    // Merge all product names across both dates
    const productNames = Array.from(
      new Set([
        ...recordA.items.map((i) => i.productName),
        ...recordB.items.map((i) => i.productName),
      ])
    );

    const productRows = productNames.map((name) => {
      const a = recordA.items.find((i) => i.productName === name);
      const b = recordB.items.find((i) => i.productName === name);
      const qtyA = a?.quantity ?? 0;
      const qtyB = b?.quantity ?? 0;
      const amtA = a?.totalAmount ?? 0;
      const amtB = b?.totalAmount ?? 0;
      const amtDiff = amtB - amtA;
      const pct = amtA > 0 ? (amtDiff / amtA) * 100 : amtB > 0 ? 100 : 0;

      return {
        name,
        qtyA,
        qtyB,
        amtA,
        amtB,
        amtDiff,
        pct,
      };
    });

    const maxAmount = Math.max(
      ...productRows.flatMap((r) => [r.amtA, r.amtB]),
      1
    );

    return {
      moneyDiff,
      qtyDiff,
      growthPct,
      productRows,
      maxAmount,
    };
  }, [recordA, recordB]);

  return (
    <div className="space-y-8">
      {/* Two-Date Selector Header */}
      <div className="rounded-3xl ember-card p-6 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-[#C7FF3D]">
              <GitCompareArrows className="h-3.5 w-3.5" />
              TWO-DATE SALES COMPARISON (DEMO)
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)] mt-1">
              Compare Any Two Sales Dates
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              Compare total revenue, quantity, growth/decrease percentage, and product-wise performance.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setDateA("2026-11-27");
                setDateB("2026-12-06");
              }}
              className="rounded-xl border border-[#C7FF3D]/40 bg-[#C7FF3D]/10 px-3.5 py-2 text-xs font-bold text-[#C7FF3D] hover:bg-[#C7FF3D] hover:text-[#090909] transition-colors cursor-pointer"
            >
              Day 1 vs Day 10 Sample (+60%)
            </button>
            <button
              type="button"
              onClick={() => {
                setDateA("2026-12-02");
                setDateB(todayIso);
              }}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Sample Report vs Today
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[var(--border-subtle)]">
          <div>
            <label
              htmlFor="compare-date-a"
              className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
            >
              First Selected Date (Baseline)
            </label>
            <input
              id="compare-date-a"
              type="date"
              value={dateA}
              onChange={(e) => setDateA(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 font-mono-num text-sm font-bold text-[var(--text-primary)] focus:border-[#FF5A1F] focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {availableDates.map((d) => (
                <button
                  key={`a-${d}`}
                  type="button"
                  onClick={() => setDateA(d)}
                  className={`rounded-lg px-2 py-1 font-mono-num text-[10px] font-bold cursor-pointer ${
                    dateA === d
                      ? "bg-[#FF5A1F] text-white"
                      : "bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="compare-date-b"
              className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
            >
              Second Selected Date (Compare To)
            </label>
            <input
              id="compare-date-b"
              type="date"
              value={dateB}
              onChange={(e) => setDateB(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 font-mono-num text-sm font-bold text-[var(--text-primary)] focus:border-[#FF5A1F] focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {availableDates.map((d) => (
                <button
                  key={`b-${d}`}
                  type="button"
                  onClick={() => setDateB(d)}
                  className={`rounded-lg px-2 py-1 font-mono-num text-[10px] font-bold cursor-pointer ${
                    dateB === d
                      ? "bg-[#C7FF3D] text-[#090909]"
                      : "bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {!comparison || !recordA || !recordB ? (
        <div className="rounded-3xl ember-card p-12 text-center space-y-3">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <FileX2 className="h-7 w-7 text-[#FF5A1F]" />
          </div>
          <h3 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
            No Records Available For Comparison
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            {!recordA && !recordB
              ? `Neither ${dateA} nor ${dateB} has recorded sales.`
              : !recordA
              ? `No records exist for ${dateA}.`
              : `No records exist for ${dateB}.`}{" "}
            Choose two dates from the sample date chips above.
          </p>
        </div>
      ) : (
        <>
          {/* Grand Comparison Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl ember-card p-5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                First Date ({recordA.date})
              </span>
              <p className="mt-2 font-mono-num text-2xl font-extrabold text-[var(--text-primary)]">
                ₹{recordA.grandTotal.toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-1 font-mono-num">
                {recordA.grandQuantity} items sold
              </p>
            </div>

            <div className="rounded-2xl ember-card p-5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Second Date ({recordB.date})
              </span>
              <p className="mt-2 font-mono-num text-2xl font-extrabold text-[var(--text-primary)]">
                ₹{recordB.grandTotal.toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-1 font-mono-num">
                {recordB.grandQuantity} items sold
              </p>
            </div>

            <div className="rounded-2xl ember-card p-5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Sales Difference
              </span>
              <p
                className={`mt-2 font-mono-num text-2xl font-extrabold ${
                  comparison.moneyDiff > 0
                    ? "text-[#C7FF3D]"
                    : comparison.moneyDiff < 0
                    ? "text-[#FF5A1F]"
                    : "text-[var(--text-primary)]"
                }`}
              >
                {comparison.moneyDiff >= 0 ? "+" : "-"}₹
                {Math.abs(comparison.moneyDiff).toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-1 font-mono-num">
                Qty diff: {comparison.qtyDiff >= 0 ? "+" : ""}
                {comparison.qtyDiff} items
              </p>
            </div>

            <div className="rounded-2xl ember-card p-5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Growth / Decrease
              </span>
              <div className="mt-2 flex items-center gap-2">
                {comparison.growthPct > 0 ? (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-[#C7FF3D]/15 px-3 py-1 font-mono-num text-xl font-extrabold text-[#C7FF3D]">
                    <ArrowUpRight className="h-5 w-5" />+
                    {comparison.growthPct.toFixed(1)}%
                  </span>
                ) : comparison.growthPct < 0 ? (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-[#FF5A1F]/15 px-3 py-1 font-mono-num text-xl font-extrabold text-[#FF5A1F]">
                    <ArrowDownRight className="h-5 w-5" />
                    {comparison.growthPct.toFixed(1)}%
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-[var(--bg-surface)] px-3 py-1 font-mono-num text-xl font-extrabold text-[var(--text-secondary)]">
                    <Minus className="h-5 w-5" />
                    0.0%
                  </span>
                )}
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5">
                {comparison.moneyDiff > 0
                  ? "Sales increased"
                  : comparison.moneyDiff < 0
                  ? "Sales decreased"
                  : "Unchanged"}
              </p>
            </div>
          </div>

          {/* Product-Wise Visual & Tabular Comparison */}
          <div className="rounded-3xl ember-card p-6 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Product-Wise Comparison ({recordA.date} vs {recordB.date})
              </h3>
              <div className="flex items-center gap-4 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#FF5A1F]" />
                  {recordA.date}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#C7FF3D]" />
                  {recordB.date}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {comparison.productRows.map((row) => {
                const wA = Math.round((row.amtA / comparison.maxAmount) * 100);
                const wB = Math.round((row.amtB / comparison.maxAmount) * 100);
                return (
                  <div
                    key={row.name}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {row.name}
                      </span>
                      <span
                        className={`font-mono-num text-xs font-bold ${
                          row.amtDiff > 0
                            ? "text-[#C7FF3D]"
                            : row.amtDiff < 0
                            ? "text-[#FF5A1F]"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        {row.amtDiff >= 0 ? "+" : "-"}₹
                        {Math.abs(row.amtDiff).toLocaleString("en-IN")} (
                        {row.pct >= 0 ? "+" : ""}
                        {row.pct.toFixed(0)}%)
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3 text-[11px]">
                        <span className="w-24 font-mono-num text-[var(--text-muted)] shrink-0">
                          {row.qtyA} qty · ₹{row.amtA.toLocaleString("en-IN")}
                        </span>
                        <div className="h-2.5 flex-1 rounded-full bg-black/20 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${wA}%` }}
                            transition={{ duration: 0.45 }}
                            className="h-full rounded-full bg-[#FF5A1F]"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-[11px]">
                        <span className="w-24 font-mono-num text-[var(--text-primary)] font-semibold shrink-0">
                          {row.qtyB} qty · ₹{row.amtB.toLocaleString("en-IN")}
                        </span>
                        <div className="h-2.5 flex-1 rounded-full bg-black/20 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${wB}%` }}
                            transition={{ duration: 0.45 }}
                            className="h-full rounded-full bg-[#C7FF3D]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
