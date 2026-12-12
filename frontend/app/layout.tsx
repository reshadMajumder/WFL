import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { JsonLd } from "@/components/json-ld"
import { BUSINESS_STRUCTURED_DATA, DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "World Famous Logistics BD | Freight Forwarder in Bangladesh",
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  icons: {
    icon: "/wfl-logo.png",
    apple: "/wfl-logo.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    title: "World Famous Logistics BD | Freight Forwarder in Bangladesh",
    description: DEFAULT_DESCRIPTION,
    images: [{ url: "/wfl-logo.png", alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: "World Famous Logistics BD | Freight Forwarder in Bangladesh",
    description: DEFAULT_DESCRIPTION,
    images: ["/wfl-logo.png"],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <JsonLd data={BUSINESS_STRUCTURED_DATA} />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
