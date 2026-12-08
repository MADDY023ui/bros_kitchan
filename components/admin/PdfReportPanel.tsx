"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Download,
  FileText,
  FileX2,
  Printer,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useKitchenStore } from "@/context/KitchenStoreContext";
import { downloadSalesReportPdf } from "@/lib/pdfGenerator";

export function PdfReportPanel() {
  const { salesHistory, getSalesByDate } = useKitchenStore();
  const [reportDate, setReportDate] = useState<string>("2026-12-02");
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const availableDates = useMemo(
    () => Object.keys(salesHistory).sort().reverse(),
    [salesHistory]
  );

  const record = getSalesByDate(reportDate);

  const handleDownloadPdf = () => {
    if (!record) return;
    downloadSalesReportPdf(record);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopySummary = async () => {
    if (!record) return;
    const lines = [
      `BRO'S KITCHEN — DAILY SALES REPORT (${record.date})`,
      "----------------------------------------",
      ...record.items.map(
        (i) => `${i.productName} — Qty ${i.quantity} — ₹${i.totalAmount.toLocaleString("en-IN")}`
      ),
      "----------------------------------------",
      `Grand Quantity: ${record.grandQuantity}`,
      `Grand Total: ₹${record.grandTotal.toLocaleString("en-IN")}`,
      "(Sample/Demo Report)",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2400);
    }
  };

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="no-print rounded-3xl ember-card p-6 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-[#C7FF3D]">
              <FileText className="h-3.5 w-3.5" />
              CLIENT-SIDE PDF REPORT GENERATOR
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)] mt-1">
              Daily Sales PDF Report
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              Select a date to preview and download a formatted PDF report directly in the browser (frontend demo).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="date"
              aria-label="Select report date"
              value={reportDate}
              onChange={(e) => setReportDate(e.target.value)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono-num text-sm font-bold text-[var(--text-primary)] focus:border-[#FF5A1F] focus:outline-none"
            />

            <button
              type="button"
              disabled={!record || record.items.length === 0}
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#C7FF3D] hover:text-[#090909] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {downloaded ? (
                <>
                  <Check className="h-4 w-4" />
                  PDF Downloaded
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Download PDF
                </>
              )}
            </button>

            <button
              type="button"
              disabled={!record || record.items.length === 0}
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] hover:border-[#FF5A1F] disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              Print
            </button>

            <button
              type="button"
              disabled={!record || record.items.length === 0}
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 transition-colors cursor-pointer"
            >
              {copiedSummary ? (
                <>
                  <Check className="h-4 w-4 text-[#C7FF3D]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Share Text
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-subtle)]">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mr-1">
            Available Reports:
          </span>
          {availableDates.map((d) => (
            <button
              key={`rep-${d}`}
              type="button"
              onClick={() => setReportDate(d)}
              className={`rounded-xl px-3 py-1.5 font-mono-num text-xs font-bold cursor-pointer ${
                reportDate === d
                  ? "bg-[#FF5A1F] text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#FF5A1F]/50"
              }`}
            >
              {d === "2026-12-02" ? `${d} (Master Doc Sample)` : d}
            </button>
          ))}
        </div>
      </div>

      {/* Report Sheet Preview */}
      {!record || record.items.length === 0 ? (
        <div className="rounded-3xl ember-card p-12 text-center space-y-3">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <FileX2 className="h-7 w-7 text-[#FF5A1F]" />
          </div>
          <h3 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
            No Records For {reportDate}
          </h3>
          <p className="text-sm text-[var(--text-secondary)]">
            Select a date with recorded demonstration sales or save today&apos;s live billing first.
          </p>
        </div>
      ) : (
        <div className="print-only-card mx-auto max-w-3xl rounded-3xl ember-card overflow-hidden border border-[var(--border-strong)]">
          {/* Dark Branded PDF Header */}
          <div className="bg-[#090909] text-white p-7 sm:p-9 border-b-4 border-[#FF5A1F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <BrandLogo variant="admin" />
            <div className="sm:text-right">
              <span className="inline-block rounded-full bg-[#C7FF3D]/15 border border-[#C7FF3D]/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#C7FF3D]">
                Sample / Demo PDF Report
              </span>
              <p className="mt-2 font-mono-num text-sm font-bold text-white">
                Report Date: {record.date}
              </p>
              <p className="text-[11px] text-zinc-400">
                Bold Taste. Bold Experience.
              </p>
            </div>
          </div>

          <div className="p-7 sm:p-9 space-y-7">
            {/* Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Grand Quantity
                </span>
                <p className="mt-1 font-mono-num text-2xl font-extrabold text-[var(--text-primary)]">
                  {record.grandQuantity} items
                </p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Grand Total
                </span>
                <p className="mt-1 font-mono-num text-2xl font-extrabold text-[#FF5A1F]">
                  ₹{record.grandTotal.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Items Tracked
                </span>
                <p className="mt-1 font-mono-num text-2xl font-extrabold text-[var(--text-primary)]">
                  {record.items.length}
                </p>
              </div>
            </div>

            {/* Report Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-[var(--border-strong)] text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    <th className="py-3 pr-4">Product Name</th>
                    <th className="py-3 px-4 text-right">Quantity</th>
                    <th className="py-3 px-4 text-right">Fixed Rate</th>
                    <th className="py-3 pl-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {record.items.map((item) => (
                    <tr
                      key={item.productId}
                      className="border-b border-[var(--border-subtle)]"
                    >
                      <td className="py-3.5 pr-4 font-semibold text-[var(--text-primary)]">
                        {item.productName}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-num text-[var(--text-secondary)]">
                        {item.quantity}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-num text-[var(--text-muted)]">
                        ₹{Math.round(item.unitPrice)}
                      </td>
                      <td className="py-3.5 pl-4 text-right font-mono-num font-bold text-[var(--text-primary)]">
                        ₹{item.totalAmount.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-[var(--bg-surface)] font-extrabold">
                    <td className="py-4 px-3 text-[var(--text-primary)]">
                      GRAND TOTAL
                    </td>
                    <td className="py-4 px-4 text-right font-mono-num text-[#C7FF3D]">
                      {record.grandQuantity}
                    </td>
                    <td className="py-4 px-4" />
                    <td className="py-4 px-3 text-right font-mono-num text-lg text-[#FF5A1F]">
                      ₹{record.grandTotal.toLocaleString("en-IN")}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
              <span>Bro&apos;s Kitchen Business Management Platform</span>
              <span>Client-side PDF Demonstration · Illustrative sample figures</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
