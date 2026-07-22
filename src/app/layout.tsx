import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { CanvasRoot } from "@/components/canvas/CanvasRoot";
import { DayField } from "@/components/DayField";
import { TideLine } from "@/components/TideLine";
import { Preloader } from "@/components/Preloader";
import { LightEngine } from "@/components/LightEngine";
import { TideLineDriver } from "@/components/TideLineDriver";
import { FxDriver } from "@/components/FxDriver";
import { CustomCursor } from "@/components/CustomCursor";

const cabinet = localFont({
  src: "../fonts/CabinetGrotesk-Variable.woff2",
  variable: "--font-cabinet",
  weight: "100 900",
  display: "swap",
});

const switzer = localFont({
  src: [
    {
      path: "../fonts/Switzer-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../fonts/Switzer-VariableItalic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-switzer",
  display: "swap",
});

const gambetta = localFont({
  src: [
    {
      path: "../fonts/Gambetta-Variable.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../fonts/Gambetta-VariableItalic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-gambetta",
  display: "swap",
});

const spaceMono = localFont({
  src: [
    { path: "../fonts/SpaceMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/SpaceMono-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-space-mono",
  display: "swap",
});

const DESCRIPTION =
  "A house on the edge of the tide. Twelve rooms on a headland above Ondine Bay, a kitchen that cooks over coals, and no schedule but the tide and the light.";

export const metadata: Metadata = {
  metadataBase: new URL("https://thelittoral.au"),
  title: "The Littoral — twelve rooms above Ondine Bay",
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "The Littoral — twelve rooms above Ondine Bay",
    description: DESCRIPTION,
    url: "/",
    siteName: "The Littoral",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "THE LITTORAL — the wordmark standing on a hairline horizon over deep water at first light",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Littoral — twelve rooms above Ondine Bay",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b2027",
};

/** Real, correct structured data is part of shipping like a real client (§9). */
const HOTEL_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "The Littoral",
  description: DESCRIPTION,
  url: "https://thelittoral.au",
  image: "https://thelittoral.au/og.png",
  email: "stay@thelittoral.au",
  telephone: "+61 2 4200 1212",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1 Headland Track",
    addressLocality: "Ondine Bay",
    addressRegion: "NSW",
    addressCountry: "AU",
  },
  geo: { "@type": "GeoCoordinates", latitude: -34.4667, longitude: 150.9 },
  priceRange: "A$420–A$1,600",
  numberOfRooms: 12,
  petsAllowed: true,
  checkinTime: "14:00",
  checkoutTime: "11:00",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Ember — beach fire-kitchen", value: true },
    { "@type": "LocationFeatureSpecification", name: "Sauna on the sand", value: true },
    { "@type": "LocationFeatureSpecification", name: "Dogs welcome", value: true },
    { "@type": "LocationFeatureSpecification", name: "Beach access", value: true },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-AU"
      className={`${cabinet.variable} ${switzer.variable} ${gambetta.variable} ${spaceMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(HOTEL_SCHEMA) }}
        />
        <DayField />
        <CanvasRoot />
        <SmoothScroll>{children}</SmoothScroll>
        <Nav />
        <TideLine />
        <TideLineDriver />
        <FxDriver />
        <LightEngine />
        <Preloader />
        <CustomCursor />
      </body>
    </html>
  );
}
