"use client"
import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { readConsent, setConsent } from "@/components/AnalyticsConsent"
import { GA_ID } from "@/lib/analytics"

interface TerminalIntroProps {
  onComplete: () => void
}

// If the visitor never answers the analytics prompt, default to "denied"
// after this long and get out of the way. Short on purpose: the buttons
// mean nobody is actually blocked on a keypress, and the choice can be
// changed at any time on /privacy.
const CONSENT_TIMEOUT_MS = 8_000

// Boot sequence pacing. The whole sequence runs in about 1.3s so the hero
// (the page's main content) is not held back. Typed lines reveal
// TYPE_CHARS_PER_TICK characters each animation frame.
const TYPE_TICK_MS = 16
const TYPE_CHARS_PER_TICK = 4
const FAST_LINE_MS = 25
const BLANK_LINE_MS = 15
const AFTER_TYPED_LINE_MS = 40
const END_HOLD_MS = 250

type BootLine = {
  text: string
  delay: number
  color: string
  fast: boolean
}

type SysInfo = {
  os: string
  cores: string
  mem: string
  res: string
  tz: string
  net: string
}

type ExtNavigator = Navigator & {
  deviceMemory?: number
  connection?: { effectiveType?: string; type?: string }
}

function estimateMemory(cores: number, os: string): string {
  if (os === "iOS")     return "8GB (est.)"
  if (os === "iPadOS")  return cores >= 8 ? "16GB (est.)" : "8GB (est.)"
  if (os === "Android") return cores >= 8 ? "12GB (est.)" : "6GB (est.)"
  if (os === "macOS") {
    if (cores >= 12) return "36GB+ (est.)"
    if (cores >= 10) return "16GB (est.)"
    return "8GB (est.)"
  }
  if (os === "Windows") {
    if (cores >= 16) return "32GB (est.)"
    if (cores >= 8)  return "16GB (est.)"
    if (cores >= 4)  return "8GB (est.)"
    return "4GB (est.)"
  }
  if (os === "Linux") {
    if (cores >= 16) return "≥32GB (est.)"
    if (cores >= 8)  return "16GB (est.)"
    return "8GB (est.)"
  }
  return `${cores * 2}GB (est.)`
}

function getSysInfo(): SysInfo {
  const ua  = navigator.userAgent
  const nav = navigator as ExtNavigator

  let os = "Unknown OS"
  if (/iPhone/i.test(ua))                   os = "iOS"
  else if (/iPad/i.test(ua))                os = "iPadOS"
  else if (/Android/i.test(ua))             os = "Android"
  else if (/Macintosh|Mac OS X/i.test(ua))  os = "macOS"
  else if (/Windows/i.test(ua))             os = "Windows"
  else if (/Linux/i.test(ua))               os = "Linux"

  const coreCount = navigator.hardwareConcurrency || 2
  const cores     = `${coreCount}-core`

  const mem = nav.deviceMemory
    ? `${nav.deviceMemory}GB`
    : estimateMemory(coreCount, os)

  const res = `${screen.width}×${screen.height}  @${window.devicePixelRatio || 1}x`

  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone

  // Network: Chrome exposes navigator.connection; elsewhere time a tiny fetch
  let net: string
  const connType = nav.connection?.effectiveType ?? nav.connection?.type
  if (connType) {
    const labels: Record<string, string> = {
      "slow-2g": "2G (slow)", "2g": "2G", "3g": "3G",
      "4g": "4G / broadband", "wifi": "WiFi",
      "ethernet": "ethernet", "cellular": "cellular",
    }
    net = labels[connType] ?? connType
  } else if (!navigator.onLine) {
    net = "offline"
  } else {
    // Read the page's own request timing instead of firing an extra fetch,
    // so the intro never waits on the network.
    const navEntry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
    const ms = navEntry ? Math.round(navEntry.responseStart - navEntry.requestStart) : NaN
    if (!Number.isFinite(ms) || ms <= 0) net = "online"
    else if (ms < 60)  net = `fibre / LAN  (${ms}ms)`
    else if (ms < 200) net = `broadband  (${ms}ms)`
    else if (ms < 500) net = `4G / cable  (${ms}ms)`
    else               net = `slow connection  (${ms}ms)`
  }

  return { os, cores, mem, res, tz, net }
}

