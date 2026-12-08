"use client";

import React from "react";
import { Compass, Rocket, ShieldCheck, Smartphone, Users2 } from "lucide-react";
import { FriendshipEmblem } from "@/components/BrandLogo";
import { RevealOnScroll } from "@/components/MotionPrimitives";

const FOUNDERS = [
  {
    badge: "CO-FOUNDER 01",
    title: "Culinary Craft & Wok Mastery",
    description:
      "Leads high-flame cooking, spice balancing, and evening kitchen speed so every bowl delivers signature street aroma.",
    highlight: "Fresh Flame Every Order",
  },
  {
    badge: "CO-FOUNDER 02",
    title: "Operations & Experience",
    description:
      "Drives daily counter precision, product tracking, transparent billing, and the futuristic digital vision of Bro's Kitchen.",
    highlight: "Built For Reliability",
  },
];

const ROADMAP_ITEMS = [
  {
    icon: Smartphone,
    title: "Installable PWA",
    desc: "Add Bro's Kitchen directly to Android, iOS, and desktop home screens.",
  },
  {
    icon: ShieldCheck,
    title: "Two-Admin Cloud Auth",
    desc: "Locked Supabase authentication strictly for the two authorized founders.",
  },
  {
    icon: Rocket,
    title: "Shareable Live Reports",
    desc: "Curated public milestones alongside instant downloadable daily PDFs.",
  },
];

export function FounderSection() {
  return (
    <section
      id="founder"
      className="relative py-20 sm:py-28 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Two Friends / Founders Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealOnScroll className="lg:col-span-5">
            <div className="relative rounded-3xl ember-card p-8 sm:p-10 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full blur-[70px]"
                style={{ background: "var(--glow-orange)" }}
              />
              <div className="relative space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C7FF3D]/30 bg-[#C7FF3D]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.22em] uppercase text-[#C7FF3D]">
                  <Users2 className="h-3.5 w-3.5" />
                  FOUNDERS &amp; FRIENDSHIP
                </div>

                <div className="flex items-center gap-4">
                  <FriendshipEmblem size={60} className="text-[var(--text-primary)] shrink-0" />
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                      Two Friends.
                      <br />
                      One Shared Dream.
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  Our abstract emblem represents two equal partners interlocking
                  their strengths — cooking side by side, building a memorable
                  evening food brand, and managing daily numbers with total
                  clarity.
                </p>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                  <span className="font-bold tracking-widest uppercase text-[var(--text-muted)]">
                    Partnership Code
                  </span>
                  <span className="font-semibold text-[#FF5A1F]">
                    No Shortcuts · Pure Flavour
                  </span>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {FOUNDERS.map((founder, idx) => (
              <RevealOnScroll key={founder.badge} delay={idx * 0.1}>
                <div className="h-full rounded-3xl ember-card p-7 flex flex-col justify-between hover:border-[#FF5A1F]/45 transition-colors">
                  <div>
                    <span className="inline-block rounded-lg bg-[#FF5A1F]/12 border border-[#FF5A1F]/30 px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase text-[#FF5A1F] mb-5">
                      {founder.badge}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-3">
                      {founder.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {founder.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] text-xs font-bold tracking-wider uppercase text-[#C7FF3D]">
                    {founder.highlight}
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        {/* Future Vision Strip (from Master Document's Future Section) */}
        <RevealOnScroll>
          <div id="future" className="rounded-3xl ember-card p-7 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-[#C7FF3D] mb-2">
                  <Compass className="h-3.5 w-3.5" />
                  FUTURE ROADMAP
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                  Built Today, Ready For Tomorrow
                </h3>
              </div>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--text-secondary)] self-start">
                Phase 1: Frontend Showcase Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {ROADMAP_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                  >
                    <Icon className="h-5 w-5 text-[#FF5A1F] mb-3" />
                    <h4 className="font-display text-base font-bold text-[var(--text-primary)] mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
