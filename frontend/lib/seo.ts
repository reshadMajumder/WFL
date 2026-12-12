import type { Metadata } from "next"

export const SITE_URL = "https://worldfamouslogistics.com"
export const SITE_NAME = "World Famous Logistics BD"
export const DEFAULT_DESCRIPTION =
  "Bangladesh-based freight forwarding for air, sea and road cargo, customs clearance and international shipping. Contact World Famous Logistics BD for a quote."

export function createPageMetadata(title: string, description: string, path: string, noIndex = false): Metadata {
  const url = new URL(path, SITE_URL).toString()
  const image = new URL("/wfl-logo.png", SITE_URL).toString()

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      title,
      description,
      images: [{ url: image, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  }
}

export const BUSINESS_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "WFL",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: "WFL",
      url: SITE_URL,
      logo: `${SITE_URL}/wfl-logo.png`,
      image: `${SITE_URL}/wfl-logo.png`,
      description: DEFAULT_DESCRIPTION,
      slogan: "Your Cargo, Our Commitment",
      foundingDate: "2009",
      telephone: "+880-02334419246",
      areaServed: "Worldwide",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1st Floor (1st Staircase), 1837 Abdus Sattar By Lane, Sk. Mujib Road, Agrabad",
        addressLocality: "Chattogram",
        postalCode: "4100",
        addressCountry: "BD",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 22.328937503525104,
        longitude: 91.81005330853522,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "https://schema.org/Sunday",
            "https://schema.org/Monday",
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
          ],
          opens: "09:00",
          closes: "18:00",
        },
      ],
    },
  ],
}
