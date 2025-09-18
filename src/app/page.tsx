
import type { Metadata } from "next"
import { HomePageClient } from "@/components/home-page-client"

export const metadata: Metadata = {
  title: "Harvest &amp; Hearth - Artisan Farm-to-Table Culinary Experience",
  description: "Discover the authentic taste of farm-fresh ingredients at Harvest &amp; Hearth. We craft exceptional culinary experiences using locally sourced, organic produce and time-honored artisan techniques that celebrate the bounty of the earth.",
  keywords: [
    "farm to table",
    "artisan food",
    "organic cuisine",
    "local ingredients",
    "sustainable dining",
    "handcrafted meals",
    "seasonal menu",
    "rustic cooking",
    "culinary arts",
    "fresh produce",
    "traditional recipes",
    "Harvest Hearth"
  ],
  authors: [{ name: "Codestam Technologies" }],
  creator: "Codestam Technologies",
  publisher: "Codestam Technologies",
  metadataBase: new URL("https://codestam.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codestam.com",
    title: "Harvest &amp; Hearth - Artisan Farm-to-Table Culinary Experience",
    description: "Discover the authentic taste of farm-fresh ingredients at Harvest &amp; Hearth. We craft exceptional culinary experiences using locally sourced, organic produce and time-honored artisan techniques that celebrate the bounty of the earth.",
    siteName: "Harvest &amp; Hearth",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Harvest &amp; Hearth - Artisan Farm-to-Table Culinary Experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harvest &amp; Hearth - Artisan Farm-to-Table Culinary Experience",
    description: "Discover the authentic taste of farm-fresh ingredients at Harvest &amp; Hearth. We craft exceptional culinary experiences using locally sourced, organic produce and time-honored artisan techniques that celebrate the bounty of the earth.",
    images: ["/og-image.jpg"],
    creator: "@codestam",
  },
}

export default function HomePage() {
  return <HomePageClient />
}
