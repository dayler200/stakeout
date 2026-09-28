import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Menu | Stakeout BT — Coming Soon",
  description:
    "The Stakeout BT menu is coming soon. Reserve your table now and experience Blantyre's premier restaurant and bar.",
  alternates: {
    canonical: "/menu",
  },
};

export default function MenuPage() {
  return (
    <div className="flex flex-row w-full" style={{ minHeight: "100svh" }}>

      {/* ─── LEFT PANEL: Orange + Full-height vertical STAKEOUT ─── */}
      <div
        className="relative flex-none overflow-hidden"
        style={{
          backgroundColor: "#e87429",
          width: "clamp(80px, 28vw, 320px)",
          minHeight: "100svh",
        }}
      >
        {/* Inner flex column — pushes text to fill from top to bottom */}
        <div
          className="flex flex-col items-center justify-between w-full"
          style={{ height: "100svh", padding: "clamp(20px, 4vh, 48px) 0" }}
        >
          {/* Small top label: MENU */}
          <span
            className="select-none font-bold uppercase text-white/60"
            style={{
              fontSize: "clamp(0.45rem, 0.9vw, 0.7rem)",
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              letterSpacing: "0.5em",
            }}
          >
            MENU
          </span>

          {/* Big vertical word: STAKEOUT — fills remaining space */}
          <span
            className="select-none font-black uppercase text-white flex-1 flex items-center justify-center"
            style={{
              fontSize: "clamp(2.6rem, 8.5vw, 9.5rem)",
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              letterSpacing: "-0.03em",
              lineHeight: 0.88,
              textShadow: "0 6px 40px rgba(0,0,0,0.15)",
              /* Stretch to fill the column height */
              height: "100%",
            }}
          >
            STAKEOUT
          </span>

          {/* Small bottom label: BT */}
          <span
            className="select-none font-bold uppercase text-white/60"
            style={{
              fontSize: "clamp(0.45rem, 0.9vw, 0.7rem)",
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              letterSpacing: "0.5em",
            }}
          >
            BT
          </span>
        </div>
      </div>

      {/* ─── RIGHT PANEL: White + Coming Soon + Back button ────── */}
      <div
        className="flex-1 relative flex flex-col items-center justify-center px-6 sm:px-12"
        style={{ backgroundColor: "#ffffff", minHeight: "100svh" }}
      >
        {/* Back button — top left absolute */}
        <Link
          href="/"
          className="absolute top-6 left-6 sm:top-8 sm:left-8 inline-flex items-center gap-2 font-semibold text-xs sm:text-sm transition-all hover:opacity-70 active:scale-95"
          style={{ color: "#0a0a0a" }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          Back
        </Link>

        {/* Content */}
        <div className="max-w-xs sm:max-w-sm w-full flex flex-col gap-5">

          {/* Eyebrow */}
          <span
            className="text-[0.65rem] sm:text-xs font-bold uppercase tracking-[0.35em]"
            style={{ color: "#e87429" }}
          >
            Stakeout BT
          </span>

          {/* Main heading */}
          <h1
            className="font-black uppercase tracking-tight leading-[1.05]"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 6vw, 4.5rem)",
              color: "#0a0a0a",
            }}
          >
            Coming<br />Soon.
          </h1>

          {/* Divider */}
          <div
            className="rounded-full"
            style={{ width: "48px", height: "4px", backgroundColor: "#e87429" }}
          />

          {/* Description */}
          <p
            className="text-sm leading-relaxed"
            style={{ color: "#555555" }}
          >
            We&apos;re crafting something special. Our full menu, from flame-grilled
            signatures to handcrafted cocktails, will be available here very soon.
          </p>

          {/* CTAs */}
          <div className="flex flex-col gap-3 pt-1">
            <Link
              href="/#reserve"
              className="inline-flex items-center justify-center font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl text-white transition-all hover:scale-105 active:scale-95 shadow-md"
              style={{ backgroundColor: "#e87429" }}
            >
              Reserve a Table
            </Link>
          </div>

          {/* WhatsApp hint */}
          <p className="text-[0.65rem] sm:text-xs" style={{ color: "#aaaaaa" }}>
            Reach us on{" "}
            <a
              href="https://wa.me/265882767664"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline-offset-2 hover:underline"
              style={{ color: "#e87429" }}
            >
              WhatsApp
            </a>{" "}
            for daily specials.
          </p>

        </div>
      </div>
    </div>
  );
}
