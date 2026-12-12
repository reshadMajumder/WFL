import type { ReactNode } from "react"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata(
  "Track a Shipment",
  "Enter a consignment number to check shipment tracking information from World Famous Logistics BD.",
  "/tracking/",
  true,
)

export default function TrackingLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <>{children}</>
}
