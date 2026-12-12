import type { ReactNode } from "react"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata(
  "Logistics Careers in Bangladesh",
  "Explore career opportunities at World Famous Logistics BD and learn how to apply to join our logistics team in Bangladesh.",
  "/careers/",
)

export default function CareersLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <>{children}</>
}
