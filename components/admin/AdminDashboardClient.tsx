"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Calculator,
  FileText,
  GitCompareArrows,
  LogOut,
  Moon,
  ShieldAlert,
  Sun,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { AdminDemoLogin } from "@/components/admin/AdminDemoLogin";
import { AnalyticsPanel } from "@/components/admin/AnalyticsPanel";
import { BillingWorkspace } from "@/components/admin/BillingWorkspace";
import { ComparisonPanel } from "@/components/admin/ComparisonPanel";
import { PdfReportPanel } from "@/components/admin/PdfReportPanel";
import { useKitchenStore } from "@/context/KitchenStoreContext";
import { useTheme } from "@/context/ThemeContext";

type AdminTab = "billing" | "analytics" | "compare" | "pdf";

const TABS: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "billing", label: "Billing & Products", icon: Calculator },
  { id: "analytics", label: "Overview & History", icon: BarChart3 },
  { id: "compare", label: "Two-Date Comparison", icon: GitCompareArrows },
  { id: "pdf", label: "PDF Report", icon: FileText },
];

export function AdminDashboardClient() {
  const { activeAdmin, logoutDemoAdmin, todayIso } = useKitchenStore();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<AdminTab>("billing");

  if (!activeAdmin) {
    return <AdminDemoLogin />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Admin Header */}
      <header className="no-print sticky top-0 z-40 glass-panel border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              aria-label="Return to public website"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-bold text-[var(--text-secondary)] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Public Site</span>
            </Link>
            <BrandLogo variant="admin" />
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs">
              <span className="h-2 w-2 rounded-full bg-[#C7FF3D]" />
              <span className="font-bold text-[var(--text-primary)]">
                {activeAdmin.name}
              </span>
              <span className="text-[var(--text-muted)] font-mono-num">
                · {todayIso}
              </span>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark or light theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#FF5A1F] cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={logoutDemoAdmin}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-bold text-[var(--text-secondary)] hover:border-red-500/50 hover:text-red-400 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Demo Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Frontend Demo Banner */}
        <div className="no-print rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2.5 text-[var(--text-secondary)]">
            <ShieldAlert className="h-4 w-4 text-amber-400 shrink-0" />
            <span>
              <strong className="text-[var(--text-primary)]">Frontend-Only Demo Mode:</strong>{" "}
              Data is stored in browser state/localStorage for demonstration. No real backend or database is connected.
            </span>
          </div>
          <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
            Demo Session: {activeAdmin.initials}
          </span>
        </div>

        {/* Navigation Tabs */}
        <nav
          className="no-print flex flex-wrap gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2"
          aria-label="Admin dashboard sections"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  active
                    ? "bg-[#FF5A1F] text-white shadow-[0_10px_28px_-8px_rgba(255,90,31,0.65)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Panel */}
        <div>
          {activeTab === "billing" && <BillingWorkspace />}
          {activeTab === "analytics" && <AnalyticsPanel />}
          {activeTab === "compare" && <ComparisonPanel />}
          {activeTab === "pdf" && <PdfReportPanel />}
        </div>
      </main>
    </div>
  );
}
