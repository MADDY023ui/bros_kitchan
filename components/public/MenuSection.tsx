"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Flame, Info, UtensilsCrossed } from "lucide-react";
import { FoodImage } from "@/components/FoodImage";
import { RevealOnScroll } from "@/components/MotionPrimitives";
import { useKitchenStore } from "@/context/KitchenStoreContext";
import type { MenuCategory } from "@/types/kitchen";

const CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: "all", label: "All Bowls" },
  { id: "rice", label: "Rice Varieties" },
  { id: "noodles", label: "Wok Noodles" },
];

export function MenuSection() {
  const { publicMenu } = useKitchenStore();
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>("all");

  const filteredItems = useMemo(() => {
    if (selectedCategory === "all") return publicMenu;
    return publicMenu.filter((item) => item.category === selectedCategory);
  }, [publicMenu, selectedCategory]);

  return (
    <section
      id="menu"
      className="relative py-20 sm:py-28 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] uppercase text-[#FF5A1F] mb-3">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                SIGNATURE MENU SHOWCASE
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
                Rice &amp; Noodles,{" "}
                <span className="text-[#FF5A1F]">Perfected.</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
                Explore our signature rice varieties and smoky wok-tossed noodles.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              className="inline-flex flex-wrap gap-2 rounded-2xl p-1.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] self-start"
              role="tablist"
              aria-label="Filter menu by dish type"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      active
                        ? "bg-[#FF5A1F] text-white shadow-[0_8px_24px_-6px_rgba(255,90,31,0.6)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        {/* Sample price transparency banner */}
        <div className="mb-8 inline-flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs text-[var(--text-secondary)]">
          <Info className="h-4 w-4 text-[#C7FF3D] shrink-0" />
          <span>
            Displayed prices are <strong className="text-[var(--text-primary)]">illustrative sample values</strong> only and can be updated anytime via Admin Product Management.
          </span>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl ember-card transition-all duration-300 hover:-translate-y-2 hover:border-[#FF5A1F]/50"
            >
              {/* Food Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#111111]">
                <FoodImage
                  src={item.image}
                  alt={item.name}
                  label={item.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-bold tracking-[0.18em] uppercase text-[#C7FF3D]">
                    {item.prepTag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                    <Flame className="h-3 w-3 text-[#FF5A1F]" />
                    {item.spiceLevel}
                  </span>
                </div>

                {/* Bottom Price Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-300">
                    {item.tagline}
                  </span>
                  <div className="rounded-xl bg-[#FF5A1F] px-3 py-1.5 text-right shadow-lg">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-white/80 leading-none">
                      Sample
                    </span>
                    <span className="font-mono-num text-base font-extrabold text-white leading-tight">
                      ₹{item.samplePrice}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] group-hover:text-[#FF5A1F] transition-colors">
                      {item.name}
                    </h3>
                    <span className="rounded-lg border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>Prepared hot to order</span>
                  <span className="font-semibold text-[#FF5A1F]">
                    Dine-In &amp; Parcel
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
