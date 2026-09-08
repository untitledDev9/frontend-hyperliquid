import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const SESSION_KEY = 'hyperliquid-intro-seen'

type Phase = 'loading' | 'exploding' | 'done'

function getInitialPhase(): Phase {
  try {
    if (sessionStorage.getItem(SESSION_KEY)) return 'done'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sessionStorage.setItem(SESSION_KEY, '1')
      return 'done'
    }
    return 'loading'
  } catch {
    return 'loading'
  }
}

function useSplashSize() {
  const [size, setSize] = useState(() =>
    typeof window === 'undefined'
      ? 320
      : Math.min(320, Math.max(200, window.innerWidth * 0.6)),
  )

  useEffect(() => {
    function handleResize() {
      setSize(Math.min(320, Math.max(200, window.innerWidth * 0.6)))
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return size
}

/**
 * Fluid metaball canvas.
 * Renders 5 organic blobs that drift like liquid, joined by a
 * gooey SVG filter so they merge and separate like mercury/water.
 * On "burst" the blobs shoot outward and the surface tension breaks.
 */
function LiquidCore({ burst, size }: { burst: boolean; size: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const burstRef = useRef(false)
  burstRef.current = burst
  const scale = size / 320

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.scale(dpr, dpr)
    const cx = size / 2
    const cy = size / 2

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
    }

    const drops: Drop[] = Array.from({ length: 6 }, (_, i) => ({
      angle: (i / 6) * Math.PI * 2,
      dist: (18 + (i % 3) * 10) * scale,
      r: (30 - (i % 3) * 6) * scale,
      speed: 0.4 + (i % 4) * 0.18,
      wobble: Math.random() * Math.PI * 2,
      vx: 0,
      vy: 0,
      x: cx,
      y: cy,
    }))

    let t = 0
    let burstT = 0

    const draw = () => {
      t += 0.016
      ctx.clearRect(0, 0, size, size)

      const bursting = burstRef.current
      if (bursting) burstT += 0.016

      const grad = ctx.createLinearGradient(cx - 60, cy - 60, cx + 60, cy + 60)
      grad.addColorStop(0, '#6ee7b7')
      grad.addColorStop(0.55, '#34d399')
      grad.addColorStop(1, '#059669')

      drops.forEach((d) => {
        if (bursting) {
          if (d.vx === 0 && d.vy === 0) {
            const a = d.angle + d.wobble
            d.vx = Math.cos(a) * (5 + Math.random() * 4)
            d.vy = Math.sin(a) * (5 + Math.random() * 4)
          }
          d.x += d.vx
          d.y += d.vy
          d.vy += 0.35 // gravity — droplets fall
          d.vx *= 0.99
          d.r *= 0.985
        } else {
          const a = d.angle + Math.sin(t * d.speed + d.wobble) * 0.9
          const dist =
            d.dist + Math.sin(t * (d.speed + 0.3) + d.wobble) * 14
          d.x = cx + Math.cos(a) * dist
          d.y = cy + Math.sin(a) * dist
        }

        const rr = Math.max(d.r, 0)
        const g = ctx.createRadialGradient(d.x, d.y, 1, d.x, d.y, rr)
        g.addColorStop(0, '#a7f3d0')
        g.addColorStop(1, '#059669')
        ctx.fillStyle = bursting ? g : grad
        ctx.beginPath()
        ctx.arc(d.x, d.y, rr, 0, Math.PI * 2)
        ctx.fill()
      })

      // central body pulse (the "held" surface tension)
      if (!bursting) {
        const pulse = 44 + Math.sin(t * 1.6) * 5
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(cx, cy, pulse, 0, Math.PI * 2)
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(draw)
    }
    draw()

    return () => cancelAnimationFrame(rafRef.current)
  }, [size, scale])

  return (
    <>
      <svg width="0" height="0" className="absolute">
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
        style={{ width: size, height: size, filter: 'url(#goo)' }}
        className="drop-shadow-[0_0_60px_rgba(16,185,129,0.35)]"
      />
    </>
  )
}

function IntroSplash() {
  const [phase, setPhase] = useState<Phase>(getInitialPhase)
  const splashSize = useSplashSize()

  useEffect(() => {
    if (phase !== 'loading') return
    const timer = setTimeout(() => setPhase('exploding'), 3400)
    return () => clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase !== 'exploding') return
    const timer = setTimeout(() => {
      setPhase('done')
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        /* ignore */
      }
    }, 1000)
    return () => clearTimeout(timer)
  }, [phase])

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-neutral-950"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* concentric ripple rings — like a drop hitting still water */}
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="absolute h-40 w-40 rounded-full border border-emerald-400/25"
              animate={
                phase === 'exploding'
                  ? { scale: 12, opacity: 0, borderWidth: 0 }
                  : { scale: [0.6, 3.4], opacity: [0.6, 0] }
              }
              transition={
                phase === 'exploding'
                  ? { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
                  : {
                      duration: 3.2,
                      repeat: Infinity,
                      delay: i * 0.8,
                      ease: 'easeOut',
                    }
              }
            />
          ))}

          {/* faint radial sheen behind the liquid */}
          <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="relative flex flex-col items-center gap-8">
            <motion.div
              animate={
                phase === 'exploding'
                  ? { scale: 1.15, opacity: 0 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.6, ease: 'easeIn' }}
            >
              <LiquidCore burst={phase === 'exploding'} size={splashSize} />
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <motion.span
                className="text-lg font-semibold tracking-[0.35em] text-emerald-50"
                initial={{ opacity: 0, y: 8 }}
                animate={{
                  opacity: phase === 'exploding' ? 0 : 1,
                  y: phase === 'exploding' ? -6 : 0,
                }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                HYPERLIQUID
              </motion.span>

              {/* liquid fill progress line */}
              <div className="relative h-[3px] w-40 overflow-hidden rounded-full bg-emerald-400/10">
                <motion.span
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-200"
                  animate={{
                    width: phase === 'exploding' ? '100%' : ['0%', '100%'],
                    opacity: phase === 'exploding' ? 0 : 1,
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