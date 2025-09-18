import type { Metadata } from "next"
import { AboutPageClient } from "@/components/about-page-client"

export const metadata: Metadata = {
  title: "Our Story - From Seed to Plate Journey",
  description: "Discover the story behind Harvest &amp; Hearth, from our humble beginnings as a 5-acre farm to becoming a thriving farm-to-table restaurant. Meet our passionate team and learn about our sustainable farming values.",
  keywords: [
    "farm story",
    "sustainable farming history",
    "organic farm journey",
    "farm to table restaurant",
    "agricultural heritage",
    "farming family",
    "community farm",
    "Harvest Hearth"
  ],
  authors: [{ name: "Codestam Technologies" }],
  creator: "Codestam Technologies",
  publisher: "Codestam Technologies",
  metadataBase: new URL("https://codestam.com"),
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codestam.com/about",
    title: "Our Story - From Seed to Plate Journey",
    description: "Discover the story behind Harvest &amp; Hearth, from our humble beginnings as a 5-acre farm to becoming a thriving farm-to-table restaurant. Meet our passionate team and learn about our sustainable farming values.",
    siteName: "Harvest &amp; Hearth",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Our Story - From Seed to Plate Journey",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story - From Seed to Plate Journey",
    description: "Discover the story behind Harvest &amp; Hearth, from our humble beginnings as a 5-acre farm to becoming a thriving farm-to-table restaurant. Meet our passionate team and learn about our sustainable farming values.",
    images: ["/og-image.jpg"],
    creator: "@codestam",
  },
}

export default function AboutPage() {
  return <AboutPageClient />
}