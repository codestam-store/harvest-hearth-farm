import type { Metadata } from "next"
import { ContactPageClient } from "@/components/contact-page-client"

export const metadata: Metadata = {
  title: "Contact Us - Visit Our Farm &amp; Restaurant",
  description: "Get in touch with Harvest &amp; Hearth for restaurant reservations, farm tours, private events, and general inquiries. Located in Greenfield Valley, CA. Multiple ways to connect with our farm family.",
  keywords: [
    "contact farm restaurant",
    "restaurant reservations",
    "farm tours booking",
    "private events",
    "farm store hours",
    "visit organic farm",
    "Greenfield Valley",
    "Harvest Hearth"
  ],
  authors: [{ name: "Codestam Technologies" }],
  creator: "Codestam Technologies",
  publisher: "Codestam Technologies",
  metadataBase: new URL("https://codestam.com"),
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codestam.com/contact",
    title: "Contact Us - Visit Our Farm &amp; Restaurant",
    description: "Get in touch with Harvest &amp; Hearth for restaurant reservations, farm tours, private events, and general inquiries. Located in Greenfield Valley, CA. Multiple ways to connect with our farm family.",
    siteName: "Harvest &amp; Hearth",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Us - Visit Our Farm &amp; Restaurant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us - Visit Our Farm &amp; Restaurant",
    description: "Get in touch with Harvest &amp; Hearth for restaurant reservations, farm tours, private events, and general inquiries. Located in Greenfield Valley, CA. Multiple ways to connect with our farm family.",
    images: ["/og-image.jpg"],
    creator: "@codestam",
  },
}

export default function ContactPage() {
  return <ContactPageClient />
}