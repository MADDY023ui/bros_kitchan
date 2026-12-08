"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Clock,
  Lock,
  MapPin,
  MessageCircle,
  Send,
  Share2,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { RevealOnScroll } from "@/components/MotionPrimitives";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [sentMessage, setSentMessage] = useState(false);
  const [visitorName, setVisitorName] = useState("");
  const [visitorNote, setVisitorNote] = useState("");

  const handleShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDemoContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim() || !visitorNote.trim()) return;
    setSentMessage(true);
    setVisitorName("");
    setVisitorNote("");
    window.setTimeout(() => setSentMessage(false), 3500);
  };

  return (
    <>
      <section
        id="contact"
        className="relative py-20 sm:py-28 border-t border-[var(--border-subtle)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <RevealOnScroll className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] uppercase text-[#FF5A1F]">
                VISIT &amp; CONNECT
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
                Pull Up For A{" "}
                <span className="text-[#FF5A1F]">Hot Bowl.</span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-lg">
                Serving freshly cooked rice varieties and noodles every evening.
                Share Bro&apos;s Kitchen with friends or send us a quick note below.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl ember-card p-5">
                  <Clock className="h-5 w-5 text-[#C7FF3D] mb-3" />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                    Evening Hours
                  </h3>
                  <p className="mt-1 font-display text-lg font-bold text-[var(--text-primary)]">
                    4:00 PM – 10:30 PM
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">
                    Fresh evening prep daily
                  </p>
                </div>

                <div className="rounded-2xl ember-card p-5">
                  <MapPin className="h-5 w-5 text-[#FF5A1F] mb-3" />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                    Street Spot Concept
                  </h3>
                  <p className="mt-1 font-display text-lg font-bold text-[var(--text-primary)]">
                    High-Footfall Hub
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">
                    Bus stop &amp; market zone
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleShareLink}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#C7FF3D] hover:text-[#090909] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Website Link Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      Share Website Link
                    </>
                  )}
                </button>

                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[#FF5A1F]/50 transition-colors"
                >
                  <svg
                    className="h-4 w-4 text-[#FF5A1F]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>@broskitchen</span>
                </a>

                <a
                  href="#contact"
                  aria-label="WhatsApp"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[#C7FF3D]/50 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#C7FF3D]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </RevealOnScroll>

            {/* Demo Contact Form */}
            <RevealOnScroll delay={0.1} className="lg:col-span-6">
              <form
                onSubmit={handleDemoContact}
                className="rounded-3xl ember-card p-7 sm:p-9 space-y-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    Drop A Quick Message
                  </h3>
                  <span className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                    Frontend Demo
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="visitor-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="visitor-name"
                    type="text"
                    required
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#FF5A1F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="visitor-note"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                  >
                    Message or Dish Feedback
                  </label>
                  <textarea
                    id="visitor-note"
                    rows={4}
                    required
                    value={visitorNote}
                    onChange={(e) => setVisitorNote(e.target.value)}
                    placeholder="Tell us your favourite rice or noodle bowl..."
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#FF5A1F] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] hover:bg-[#FF5A1F] hover:text-white transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Send Feedback (Demo)
                </button>

                {sentMessage && (
                  <p className="text-xs font-semibold text-[#C7FF3D] text-center">
                    Demo message received! Thank you for checking out Bro&apos;s Kitchen.
                  </p>
                )}
              </form>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <BrandLogo variant="navbar" />
            <p className="text-xs text-[var(--text-muted)] max-w-sm pt-1">
              Bold Taste. Bold Experience. Frontend showcase for Bro&apos;s Kitchen —
              crafted with Luxury Minimalism &amp; Neon Ember design.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-[var(--text-secondary)]">
            <a href="#home" className="hover:text-[#FF5A1F] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#FF5A1F] transition-colors">
              About
            </a>
            <a href="#menu" className="hover:text-[#FF5A1F] transition-colors">
              Menu
            </a>
            <a href="#founder" className="hover:text-[#FF5A1F] transition-colors">
              Founder
            </a>
            <a href="#contact" className="hover:text-[#FF5A1F] transition-colors">
              Contact
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[#FF5A1F] hover:underline"
            >
              <Lock className="h-3.5 w-3.5" />
              Admin Demo
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
          <span>© 2026 Bro&apos;s Kitchen. All rights reserved.</span>
          <span>Frontend-Only Phase · Sample prices &amp; demo analytics</span>
        </div>
      </footer>
    </>
  );
}
