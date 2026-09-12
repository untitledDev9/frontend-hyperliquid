import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// ─── Constants ───────────────────────────────────────────────────────────────

const SESSION_KEY = 'hyperliquid-intro-seen'
const LOADING_DURATION_MS = 3400
const EXPLODING_DURATION_MS = 1000
const RESIZE_DEBOUNCE_MS = 100

// ─── Types ────────────────────────────────────────────────────────────────────

type Phase = 'loading' | 'exploding' | 'done'

type Drop = {
  angle: number
  dist: number
  r: number
  speed: number
  wobble: number
  vx: number
  vy: number
  x: number
  y: number
  burst: boolean
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getInitialPhase(): Phase {
  try {
    if (sessionStorage.getItem(SESSION_KEY)) return 'done'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sessionStorage.setItem(SESSION_KEY, '1')
      return 'done'
    }
  } catch {
    // SSR / private browsing — fall through to 'loading'
  }
  return 'loading'
}

function clampSplashSize(width: number): number {
  return Math.min(320, Math.max(200, width * 0.6))
}

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useSplashSize(): number {
  const [size, setSize] = useState(() =>
    typeof window === 'undefined' ? 320 : clampSplashSize(window.innerWidth),
  )

  useEffect(() => {
    let raf = 0

    const onResize = () => {
      cancelAnimationFrame(raf)
      // Debounce via rAF — avoids thrashing on rapid resize events
      raf = requestAnimationFrame(() =>
        setSize(clampSplashSize(window.innerWidth)),
      )
    }

    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return size
}

// ─── LiquidCore ──────────────────────────────────────────────────────────────

/**
 * Fluid metaball canvas.
 * 6 organic blobs drift like liquid, joined by a gooey SVG filter so they
 * merge and separate like mercury. On burst the blobs shoot outward and the
 * surface tension breaks.
 */
function LiquidCore({ burst, size }: { burst: boolean; size: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  // Stable refs so the animation loop never captures stale closure values
  const burstRef = useRef(false)
  const dropsRef = useRef<Drop[]>([])
  const sizeRef = useRef(size)

  // Keep refs in sync with props without restarting the loop
  burstRef.current = burst
  sizeRef.current = size

  // ── Canvas setup: only re-run when `size` changes ─────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const s = sizeRef.current
    const scale = s / 320
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    canvas.width = s * dpr
    canvas.height = s * dpr
    canvas.style.width = `${s}px`
    canvas.style.height = `${s}px`

    const ctx = canvas.getContext('2d')!
    ctx.scale(dpr, dpr)

    const cx = s / 2
    const cy = s / 2

    dropsRef.current = Array.from({ length: 6 }, (_, i) => ({
      angle: (i / 6) * Math.PI * 2,
      dist: (18 + (i % 3) * 10) * scale,
      r: (30 - (i % 3) * 6) * scale,
      speed: 0.4 + (i % 4) * 0.18,
      wobble: Math.random() * Math.PI * 2,
      vx: 0,
      vy: 0,
      x: cx,
      y: cy,
      burst: false,
    }))
  }, [size])

  // ── Animation loop: run once, read from refs ──────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let t = 0

    const draw = () => {
      const s = sizeRef.current
      const cx = s / 2
      const cy = s / 2
      const bursting = burstRef.current
      const drops = dropsRef.current

      t += 0.016
      ctx.clearRect(0, 0, s, s)

      const grad = ctx.createLinearGradient(cx - 60, cy - 60, cx + 60, cy + 60)
      grad.addColorStop(0, '#6ee7b7')
      grad.addColorStop(0.55, '#34d399')
      grad.addColorStop(1, '#059669')

      for (const d of drops) {
        if (bursting) {
          // Initialise burst velocity exactly once per drop
          if (!d.burst) {
            const a = d.angle + d.wobble
            d.vx = Math.cos(a) * (5 + Math.random() * 4)
            d.vy = Math.sin(a) * (5 + Math.random() * 4)
            d.burst = true
          }
          d.x += d.vx
          d.y += d.vy
          d.vy += 0.35  // gravity
          d.vx *= 0.99
          d.r = Math.max(d.r * 0.985, 0)
        } else {
          const a = d.angle + Math.sin(t * d.speed + d.wobble) * 0.9
          const dist = d.dist + Math.sin(t * (d.speed + 0.3) + d.wobble) * 14
          d.x = cx + Math.cos(a) * dist
          d.y = cy + Math.sin(a) * dist
        }

        if (d.r <= 0) continue

        const g = ctx.createRadialGradient(d.x, d.y, 1, d.x, d.y, d.r)
        g.addColorStop(0, '#a7f3d0')
        g.addColorStop(1, '#059669')
        ctx.fillStyle = bursting ? g : grad
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Central body pulse (held surface tension)
      if (!bursting) {
        const pulse = 44 + Math.sin(t * 1.6) * 5
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(cx, cy, pulse, 0, Math.PI * 2)
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(rafRef.current)
  }, []) // deliberately empty — loop reads live values from refs

  return (
    <>
      {/* Gooey SVG filter — rendered once, zero layout cost */}
      <svg width="0" height="0" aria-hidden className="absolute">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>
      <canvas
        ref={canvasRef}
        style={{ filter: 'url(#goo)' }}
        className="drop-shadow-[0_0_60px_rgba(16,185,129,0.35)]"
      />
    </>
  )
}

// ─── Ripple ring config ───────────────────────────────────────────────────────

const IDLE_RING = {
  animate: { scale: [0.6, 3.4] as number[], opacity: [0.6, 0] as number[] },
  transition: { duration: 3.2, repeat: Infinity, ease: 'easeOut' as const },
}

const BURST_RING = {
  animate: { scale: 12, opacity: 0, borderWidth: 0 },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as number[] },
}

// ─── IntroSplash ─────────────────────────────────────────────────────────────

function IntroSplash() {
  const [phase, setPhase] = useState<Phase>(getInitialPhase)
  const splashSize = useSplashSize()

  useEffect(() => {
    if (phase !== 'loading') return
    const id = setTimeout(() => setPhase('exploding'), LOADING_DURATION_MS)
    return () => clearTimeout(id)
  }, [phase])

  useEffect(() => {
    if (phase !== 'exploding') return
    const id = setTimeout(() => {
      setPhase('done')
      try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* ignore */ }
    }, EXPLODING_DURATION_MS)
    return () => clearTimeout(id)
  }, [phase])

  const isExploding = phase === 'exploding'
  const ringConfig = isExploding ? BURST_RING : IDLE_RING

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-neutral-950"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Concentric ripple rings */}
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="absolute h-40 w-40 rounded-full border border-emerald-400/25"
              animate={ringConfig.animate}
              transition={
                isExploding
                  ? ringConfig.transition
                  : { ...IDLE_RING.transition, delay: i * 0.8 }
              }
            />
          ))}

          {/* Radial sheen */}
          <div
            aria-hidden
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-3xl"
          />

          <div className="relative flex flex-col items-center gap-8">
            <motion.div
              animate={isExploding ? { scale: 1.15, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeIn' }}
            >
              <LiquidCore burst={isExploding} size={splashSize} />
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <motion.span
                className="text-lg font-semibold tracking-[0.35em] text-emerald-50"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: isExploding ? 0 : 1, y: isExploding ? -6 : 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                HYPERLIQUID
              </motion.span>

              {/* Liquid fill progress bar */}
              <div className="relative h-[3px] w-40 overflow-hidden rounded-full bg-emerald-400/10">
                <motion.span
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-200"
                  animate={{
                    width: isExploding ? '100%' : ['0%', '100%'],
                    opacity: isExploding ? 0 : 1,
                  }}
                  transition={{ duration: 3.2, ease: 'easeInOut' }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default IntroSplash