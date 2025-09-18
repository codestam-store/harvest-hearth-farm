import type { Metadata } from "next"
import { ResourcesPageClient } from "@/components/resources-page-client"

export const metadata: Metadata = {
  title: "Stories - Farm Tales, Recipes &amp; Sustainable Living",
  description: "Read inspiring stories from our farm including sustainable farming practices, seasonal recipes, community tales, and the people who make our farm-to-table journey possible.",
  keywords: [
    "farm stories",
    "sustainable farming",
    "seasonal recipes",
    "community tales",
    "organic farming stories",
    "farm life",
    "agricultural heritage",
    "Harvest Hearth"
  ],
  authors: [{ name: "Codestam Technologies" }],
  creator: "Codestam Technologies",
  publisher: "Codestam Technologies",
  metadataBase: new URL("https://codestam.com"),
  alternates: {
    canonical: "/resources",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codestam.com/resources",
    title: "Stories - Farm Tales, Recipes &amp; Sustainable Living",
    description: "Read inspiring stories from our farm including sustainable farming practices, seasonal recipes, community tales, and the people who make our farm-to-table journey possible.",
    siteName: "Harvest &amp; Hearth",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Stories - Farm Tales, Recipes &amp; Sustainable Living",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stories - Farm Tales, Recipes &amp; Sustainable Living",
    description: "Read inspiring stories from our farm including sustainable farming practices, seasonal recipes, community tales, and the people who make our farm-to-table journey possible.",
    images: ["/og-image.jpg"],
    creator: "@codestam",
  },
}

export default function ResourcesPage() {
  return <ResourcesPageClient />
}