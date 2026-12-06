import type { Metadata } from "next";
import { ClubContent } from "./ClubContent";

export const metadata: Metadata = {
  title: "The Club | Nightlife, DJs & VIP Experience",
  description:
    "Blantyre's ultimate nightlife destination. Experience high-energy dance floors, resident DJs, VIP bottle service, and electric soundscapes at Stakeout BT Club.",
  alternates: {
    canonical: "/club",
  },
  openGraph: {
    title: "The Club | Nightlife & DJs — Stakeout BT",
    description:
      "Blantyre's ultimate nightlife destination with top DJs, VIP bottle service, and electric soundscapes.",
    url: "/club",
    images: [
      {
        url: "/hero.jpg",
        width: 735,
        height: 410,
        alt: "Stakeout BT Club — Blantyre Nightlife",
      },
    ],
  },
};

export default function ClubPage() {
  return <ClubContent />;
}
