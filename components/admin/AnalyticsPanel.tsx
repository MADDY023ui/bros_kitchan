"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Calendar,
  FileX2,
  IndianRupee,
  Package,
  TrendingUp,
} from "lucide-react";
import { AnimatedCounter } from "@/components/MotionPrimitives";
import { useKitchenStore } from "@/context/KitchenStoreContext";
import { BUSINESS_START_YEAR } from "@/lib/mockData";

export function AnalyticsPanel() {
  const { todayIso, currentYear, salesHistory, getSalesByDate } = useKitchenStore();
  const [manualYear, setManualYear] = useState<number | null>(null);
  const [manualDate, setManualDate] = useState<string | null>(null);

  const selectedYear = manualYear ?? currentYear;
  const selectedDate = manualDate ?? todayIso;

  const yearOptions = useMemo(() => {
    const start = Math.min(BUSINESS_START_YEAR, currentYear);
    const years: number[] = [];
    for (let y = start; y <= currentYear; y++) {
      years.push(y);
    }
    return years;
  }, [currentYear]);

  const handleYearChange = (year: number) => {
    setManualYear(year);
    const [, month = "12", day = "01"] = selectedDate.split("-");
    setManualDate(`${year}-${month}-${day}`);
  };

  const record = getSalesByDate(selectedDate);

  const maxProductAmount = useMemo(() => {
    if (!record || record.items.length === 0) return 1;
    return Math.max(...record.items.map((i) => i.totalAmount), 1);
  }, [record]);

  const topProduct = useMemo(() => {
    if (!record || record.items.length === 0) return null;
    return [...record.items].sort((a, b) => b.totalAmount - a.totalAmount)[0];
  }, [record]);

  const availableDates = useMemo(
    () => Object.keys(salesHistory).sort().reverse(),
    [salesHistory]
  );

  return (
    <div className="space-y-8">
      {/* Date & Year Controls */}
      <div className="rounded-3xl ember-card p-6 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-[#C7FF3D]">
              <Calendar className="h-3.5 w-3.5" />
              DAILY SALES HISTORY (DEMO DATA)
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)] mt-1">
              Date &amp; Year Sales Dashboard
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              Defaults automatically to today ({todayIso}) and current year ({currentYear}). Old irrelevant years like 1898 are excluded.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label
                htmlFor="analytics-year"
                className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1"
              >
                Year
              </label>
              <select
                id="analytics-year"
                value={selectedYear}
                onChange={(e) => handleYearChange(Number(e.target.value))}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono-num text-sm font-bold text-[var(--text-primary)] focus:border-[#FF5A1F] focus:outline-none"
              >
                {yearOptions.map((yr) => (
                  <option key={yr} value={yr} className="bg-[#111111] text-white">
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="analytics-date"
                className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1"
              >
                Select Date
              </label>
              <input
                id="analytics-date"
                type="date"
                value={selectedDate}
                min={`${BUSINESS_START_YEAR}-01-01`}
                max={`${currentYear + 1}-12-31`}
                onChange={(e) => {
                  setManualDate(e.target.value);
                  const yr = Number(e.target.value.split("-")[0]);
                  if (yr >= BUSINESS_START_YEAR && yr <= currentYear) {
                    setManualYear(yr);
                  }
                }}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono-num text-sm font-bold text-[var(--text-primary)] focus:border-[#FF5A1F] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Quick Demo Date Selector Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-subtle)]">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mr-1">
            Sample Dates:
          </span>
          {availableDates.map((d) => {
            const active = selectedDate === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setManualDate(d)}
                className={`rounded-xl px-3 py-1.5 font-mono-num text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#FF5A1F] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#FF5A1F]/50"
                }`}
              >
                {d === todayIso ? `${d} (Today)` : d}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setManualDate(`${currentYear}-12-28`)}
            className={`rounded-xl px-3 py-1.5 font-mono-num text-xs font-bold transition-colors cursor-pointer ${
              selectedDate === `${currentYear}-12-28`
                ? "bg-zinc-700 text-white"
                : "border border-dashed border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {currentYear}-12-28 (Test Future / No Records)
          </button>
        </div>
      </div>

      {/* No Records State vs Active Data */}
      {!record || record.items.length === 0 ? (
        <div className="rounded-3xl ember-card p-14 text-center space-y-3">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <FileX2 className="h-7 w-7 text-[#FF5A1F]" />
          </div>
          <h3 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
            No Records
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            No sales records exist for{" "}
            <span className="font-mono-num font-bold text-[var(--text-primary)]">
              {selectedDate}
            </span>
            . Future or unrecorded dates intentionally show &ldquo;No Records&rdquo; instead of fake numbers.
          </p>
        </div>
      ) : (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl ember-card p-5">
              <div className="flex items-center justify-between text-[var(--text-muted)] mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  Total Quantity
                </span>
                <Package className="h-4 w-4 text-[#C7FF3D]" />
              </div>
              <AnimatedCounter
                value={record.grandQuantity}
                suffix=" bowls"
                className="text-3xl font-extrabold text-[var(--text-primary)]"
              />
              <p className="text-[11px] text-[var(--text-muted)] mt-1">
                {record.label ?? "Demonstration record"}
              </p>
            </div>

            <div className="rounded-2xl ember-card p-5 border border-[#FF5A1F]/35">
              <div className="flex items-center justify-between text-[var(--text-muted)] mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  Grand Total
                </span>
                <IndianRupee className="h-4 w-4 text-[#FF5A1F]" />
              </div>
              <AnimatedCounter
                value={record.grandTotal}
                prefix="₹"
                className="text-3xl font-extrabold text-[#FF5A1F]"
              />
              <p className="text-[11px] text-[var(--text-muted)] mt-1">
                Sample revenue total
              </p>
            </div>

            <div className="rounded-2xl ember-card p-5">
              <div className="flex items-center justify-between text-[var(--text-muted)] mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  Products Sold
                </span>
                <BarChart3 className="h-4 w-4 text-[#C7FF3D]" />
              </div>
              <AnimatedCounter
                value={record.items.length}
                suffix=" items"
                className="text-3xl font-extrabold text-[var(--text-primary)]"
              />
              <p className="text-[11px] text-[var(--text-muted)] mt-1">
                Tracked separately
              </p>
            </div>

            <div className="rounded-2xl ember-card p-5">
              <div className="flex items-center justify-between text-[var(--text-muted)] mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  Top Performer
                </span>
                <TrendingUp className="h-4 w-4 text-[#FF5A1F]" />
              </div>
              <p className="font-display text-xl font-extrabold text-[var(--text-primary)] truncate">
                {topProduct?.productName ?? "—"}
              </p>
              <p className="font-mono-num text-xs font-bold text-[#C7FF3D] mt-1">
                {topProduct
                  ? `${topProduct.quantity} qty · ₹${topProduct.totalAmount.toLocaleString("en-IN")}`
                  : ""}
              </p>
            </div>
          </div>

          {/* Product-Wise Visual Chart + Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 rounded-3xl ember-card p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  Product-Wise Sales Share
                </h3>
                <span className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Demo Data
                </span>
              </div>

              <div className="space-y-4">
                {record.items.map((item) => {
                  const widthPct = Math.round((item.totalAmount / maxProductAmount) * 100);
                  return (
                    <div key={item.productId} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[var(--text-primary)]">
                          {item.productName}
                        </span>
                        <span className="font-mono-num text-[var(--text-secondary)]">
                          {item.quantity} qty ·{" "}
                          <strong className="text-[#C7FF3D]">
                            ₹{item.totalAmount.toLocaleString("en-IN")}
                          </strong>
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${widthPct}%` }}
                          transition={{ duration: 0.55, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#C7FF3D]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl ember-card p-6 sm:p-7 overflow-hidden">
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-4">
                Daily Breakdown ({record.date})
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      <th className="py-3 pr-3">Product</th>
                      <th className="py-3 px-3 text-right">Qty</th>
                      <th className="py-3 px-3 text-right">Rate</th>
                      <th className="py-3 pl-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {record.items.map((item) => (
                      <tr
                        key={item.productId}
                        className="border-b border-[var(--border-subtle)]/60"
                      >
                        <td className="py-3 pr-3 font-semibold text-[var(--text-primary)]">
                          {item.productName}
                        </td>
                        <td className="py-3 px-3 text-right font-mono-num text-[var(--text-secondary)]">
                          {item.quantity}
                        </td>
                        <td className="py-3 px-3 text-right font-mono-num text-[var(--text-muted)]">
                          ₹{Math.round(item.unitPrice)}
                        </td>
                        <td className="py-3 pl-3 text-right font-mono-num font-bold text-[#C7FF3D]">
                          ₹{item.totalAmount.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-[var(--bg-surface)] font-bold">
                      <td className="py-3.5 px-3 text-[var(--text-primary)]">
                        GRAND TOTAL
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono-num text-[var(--text-primary)]">
                        {record.grandQuantity}
                      </td>
                      <td className="py-3.5 px-3" />
                      <td className="py-3.5 px-3 text-right font-mono-num text-[#FF5A1F]">
                        ₹{record.grandTotal.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
