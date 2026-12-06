import type { Metadata } from "next";
import { RestaurantContent } from "./RestaurantContent";

export const metadata: Metadata = {
  title: "Restaurant | Fine Dining & Steaks",
  description:
    "Indulge in artisanal culinary creations, signature steaks, and curated fine dining at Stakeout BT Restaurant in Blantyre.",
  alternates: {
    canonical: "/restaurant",
  },
  openGraph: {
    title: "Restaurant | Fine Dining & Steaks — Stakeout BT",
    description:
      "Artisanal culinary creations, signature prime steaks, and curated fine dining in Blantyre.",
    url: "/restaurant",
    images: [
      {
        url: "/hero.jpg",
        width: 735,
        height: 410,
        alt: "Stakeout BT Restaurant — Fine Dining in Blantyre",
      },
    ],
  },
};

export default function RestaurantPage() {
  return <RestaurantContent />;
}
