"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { StickyReserve } from "./StickyReserve";

/**
 * Renders Navbar + StickyReserve on every route except those
 * listed in HIDDEN_ROUTES (e.g. the standalone menu page).
 */
const HIDDEN_ROUTES = ["/menu"];

export function NavbarConditional() {
  const pathname = usePathname();
  const hidden = HIDDEN_ROUTES.some((r) => pathname === r || pathname.startsWith(r + "/"));
  if (hidden) return null;
  return (
    <>
      <Navbar />
      <StickyReserve />
    </>
  );
}
