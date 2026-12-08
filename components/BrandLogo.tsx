"use client";

import React from "react";

interface FriendshipEmblemProps {
  size?: number;
  className?: string;
}

/**
 * Abstract Friendship Symbol for BRO'S KITCHEN.
 * Two distinct interlocking geometric companion arcs curving into a shared central nexus,
 * representing two friends uniting their craft — without generic handshakes, squares, or flames.
 */
export function FriendshipEmblem({
  size = 44,
  className = "",
}: FriendshipEmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bkEmberGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF5A1F" />
          <stop offset="100%" stopColor="#FF8A4C" />
        </linearGradient>
      </defs>

      {/* Outer subtle precision ring */}
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1.5"
        strokeDasharray="6 4"
      />

      {/* Partner A: Left-to-center sweeping kinetic arc (Neon Orange) */}
      <path
        d="M15 41C11.5 31 15.5 19.5 25 15C31 12.2 37.5 13.8 41.5 18.2C34 17.5 27.5 21.5 25.5 28.5C23.8 34.4 26.8 40.6 32 43.2C25.2 46.5 17.6 45.2 15 41Z"
        fill="url(#bkEmberGrad)"
      />

      {/* Partner B: Right-to-center interlocking companion arc (Current foreground) */}
      <path
        d="M49 23C52.5 33 48.5 44.5 39 49C33 51.8 26.5 50.2 22.5 45.8C30 46.5 36.5 42.5 38.5 35.5C40.2 29.6 37.2 23.4 32 20.8C38.8 17.5 46.4 18.8 49 23Z"
        fill="currentColor"
      />

      {/* Central shared bond diamond nexus (Electric Lime) */}
      <path
        d="M32 25.5L36.5 32L32 38.5L27.5 32L32 25.5Z"
        fill="#C7FF3D"
      />

      {/* Twin companion sparks representing two founders */}
      <circle cx="20.5" cy="21" r="2.2" fill="#C7FF3D" />
      <circle cx="43.5" cy="43" r="2.2" fill="#FF5A1F" />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: "navbar" | "hero" | "admin";
  showSubtitle?: boolean;
}

export function BrandLogo({
  variant = "navbar",
  showSubtitle = false,
}: BrandLogoProps) {
  if (variant === "hero") {
    return (
      <div className="inline-flex items-center gap-4 sm:gap-5">
        <div className="relative flex items-center justify-center rounded-2xl p-2.5 glass-panel border border-white/15 shadow-[0_0_40px_rgba(255,90,31,0.22)]">
          <FriendshipEmblem size={54} className="text-[var(--text-primary)]" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] leading-none text-[var(--text-primary)]">
              BRO&apos;S{" "}
              <span className="text-[#FF5A1F]">KITCHEN</span>
            </span>
          </div>
          {showSubtitle && (
            <span className="mt-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[var(--text-secondary)]">
              TWO FRIENDS · ONE WOK · EST. 2026
            </span>
          )}
        </div>
      </div>
    );
  }

  if (variant === "admin") {
    return (
      <div className="inline-flex items-center gap-3">
        <div className="rounded-xl p-1.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <FriendshipEmblem size={32} className="text-[var(--text-primary)]" />
        </div>
        <div className="leading-tight">
          <div className="font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
            BRO&apos;S <span className="text-[#FF5A1F]">KITCHEN</span>
          </div>
          <div className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[var(--text-muted)]">
            ADMIN CONSOLE
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 group">
      <div className="rounded-xl p-1.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#FF5A1F]/40">
        <FriendshipEmblem size={34} className="text-[var(--text-primary)]" />
      </div>
      <div className="flex flex-col">
        <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight leading-none text-[var(--text-primary)]">
          BRO&apos;S <span className="text-[#FF5A1F]">KITCHEN</span>
        </span>
        <span className="mt-0.5 text-[10px] tracking-[0.22em] uppercase text-[var(--text-muted)]">
          RICE &amp; NOODLES
        </span>
      </div>
    </div>
  );
}
