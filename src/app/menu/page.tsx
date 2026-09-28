import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Menu | Stakeout BT Coming Soon",
  description:
    "The Stakeout BT menu is coming soon. Reserve your table now and experience Blantyre's premier restaurant and bar.",
  alternates: {
    canonical: "/menu",
  },
};

export default function MenuPage() {
  return (
    <div className="flex flex-row w-full min-h-[100svh] h-[100svh] overflow-hidden bg-white">

      {/* LEFT PANEL: Orange background with full-height vertical STAKEOUT SVG wordmark (matching the footer) */}
      <div
        className="relative shrink-0 flex items-center justify-center overflow-hidden h-full select-none"
        style={{
          backgroundColor: "#e87429",
          width: "clamp(74px, 20vw, 220px)",
        }}
      >
        <div className="w-full h-full flex items-center justify-center py-4 sm:py-6">
          <svg
            viewBox="0 0 130 1000"
            className="h-[92svh] w-full block select-none pointer-events-none"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Stakeout"
            role="img"
          >
            <text
              x="-500"
              y="112"
              transform="rotate(-90)"
              textLength="940"
              lengthAdjust="spacingAndGlyphs"
              textAnchor="middle"
              fill="#ffffff"
              className="font-black uppercase"
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 900,
                fontSize: "155px",
              }}
            >
              Stakeout
            </text>
          </svg>
        </div>
      </div>

      {/* RIGHT PANEL: Clean White Coming Soon Content with Back Button */}
      <div className="flex-1 relative flex flex-col items-center justify-center px-6 sm:px-12 md:px-16 overflow-y-auto h-full bg-white">

        {/* Back button: top left */}
        <Link
          href="/"
          className="absolute top-6 left-6 sm:top-8 sm:left-8 inline-flex items-center gap-2 font-semibold text-xs sm:text-sm text-black transition-all hover:opacity-70 active:scale-95"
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

        {/* Main Content Box */}
        <div className="max-w-xs sm:max-w-sm w-full flex flex-col gap-5 py-12">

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

          {/* Brand Divider */}
          <div
            className="rounded-full"
            style={{ width: "48px", height: "4px", backgroundColor: "#e87429" }}
          />

          {/* Description (no em dashes) */}
          <p className="text-sm leading-relaxed text-zinc-600">
            We are crafting something special. Our full menu, from flame-grilled
            signatures to handcrafted cocktails, will be available here very soon.
          </p>

          {/* Reserve CTA */}
          <div className="flex flex-col gap-3 pt-1">
            <Link
              href="/#reserve"
              className="inline-flex items-center justify-center font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl text-white transition-all hover:scale-105 active:scale-95 shadow-md text-center"
              style={{ backgroundColor: "#e87429" }}
            >
              Reserve a Table
            </Link>
          </div>

          {/* WhatsApp contact */}
          <p className="text-[0.65rem] sm:text-xs text-zinc-400">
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