function generateBootLines(h: SysInfo): BootLine[] {
  return [
    { text: "ctOS  v2.6.4    [REMOTE NODE ACCESS]",           delay: 22, color: "text-[#00ff41]", fast: false },
    { text: "Initialising encrypted tunnel...",                delay: 0,  color: "text-zinc-500",  fast: true  },
    { text: "",                                                delay: 0,  color: "",               fast: true  },
    { text: "[SCAN] Probing inbound connection...",            delay: 18, color: "text-zinc-400",  fast: false },
    { text: `[SCAN] OS     .............. ${h.os}`,            delay: 0,  color: "text-zinc-400",  fast: true  },
    { text: `[SCAN] CPU    .............. ${h.cores}`,         delay: 0,  color: "text-zinc-400",  fast: true  },
    { text: `[SCAN] MEM    .............. ${h.mem}`,           delay: 0,  color: "text-zinc-400",  fast: true  },
    { text: `[SCAN] DISP   .............. ${h.res}`,           delay: 0,  color: "text-zinc-400",  fast: true  },
    { text: `[SCAN] TZ     .............. ${h.tz}`,            delay: 0,  color: "text-zinc-400",  fast: true  },
    { text: `[SCAN] NET    .............. ${h.net}`,           delay: 0,  color: "text-zinc-400",  fast: true  },
    { text: "",                                                delay: 0,  color: "",               fast: true  },
    { text: "[CTOS] Establishing secure channel...",           delay: 18, color: "text-zinc-400",  fast: false },
    { text: "[CTOS] Encryption  ......... AES-256-GCM    OK",  delay: 0,  color: "text-[#00ff41]", fast: true  },
    { text: "[CTOS] Identity    ......... masked         OK",  delay: 0,  color: "text-[#00ff41]", fast: true  },
    { text: "",                                                delay: 0,  color: "",               fast: true  },
    { text: "[BREACH] Bypassing firewall...",                  delay: 18, color: "text-amber-400", fast: false },
    { text: "[BREACH] portfolio.enc  ..... decrypted",         delay: 0,  color: "text-[#00ff41]", fast: true  },
    { text: "[BREACH] assets.bundle  ..... loaded",            delay: 0,  color: "text-[#00ff41]", fast: true  },
    { text: "",                                                delay: 0,  color: "",               fast: true  },
    { text: "[AUTH] > ACCESS GRANTED  ██████████ 100%",        delay: 20, color: "text-[#00ff41]", fast: false },
  ]
}

