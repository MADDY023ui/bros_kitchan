"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FriendshipEmblem } from "@/components/BrandLogo";

export function IntroLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    let hideTimer: number | undefined;
    const showTimer = window.setTimeout(() => {
      try {
        const seen = window.sessionStorage.getItem("bk_intro_seen");
        if (!seen) {
          setVisible(true);
          window.sessionStorage.setItem("bk_intro_seen", "1");
          hideTimer = window.setTimeout(() => setVisible(false), 1100);
        }
      } catch {
        // Ignore sessionStorage restrictions
      }
    }, 0);

    return () => {
      window.clearTimeout(showTimer);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090909] text-white pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <FriendshipEmblem size={68} className="text-white" />
            <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-[0.06em]">
              BRO&apos;S <span className="text-[#FF5A1F]">KITCHEN</span>
            </div>
            <div className="w-32 h-[2px] bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-[#FF5A1F] to-[#C7FF3D]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
