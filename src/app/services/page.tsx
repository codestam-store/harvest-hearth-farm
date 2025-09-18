import type { Metadata } from "next"
import { ServicesPageClient } from "@/components/services-page-client"

export const metadata: Metadata = {
  title: "Farm Fresh - Sustainable Organic Farming Practices",
  description: "Discover our sustainable organic farming practices including water conservation, solar power, composting, and heirloom varieties. Learn how we nurture the earth to bring you the freshest produce.",
  keywords: [
    "organic farming",
    "sustainable agriculture",
    "water conservation",
    "solar powered farm",
    "heirloom varieties",
    "composting",
    "farm fresh produce",
    "Harvest Hearth"
  ],
  authors: [{ name: "Codestam Technologies" }],
  creator: "Codestam Technologies",
  publisher: "Codestam Technologies",
  metadataBase: new URL("https://codestam.com"),
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codestam.com/services",
    title: "Farm Fresh - Sustainable Organic Farming Practices",
    description: "Discover our sustainable organic farming practices including water conservation, solar power, composting, and heirloom varieties. Learn how we nurture the earth to bring you the freshest produce.",
    siteName: "Harvest &amp; Hearth",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Farm Fresh - Sustainable Organic Farming Practices",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Farm Fresh - Sustainable Organic Farming Practices",
    description: "Discover our sustainable organic farming practices including water conservation, solar power, composting, and heirloom varieties. Learn how we nurture the earth to bring you the freshest produce.",
    images: ["/og-image.jpg"],
    creator: "@codestam",
  },
}

export default function ServicesPage() {
  return <ServicesPageClient />
}