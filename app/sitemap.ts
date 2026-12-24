import type { MetadataRoute } from "next"
import { blogPosts } from "@/lib/blog-posts"
import { services } from "@/lib/services"

const siteUrl = "https://itsquare.ai"

const coreRoutes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/sports-clubs", priority: 0.9 },
  { path: "/professional-services", priority: 0.8 },
  { path: "/healthcare", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
  { path: "/blog", priority: 0.6 },
  { path: "/risk-assessment", priority: 0.6 },
  { path: "/readiness-check", priority: 0.6 },
  { path: "/safe-ai", priority: 0.6 },
  { path: "/partners", priority: 0.5 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceRoutes = services.map((service) => ({
    path: `/services/${service.slug}`,
    priority: 0.8,
  }))

  return [
    ...[...coreRoutes, ...serviceRoutes].map(({ path, priority }) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...blogPosts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ]
}
