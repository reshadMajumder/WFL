import type { ReactNode } from "react"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata(
  "Contact a Freight Forwarder in Bangladesh",
  "Contact World Famous Logistics BD in Chattogram, Bangladesh for air, sea and road freight, customs clearance and international shipping quotes.",
  "/contact/",
)

export default function ContactLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <>{children}</>
}
