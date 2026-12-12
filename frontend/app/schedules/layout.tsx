import type { ReactNode } from "react"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata(
  "Freight Schedules",
  "View sample air and ocean freight schedules from World Famous Logistics BD.",
  "/schedules/",
  true,
)

export default function SchedulesLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <>{children}</>
}
