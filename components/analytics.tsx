"use client"

import { Analytics } from "@vercel/analytics/next"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { captureAttribution, trackEvent } from "@/lib/analytics"

export function AnalyticsProvider() {
  const pathname = usePathname()
  const lastTrackedPath = useRef<string | null>(null)

  useEffect(() => {
    captureAttribution()
  }, [])

  useEffect(() => {
    if (!pathname || lastTrackedPath.current === pathname) return
    lastTrackedPath.current = pathname
    if (pathname === "/sports-clubs" || pathname.startsWith("/sports-clubs/")) {
      trackEvent("sports_page_view", { page: pathname })
    }
  }, [pathname])

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target
      if (!(target instanceof Element)) return
      const el = target.closest<HTMLElement>("a[data-analytics], button[data-analytics]")
      if (!el) return
      const name = el.dataset.analytics
      if (!name) return
      trackEvent(name, {
        source: el.dataset.analyticsSource,
        industry: el.dataset.analyticsIndustry,
        label: el.dataset.analyticsLabel,
      })
    }
    document.addEventListener("click", handleClick)
    return () => document.removeEventListener("click", handleClick)
  }, [])

  return <Analytics />
}