export function TerminalIntro({ onComplete }: TerminalIntroProps) {
  const prefersReducedMotion = useReducedMotion()
  const [visible, setVisible]             = useState(false)
  const [exiting, setExiting]             = useState(false)
  const [bootLines, setBootLines]         = useState<BootLine[]>([])
  const [renderedLines, setRenderedLines] = useState<string[]>([])
  const [phase, setPhase]                 = useState<"boot" | "consent">("boot")
  const [coarsePointer, setCoarsePointer] = useState(false)
  const dismissed = useRef(false)
  const answerRef = useRef<(value: "granted" | "denied") => void>(() => {})

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return
    setCoarsePointer(window.matchMedia("(pointer: coarse)").matches)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) { onComplete(); return }
    if (sessionStorage.getItem("intro_seen") && !(GA_ID && readConsent() === null)) {
      onComplete()
      return
    }
    setVisible(true)

    let cancelled = false
    const timeouts: ReturnType<typeof setTimeout>[] = []
    let consentFallback: ReturnType<typeof setTimeout> | undefined
    const cleanup = { fn: () => {} }

    const needsConsent = !!GA_ID && readConsent() === null

    const run = () => {
      const osInfo = getSysInfo()
      if (cancelled) return

      const lines = generateBootLines(osInfo)
      setBootLines(lines)

      let localPhase: "boot" | "consent" = "boot"

      const dismiss = () => {
        if (dismissed.current) return
        dismissed.current = true
        try { sessionStorage.setItem("intro_seen", "true") } catch {}
        if (consentFallback) clearTimeout(consentFallback)
        // Fade the overlay out with a plain CSS transition, then unmount it
        // and hand control to the page. A fixed timeout guarantees teardown
        // regardless of what else is rendering.
        setExiting(true)
        setTimeout(() => {
          setVisible(false)
          onComplete()
        }, prefersReducedMotion ? 0 : 260)
      }

      const answerConsent = (value: "granted" | "denied") => {
        if (dismissed.current) return
        setConsent(value)
        dismiss()
      }
      answerRef.current = answerConsent

      const onKey = (e: KeyboardEvent) => {
        if (localPhase === "consent") {
          if (e.key === "y" || e.key === "Y") answerConsent("granted")
          else if (e.key === "n" || e.key === "N" || e.key === "Escape") answerConsent("denied")
          // any other key: ignore, keep waiting
        } else {
          handleSkip()
        }
      }
      // During the consent prompt, only the [ allow ] / [ decline ] buttons or
      // the y/n keys answer. A stray tap on the backdrop is ignored so it can't
      // force a choice; the fallback timeout defaults to "denied" if there is
      // no answer.
      const onClick = () => {
        if (localPhase !== "consent") handleSkip()
      }

      const enterConsent = () => {
        if (cancelled || dismissed.current || localPhase === "consent") return
        localPhase = "consent"
        timeouts.forEach(clearTimeout)
        setRenderedLines(lines.map((l) => l.text))
        setPhase("consent")
        consentFallback = setTimeout(() => answerConsent("denied"), CONSENT_TIMEOUT_MS)
      }

      const handleSkip = () => {
        if (needsConsent) enterConsent()
        else dismiss()
      }

      window.addEventListener("keydown", onKey)
      window.addEventListener("click", onClick)
      cleanup.fn = () => {
        window.removeEventListener("keydown", onKey)
        window.removeEventListener("click", onClick)
      }

      let cursor = 0
      lines.forEach((line, lineIdx) => {
        if (line.text === "") {
          timeouts.push(setTimeout(() => {
            if (!cancelled) setRenderedLines(prev => [...prev, ""])
          }, cursor))
          cursor += BLANK_LINE_MS
          return
        }

        if (line.fast) {
          timeouts.push(setTimeout(() => {
            if (!cancelled) setRenderedLines(prev => [...prev, line.text])
          }, cursor))
          cursor += FAST_LINE_MS
          return
        }

        const ticks = Math.ceil(line.text.length / TYPE_CHARS_PER_TICK)
        for (let tick = 1; tick <= ticks; tick++) {
          const partial = line.text.slice(0, tick * TYPE_CHARS_PER_TICK)
          timeouts.push(setTimeout(() => {
            if (!cancelled) {
              setRenderedLines(prev => {
                const next = [...prev]
                next[lineIdx] = partial
                return next
              })
            }
          }, cursor + (tick - 1) * TYPE_TICK_MS))
        }
        cursor += ticks * TYPE_TICK_MS + AFTER_TYPED_LINE_MS
      })

      timeouts.push(setTimeout(() => { if (!cancelled) handleSkip() }, cursor + END_HOLD_MS))
    }

    run()

    return () => {
      cancelled = true
      timeouts.forEach(clearTimeout)
      if (consentFallback) clearTimeout(consentFallback)
      cleanup.fn()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh] sm:pt-[14vh]"
      style={{
        background: "#000",
        opacity: exiting ? 0 : 1,
        transition: prefersReducedMotion ? "none" : "opacity 0.25s ease",
        pointerEvents: exiting ? "none" : "auto",
      }}
    >
      <div
        className="relative w-full max-w-2xl font-mono text-[11px] sm:text-sm"
        style={{
          background: "#080808",
          border: "1px solid rgba(0,255,65,0.22)",
          boxShadow: "0 0 40px rgba(0,255,65,0.08), 0 0 80px rgba(0,255,65,0.04)",
        }}
      >
        {/* Scanlines */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          aria-hidden
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)",
          }}
        />

        {/* Title bar */}
        <div
          className="flex items-center justify-between px-4 py-2.5 border-b"
          style={{ borderColor: "rgba(0,255,65,0.18)", background: "#0c0c0c" }}
        >
          <div className="flex items-center gap-3">
            <span className="text-[#00ff41] font-bold tracking-[0.25em] text-xs">ctOS</span>
            <span className="text-zinc-700 text-xs">─</span>
            <span className="text-zinc-500 text-xs tracking-wider">REMOTE NODE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse" />
            <span className="text-[#00ff41] text-xs tracking-widest">SECURE</span>
          </div>
        </div>

        {/* Boot output */}
        <div className="p-5 space-y-0.5 min-h-[500px] sm:min-h-[560px]">
          {bootLines.map((line, i) => {
            const rendered = renderedLines[i]
            if (rendered === undefined) return null
            if (rendered === "") return <div key={i} className="h-3" />
            return (
              <p key={i} className={line.color || "text-zinc-400"}>
                {rendered}
                {phase === "boot" && i === renderedLines.length - 1 && rendered !== line.text && (
                  <span className="animate-pulse text-[#00ff41]">█</span>
                )}
              </p>
            )
          })}

          {phase === "consent" && (
            <div className="pt-3">
              <p className="text-zinc-300">
                <span className="text-[#00ff41]">~</span> $ allow anonymous analytics?{" "}
                <span className="text-zinc-500">[y/N]</span>
                <span className="animate-pulse text-[#00ff41]">█</span>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => answerRef.current("granted")}
                  className="border border-[#00ff41]/40 px-4 py-2 text-xs text-[#00ff41] transition-colors hover:bg-[#00ff41]/10 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#00ff41]"
                >
                  [ allow ]
                </button>
                <button
                  type="button"
                  onClick={() => answerRef.current("denied")}
                  className="border border-zinc-700 px-4 py-2 text-xs text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-zinc-500"
                >
                  [ decline ]
                </button>
                <a
                  href="/privacy"
                  className="ml-1 text-zinc-500 underline underline-offset-2 hover:text-[#00ff41]"
                >
                  privacy
                </a>
              </div>
              <p className="text-zinc-600 text-[11px] mt-2">
                {coarsePointer ? "tap a choice" : "press y to allow, n to decline"} · no answer defaults to decline
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-5 py-2 border-t text-zinc-600 text-xs"
          style={{ borderColor: "rgba(0,255,65,0.12)" }}
        >
          {phase === "consent"
            ? coarsePointer
              ? "awaiting response — tap allow or decline"
              : "awaiting response — y / n"
            : "↵ any key — abort sequence"}
        </div>
      </div>
    </div>
  )
}
