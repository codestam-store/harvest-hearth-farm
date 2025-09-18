import type { Metadata } from "next"
import { IndustriesPageClient } from "@/components/industries-page-client"

export const metadata: Metadata = {
  title: "Experiences - Farm Tours, Cooking Classes &amp; Events",
  description: "Immerse yourself in farm life with our hands-on experiences including harvest tours, cooking classes, photography workshops, and seasonal events. Create lasting memories at our sustainable farm.",
  keywords: [
    "farm experiences",
    "cooking classes",
    "farm tours",
    "harvest experience",
    "photography workshop",
    "seasonal events",
    "farm to table dining",
    "Harvest Hearth"
  ],
  authors: [{ name: "Codestam Technologies" }],
  creator: "Codestam Technologies",
  publisher: "Codestam Technologies",
  metadataBase: new URL("https://codestam.com"),
  alternates: {
    canonical: "/industries",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codestam.com/industries",
    title: "Experiences - Farm Tours, Cooking Classes &amp; Events",
    description: "Immerse yourself in farm life with our hands-on experiences including harvest tours, cooking classes, photography workshops, and seasonal events. Create lasting memories at our sustainable farm.",
    siteName: "Harvest &amp; Hearth",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Experiences - Farm Tours, Cooking Classes &amp; Events",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Experiences - Farm Tours, Cooking Classes &amp; Events",
    description: "Immerse yourself in farm life with our hands-on experiences including harvest tours, cooking classes, photography workshops, and seasonal events. Create lasting memories at our sustainable farm.",
    images: ["/og-image.jpg"],
    creator: "@codestam",
  },
}

export default function IndustriesPage() {
  return <IndustriesPageClient />
}