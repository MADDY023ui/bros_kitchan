"use client";

import React, { useState } from "react";
import { Flame } from "lucide-react";

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  label?: string;
}

/**
 * Renders culinary photography with a dark luxury fallback card if external
 * image loading is unavailable.
 */
export function FoodImage({
  src,
  alt,
  className = "w-full h-full object-cover",
  label,
}: FoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#161616] via-[#0d0d0d] to-[#1f120c] text-white p-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#FF5A1F]/15 border border-[#FF5A1F]/35 flex items-center justify-center mb-3">
          <Flame className="w-7 h-7 text-[#FF5A1F]" />
        </div>
        <p className="font-display text-lg font-bold tracking-tight">
          {label ?? alt}
        </p>
        <p className="text-xs text-zinc-400 mt-1">Bro&apos;s Kitchen Signature</p>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
