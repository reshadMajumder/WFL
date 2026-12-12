import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"

export const dynamic = "force-static"

const indexablePaths = [
  "/",
  "/about/",
  "/careers/",
  "/contact/",
  "/getting-started/",
  "/prices/",
  "/services/",
  "/services/air-freight/",
  "/services/road-freight/",
  "/services/sea-freight/",
  "/support/",
]

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
  }))
}
