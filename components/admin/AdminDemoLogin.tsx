"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, KeyRound, Lock, ShieldAlert, UserCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useKitchenStore } from "@/context/KitchenStoreContext";
import { DEMO_ADMIN_ACCOUNTS } from "@/lib/mockData";
import type { AdminDemoAccount } from "@/types/kitchen";

export function AdminDemoLogin() {
  const { loginDemoAdmin } = useKitchenStore();
  const [selectedId, setSelectedId] = useState<AdminDemoAccount["id"]>("admin-1");
  const [demoCode, setDemoCode] = useState("202600");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (demoCode.trim().length < 4) {
      setError("Enter the demonstration access code (e.g. 202600) or click Quick Demo Entry.");
      return;
    }
    setError("");
    loginDemoAdmin(selectedId);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full blur-[130px]"
        style={{ background: "var(--glow-orange)" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-lg space-y-6 relative z-10"
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] hover:text-[#FF5A1F] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back To Public Site
          </Link>
          <span className="rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/12 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#FF5A1F]">
            Frontend Demo Only
          </span>
        </div>

        <div className="rounded-3xl ember-card p-7 sm:p-9 space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <BrandLogo variant="admin" />
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF5A1F]/15 border border-[#FF5A1F]/35">
              <Lock className="h-5 w-5 text-[#FF5A1F]" />
            </div>
          </div>

          {/* Explicit Frontend-Only Disclaimer */}
          <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)] block mb-0.5">
                Temporary Frontend Demonstration Login
              </strong>
              This screen demonstrates the two-admin access concept using browser state only. It is{" "}
              <strong className="text-[var(--text-primary)]">not</strong> real authentication. Secure two-admin Supabase Auth will be connected in the backend phase.
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-2.5">
                Select Authorized Admin Profile (2 Admins Only)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DEMO_ADMIN_ACCOUNTS.map((acc) => {
                  const active = selectedId === acc.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => setSelectedId(acc.id)}
                      className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                        active
                          ? "border-[#FF5A1F] bg-[#FF5A1F]/12 shadow-[0_0_24px_rgba(255,90,31,0.2)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--bg-elevated)] font-display text-xs font-extrabold text-[#FF5A1F] border border-[var(--border-subtle)]">
                          {acc.initials}
                        </span>
                        {active && <UserCheck className="h-4 w-4 text-[#C7FF3D]" />}
                      </div>
                      <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {acc.name}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                        {acc.role}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="demo-passcode"
                className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
              >
                Demo Access Code (Pre-filled for Preview)
              </label>
              <div className="relative">
                <KeyRound className="h-4 w-4 text-[var(--text-muted)] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="demo-passcode"
                  type="text"
                  value={demoCode}
                  onChange={(e) => setDemoCode(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-11 pr-4 py-3 font-mono-num text-sm text-[var(--text-primary)] focus:border-[#FF5A1F] focus:outline-none"
                />
              </div>
              <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                Sample code: <code className="text-[#C7FF3D]">202600</code> (No public signup allowed)
              </p>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-xs text-red-400">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#FF5A1F] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-[#C7FF3D] hover:text-[#090909] transition-colors cursor-pointer"
            >
              Enter Admin Dashboard (Demo)
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
