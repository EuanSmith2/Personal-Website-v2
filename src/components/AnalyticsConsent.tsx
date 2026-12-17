"use client"

import { useEffect, useState } from "react"
import Script from "next/script"
import { GoogleAnalytics } from "@next/third-parties/google"
import { CLARITY_ID, GA_ID } from "@/lib/analytics"

const KEY = "analytics-consent"

export type ConsentValue = "granted" | "denied" | null

export function readConsent(): ConsentValue {
  try {
    const v = localStorage.getItem(KEY)
    return v === "granted" || v === "denied" ? v : null
  } catch {
    return null
  }
}

export function setConsent(value: "granted" | "denied") {
  try {
    localStorage.setItem(KEY, value)
  } catch {
    /* private mode / storage disabled — session only */
  }
  window.dispatchEvent(new CustomEvent("analytics-consent", { detail: value }))
}

function useConsent(): ConsentValue {
  const [consent, setConsentState] = useState<ConsentValue>(null)

  useEffect(() => {
    setConsentState(readConsent())
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent).detail
      setConsentState(detail === "granted" || detail === "denied" ? detail : readConsent())
    }
    window.addEventListener("analytics-consent", onChange)
    return () => window.removeEventListener("analytics-consent", onChange)
  }, [])

  return consent
}

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] }

function clarity(...args: unknown[]) {
  const w = window as unknown as { clarity?: ClarityFn }
  if (!w.clarity) {
    const fn: ClarityFn = (...a: unknown[]) => {
      ;(fn.q = fn.q || []).push(a)
    }
    w.clarity = fn
  }
  w.clarity(...args)
}

// Clarity snippet. Consent starts as denied (cookieless) and is queued before the tag loads.
const CLARITY_SNIPPET = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`

/**
 * Microsoft Clarity on every page. Without consent it runs cookieless (each page view is
 * its own session). With consent it sets its cookies, so visits link up across pages.
 * Ad storage stays denied either way: no Microsoft Ads cookies.
 */
function ClarityTracking({ consent }: { consent: ConsentValue }) {
  useEffect(() => {
    if (!CLARITY_ID) return
    clarity("consentv2", {
      ad_Storage: "denied",
      analytics_Storage: consent === "granted" ? "granted" : "denied",
    })
    clarity("set", "consent", consent ?? "not set")
  }, [consent])

  useEffect(() => {
    if (!CLARITY_ID) return
    // Tag sessions with where they came from, so recordings can be filtered by campaign.
    const params = new URLSearchParams(window.location.search)
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "ref"]) {
      const v = params.get(key)
      if (v) clarity("set", key, v.slice(0, 100))
    }
    if (document.referrer) {
      try {
        clarity("set", "referrer_host", new URL(document.referrer).hostname)
      } catch {
        /* malformed referrer */
      }
    }
    const coarse = window.matchMedia("(pointer: coarse)").matches
    clarity("set", "pointer", coarse ? "touch" : "mouse")
  }, [])

  if (!CLARITY_ID) return null
  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {CLARITY_SNIPPET}
    </Script>
  )
}

/** Clarity always (cookieless until opt-in); Google Analytics only after the visitor opts in. */
export function AnalyticsConsent() {
  const consent = useConsent()
  return (
    <>
      <ClarityTracking consent={consent} />
      {GA_ID && consent === "granted" ? <GoogleAnalytics gaId={GA_ID} /> : null}
    </>
  )
}

/** A small control for the privacy page so a visitor can change their mind. */
export function ConsentToggle() {
  const consent = useConsent()

  if (!GA_ID) {
    return (
      <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
        Google Analytics is not currently enabled on this site.
      </p>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <span style={{ color: "var(--text-secondary)" }}>
        Analytics consent: <strong style={{ color: "var(--text-primary)" }}>{consent ?? "not set"}</strong>
      </span>
      <button
        onClick={() => setConsent(consent === "granted" ? "denied" : "granted")}
        className="font-mono text-xs px-3 py-1 rounded border hover:text-cyan-400 transition-colors"
        style={{ borderColor: "var(--border)", color: "var(--accent-cyan)" }}
      >
        {consent === "granted" ? "Withdraw consent" : "Allow analytics"}
      </button>
    </div>
  )
}
