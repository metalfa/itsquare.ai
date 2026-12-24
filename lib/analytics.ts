import { track } from "@vercel/analytics"

export type AnalyticsValue = string | number | boolean | null | undefined
export type AnalyticsProperties = Record<string, AnalyticsValue>

const STORAGE_KEY = "itsquare_attribution_v1"
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id", "ref"] as const

type Attribution = Record<string, string>

function readStoredAttribution(): Attribution {
  if (typeof window === "undefined") return {}
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== "object") return {}
    const clean: Attribution = {}
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === "string" && value.length <= 180) clean[key] = value
    }
    return clean
  } catch {
    return {}
  }
}

/** Keeps first-touch UTM and referral attribution for the browser session. */
export function captureAttribution() {
  if (typeof window === "undefined") return
  try {
    if (window.sessionStorage.getItem(STORAGE_KEY)) return
    const params = new URLSearchParams(window.location.search)
    const attribution: Attribution = {}
    for (const key of UTM_KEYS) {
      const value = params.get(key)
      if (value) attribution[key] = value.slice(0, 180)
    }
    if (document.referrer) {
      try {
        const referrerHost = new URL(document.referrer).hostname
        if (referrerHost && referrerHost !== window.location.hostname) attribution.referrer = referrerHost
      } catch {
        /* ignore malformed referrer */
      }
    }
    attribution.landing_path = window.location.pathname
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution))
  } catch {
    /* storage unavailable — analytics still works without attribution */
  }
}

export function readAttribution(): Attribution {
  return readStoredAttribution()
}

/** Sends a named event to Vercel Analytics with session attribution attached. */
export function trackEvent(name: string, properties: AnalyticsProperties = {}) {
  if (typeof window === "undefined") return
  const payload: Record<string, string | number | boolean | null> = {}
  for (const [key, value] of Object.entries({ ...readStoredAttribution(), ...properties })) {
    if (value === undefined || value === null || value === "") continue
    payload[key] = value
  }
  try {
    track(name, payload)
  } catch {
    /* never block the interface on analytics */
  }
}
