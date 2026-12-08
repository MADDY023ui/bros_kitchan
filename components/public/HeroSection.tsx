"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { FoodImage } from "@/components/FoodImage";
import { HERO_SLIDES } from "@/lib/mockData";

const MARQUEE_ITEMS = [
  "BRO'S KITCHEN",
  "BOLD TASTE. BOLD EXPERIENCE.",
  "FRESHLY MADE RICE & NOODLES",
  "MASS & CLASS",
  "4:00 PM – 10:30 PM",
  "TWO FRIENDS · ONE PASSION",
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-8 sm:pt-14 lg:pt-16"
    >
      {/* Neon Ember ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full blur-[130px]"
        style={{ background: "var(--glow-orange)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-[380px] w-[380px] rounded-full blur-[130px]"
        style={{ background: "var(--glow-lime)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Prominent Brand Wordmark + Abstract Friendship Emblem */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6"
        >
          <BrandLogo variant="hero" showSubtitle />

          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-[#C7FF3D] animate-pulse" />
            <span>Made With Passion · Daily 4:00 PM – 10:30 PM</span>
          </div>
        </motion.div>

        {/* Main 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/35 bg-[#FF5A1F]/10 px-4 py-1.5 text-xs font-bold tracking-[0.22em] uppercase text-[#FF5A1F]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              THE ART OF STREET FOOD
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-[-0.03em] leading-[0.95] text-[var(--text-primary)]"
            >
              BOLD TASTE.
              <br />
              <span className="bg-gradient-to-r from-[#FF5A1F] via-[#ff7b47] to-[#C7FF3D] bg-clip-text text-transparent">
                BOLD EXPERIENCE.
              </span>
            </motion.h1>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="max-w-xl space-y-2 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              <p className="font-semibold text-[var(--text-primary)]">
                Not just food. It&apos;s a feeling.
              </p>
              <p>
                Freshly made rice &amp; noodles, packed with flavour in every single bite.
              </p>
            </motion.div>

            {/* Primary CTA + Brand Indicators */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#menu"
                className="group inline-flex items-center gap-3 rounded-2xl bg-[#FF5A1F] px-7 py-4 text-sm font-extrabold tracking-[0.14em] uppercase text-white shadow-[0_14px_38px_-10px_rgba(255,90,31,0.7)] hover:bg-[#C7FF3D] hover:text-[#090909] transition-all duration-300"
              >
                <span>EXPLORE MENU</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-4 text-xs font-bold tracking-[0.16em] uppercase text-[var(--text-primary)] hover:border-[#FF5A1F]/60 transition-colors"
              >
                <span>OUR STORY</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#FF5A1F]" />
              </a>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="grid grid-cols-2 gap-4 pt-4 max-w-md border-t border-[var(--border-subtle)]"
            >
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C7FF3D]">
                  FRESHLY MADE. ALWAYS.
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Cooked hot to order over open wok flame.
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#FF5A1F]">
                  GOOD FOOD. GOOD MOOD.
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Mass &amp; Class street energy in every bowl.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Cinematic Food Slideshow Column (5 Auto-Sliding Images, NO "OUR SPECIAL" floating card) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[490px] aspect-[4/4.6] flex items-center justify-center">
              {/* Rotating dashed precision orbit */}
              <div
                aria-hidden="true"
                className="animate-orbit absolute inset-3 rounded-full border border-dashed border-[#FF5A1F]/30"
              />
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full border border-[var(--border-subtle)]"
              />

              {/* Arch-shaped cinematic food frame */}
              <div className="relative w-[84%] h-[90%] rounded-t-[240px] rounded-b-[36px] overflow-hidden border border-[var(--border-strong)] bg-[#111111] shadow-[0_30px_90px_-20px_rgba(255,90,31,0.35)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.07 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <FoodImage
                      src={currentSlide.image}
                      alt={currentSlide.title}
                      label={currentSlide.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Bottom integrated caption & 5-slide progress indicator */}
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 flex items-end justify-between gap-4 z-10">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.22em] uppercase text-[#C7FF3D]">
                      <Clock className="h-3 w-3" />
                      <span>WOK SIGNATURE</span>
                    </div>
                    <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {currentSlide.title}
                    </h2>
                    <p className="text-xs text-zinc-300 mt-0.5">
                      {currentSlide.subtitle}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-mono-num text-sm font-bold text-white">
                      {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono-num text-xs text-zinc-400">
                      {" "}
                      / {String(HERO_SLIDES.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Vertical editorial stamp */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 rotate-90 origin-center text-[10px] font-bold tracking-[0.35em] uppercase text-[var(--text-muted)] whitespace-nowrap"
              >
                BOLD FLAVOUR CLUB — EST. 2026
              </div>
            </div>

            {/* Clean 5-bar progress dots underneath */}
            <div
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2"
              role="tablist"
              aria-label="Featured dishes slideshow"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${slide.title}`}
                    aria-selected={isActive}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-8 bg-[#FF5A1F]"
                        : "w-2.5 bg-[var(--border-strong)] hover:bg-[#C7FF3D]"
                    }`}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scrolling Marquee Strip */}
      <div className="mt-16 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3.5 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 px-6">
              <span className="font-display text-xs sm:text-sm font-bold tracking-[0.26em] uppercase text-[var(--text-primary)] whitespace-nowrap">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
