import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { NavbarConditional } from "@/components/layout/NavbarConditional";

config.autoAddCss = false;

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://stakeoutbt.com";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfc" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Stakeout BT | Restaurant, Lounge & Club — Blantyre",
    template: "%s | Stakeout BT",
  },
  description:
    "Blantyre's premier dining and nightlife destination. Experience signature fine dining, handcrafted cocktails, ambient soundscapes, and high-energy club nights at Stakeout BT.",
  applicationName: "Stakeout BT",
  authors: [{ name: "Stakeout BT", url: siteUrl }],
  creator: "Stakeout BT",
  publisher: "Stakeout BT",
  keywords: [
    "Stakeout BT",
    "Stakeout Blantyre",
    "Restaurant in Blantyre",
    "Club in Blantyre",
    "Lounge in Blantyre",
    "Malawi nightlife",
    "Fine dining Malawi",
    "Cocktail bar Blantyre",
    "Steakhouse Blantyre",
    "Table reservation Blantyre",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Stakeout BT",
    title: "Stakeout BT | Restaurant, Lounge & Club — Blantyre",
    description:
      "Blantyre's premier dining and nightlife destination. Experience signature fine dining, handcrafted cocktails, ambient soundscapes, and high-energy club nights.",
    images: [
      {
        url: "/ogimage.jpg",
        width: 1200,
        height: 630,
        alt: "Stakeout BT — Restaurant, Lounge & Club in Blantyre",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stakeout BT | Restaurant, Lounge & Club — Blantyre",
    description:
      "Blantyre's premier dining and nightlife destination. Book your table at Stakeout BT Restaurant, Lounge or Club.",
    images: ["/ogimage.jpg"],
    creator: "@StakeoutBT",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Restaurant", "NightClub", "BarOrPub"],
      "@id": `${siteUrl}/#organization`,
      name: "Stakeout BT",
      alternateName: "Stakeout",
      url: siteUrl,
      image: `${siteUrl}/ogimage.jpg`,
      description:
        "Blantyre's premier dining and nightlife destination featuring a fine dining restaurant, sophisticated cocktail lounge, and electric nightclub.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Blantyre",
        addressCountry: "MW",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -15.7861,
        longitude: 35.0058,
      },
      priceRange: "$$$",
      servesCuisine: ["International", "Steakhouse", "Cocktails"],
      hasMenu: `${siteUrl}/restaurant`,
      acceptsReservations: "true",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased overflow-x-hidden w-full max-w-full">
        <ThemeProvider>
          <NavbarConditional />
          <main className="overflow-x-hidden w-full max-w-full">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
