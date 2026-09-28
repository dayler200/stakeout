"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";

export function Hero() {
  return (
    <section className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden pt-24 pb-8 px-4 sm:px-6 lg:px-12">
      {/* ─── BACKGROUND IMAGE: stake (2) ────────────────────── */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
        <Image
          src="/stake (2).webp"
          alt="Stakeout Restaurant and Bar"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105"
        />
        {/* Soft, luminous light overlay for maximum readability and clean aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/92 via-white/85 to-[#f5f5f5]/95" />
        <div className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#e87429]/15 to-transparent blur-3xl pointer-events-none" />
      </div>

      {/* ─── CENTER HERO CONTENT (Always Light) ────────────────── */}
      <div className="w-full max-w-4xl mx-auto my-auto py-12 sm:py-16 text-center flex flex-col items-center">
        <motion.div
          key="content-day"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <span className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#e87429] mb-4">
            Restaurant &amp; Bar
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-black max-w-4xl leading-[1.08]">
            Sip, Savor, and Be <span className="text-[#e87429]">Entertained</span>.
          </h1>

          <p className="mt-5 text-base sm:text-lg md:text-xl text-zinc-700 max-w-2xl font-normal leading-relaxed">
            Stakeout Bar &amp; Restaurant, now under the vibrant management of Entertainers Promotions.
          </p>

          {/* Mobile CTA: View Menu */}
          <div className="mt-8 sm:mt-10 flex lg:hidden items-center justify-center">
            <Link
              href="/menu"
              className="bg-[#e87429] hover:bg-[#d46219] text-white text-sm sm:text-base font-semibold px-7 py-3 rounded-xl shadow-md hover:scale-105 active:scale-95 transition-all text-center"
            >
              View Menu
            </Link>
          </div>
        </motion.div>
      </div>

      {/* ─── BOTTOM DETAILS & SCROLL PROMPT ─────────────────── */}
      <div className="w-full max-w-6xl mx-auto flex items-end justify-between pt-6 border-t border-black/10">
        {/* Operating Hours Snippet */}
        <div className="text-left text-xs opacity-75 max-w-xs">
          <p className="font-semibold uppercase tracking-wider mb-0.5">Opening Hours</p>
          <p className="text-zinc-600">
            Restaurant: 11:30 AM – 10:00 PM
          </p>
          <p className="text-zinc-600">
            Bar: 5:00 PM – Late
          </p>
        </div>

        {/* Scroll down prompt */}
        <Link
          href="#three-doors"
          className="group flex flex-col items-center gap-1.5 text-xs uppercase tracking-widest font-medium transition-opacity hover:opacity-100 opacity-60 text-zinc-800"
        >
          <span>Explore Spaces</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <FontAwesomeIcon icon={faArrowDown} className="w-3.5 h-3.5 text-[#e87429]" />
          </motion.div>
        </Link>
      </div>
    </section>
  );
}
