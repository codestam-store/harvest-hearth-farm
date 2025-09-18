import type { Metadata } from "next"
import { SolutionsPageClient } from "@/components/solutions-page-client"

export const metadata: Metadata = {
  title: "Our Menu - Farm-Fresh Seasonal Dishes",
  description: "Explore our seasonal menu featuring farm-fresh ingredients, artisan-crafted dishes, and locally sourced organic produce. Every dish tells a story of sustainable farming and culinary excellence.",
  keywords: [
    "seasonal menu",
    "farm fresh dishes",
    "organic ingredients",
    "local produce",
    "artisan cooking",
    "sustainable dining",
    "farm to table menu",
    "Harvest Hearth"
  ],
  authors: [{ name: "Codestam Technologies" }],
  creator: "Codestam Technologies",
  publisher: "Codestam Technologies",
  metadataBase: new URL("https://codestam.com"),
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codestam.com/solutions",
    title: "Our Menu - Farm-Fresh Seasonal Dishes",
    description: "Explore our seasonal menu featuring farm-fresh ingredients, artisan-crafted dishes, and locally sourced organic produce. Every dish tells a story of sustainable farming and culinary excellence.",
    siteName: "Harvest &amp; Hearth",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Our Menu - Farm-Fresh Seasonal Dishes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Menu - Farm-Fresh Seasonal Dishes",
    description: "Explore our seasonal menu featuring farm-fresh ingredients, artisan-crafted dishes, and locally sourced organic produce. Every dish tells a story of sustainable farming and culinary excellence.",
    images: ["/og-image.jpg"],
    creator: "@codestam",
  },
}

export default function SolutionsPage() {
  return <SolutionsPageClient />
}