"use client";

import React from "react";
import { Flame, Sparkles, Timer, Users } from "lucide-react";
import { RevealOnScroll } from "@/components/MotionPrimitives";

const PILLARS = [
  {
    icon: Flame,
    tag: "01 · WOK CRAFT",
    title: "High-Flame Precision",
    body: "Every batch of rice and noodles is flash-tossed to order so the smoky wok aroma and crisp texture never fade.",
    accent: "text-[#FF5A1F]",
  },
  {
    icon: Users,
    tag: "02 · TWO FRIENDS",
    title: "Mass & Class Spirit",
    body: "Born from two friends who both cook and run the counter — uniting street-side soul with luxury minimalism.",
    accent: "text-[#C7FF3D]",
  },
  {
    icon: Timer,
    tag: "03 · EVENING RITUAL",
    title: "4:00 PM to 10:30 PM",
    body: "Focused evening service windows ensure fresh daily prep, hot bowls, and fast counter turnaround without compromise.",
    accent: "text-[#FF5A1F]",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] uppercase text-[#FF5A1F] mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                OUR STORY &amp; PHILOSOPHY
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.05] text-[var(--text-primary)]">
                Street-Side Energy.
                <br />
                <span className="text-[var(--text-secondary)]">
                  Elevated Into An Experience.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                Bro&apos;s Kitchen focuses on doing one thing exceptionally well:
                freshly made rice varieties and wok-tossed noodles crafted by two
                partners who care about every plate and every customer.
              </p>
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <RevealOnScroll key={pillar.title} delay={index * 0.08}>
                <div className="group h-full rounded-3xl ember-card p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF5A1F]/45">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--text-muted)]">
                      {pillar.tag}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] group-hover:border-[#FF5A1F]/40 transition-colors">
                      <Icon className={`h-5 w-5 ${pillar.accent}`} />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pillar.body}
                  </p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
