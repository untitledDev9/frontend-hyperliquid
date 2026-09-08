import { useEffect, useRef } from 'react'

interface LogoMarkProps {
  size?: number
}

/**
 * Liquid animated logo mark with an OBVIOUS wave distortion cycle.
 * An SVG turbulence + displacement filter warps the surface like
 * water sloshing, ramping the distortion up and back down on a loop
 * so the "wave" is clearly visible. Metaball droplets keep it alive.
 * Self-contained: no external CSS or keyframes.
 */
function LogoMark({ size = 28 }: LogoMarkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dispRef = useRef<SVGFEDisplacementMapElement>(null)
  const turbRef = useRef<SVGFETurbulenceElement>(null)
  const rafRef = useRef<number>(0)
  const idRef = useRef(`liquid-${Math.random().toString(36).slice(2, 9)}`)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.scale(dpr, dpr)

    const cx = size / 2
    const cy = size / 2
    const base = size * 0.34

    const drops = Array.from({ length: 4 }, (_, i) => ({
      angle: (i / 4) * Math.PI * 2,
      dist: size * (0.1 + (i % 2) * 0.05),
      r: base * (0.62 - (i % 2) * 0.12),
      speed: 0.5 + (i % 3) * 0.25,
      wobble: (i / 4) * Math.PI * 2,
    }))

    const paint = (t: number) => {
      ctx.clearRect(0, 0, size, size)

      const grad = ctx.createLinearGradient(0, 0, size, size)
      grad.addColorStop(0, '#6ee7b7')
      grad.addColorStop(0.55, '#34d399')
      grad.addColorStop(1, '#059669')
      ctx.fillStyle = grad

      const pulse = base + Math.sin(t * 1.4) * (size * 0.03)
      ctx.beginPath()
      ctx.arc(cx, cy, pulse, 0, Math.PI * 2)
      ctx.fill()

      drops.forEach((d) => {
        const a = d.angle + Math.sin(t * d.speed + d.wobble) * 0.8
        const dist =
          d.dist + Math.sin(t * (d.speed + 0.4) + d.wobble) * (size * 0.06)
        const x = cx + Math.cos(a) * dist
        const y = cy + Math.sin(a) * dist
        ctx.beginPath()
        ctx.arc(x, y, d.r, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    if (reduce) {
      paint(0)
      return
    }

    let t = 0
    const draw = () => {
      t += 0.016
      paint(t)

      // Wave distortion: ramp scale 0 -> big -> 0 on a loop.
      // 0.5 - 0.5*cos gives a smooth in-and-out swell (starts/ends calm).
      const cycle = (1 - Math.cos(t * 2.2)) / 2 // 0..1
      const scale = cycle * (size * 0.9) // peak distortion scales with logo
      if (dispRef.current) {
        dispRef.current.setAttribute('scale', scale.toFixed(2))
      }
      // Drift turbulence frequency so the wave never repeats identically.
      if (turbRef.current) {
        turbRef.current.setAttribute(
          'baseFrequency',
          `${(0.012 + cycle * 0.02).toFixed(4)} ${(0.02 + cycle * 0.03).toFixed(4)}`,
        )
      }

      rafRef.current = requestAnimationFrame(draw)
    }
    draw()

    return () => cancelAnimationFrame(rafRef.current)
  }, [size])

  return (
    <span
      className="relative inline-block shrink-0 overflow-hidden rounded-full bg-neutral-900"
      style={{ width: size, height: size }}
    >
      <svg width="0" height="0" className="absolute">
        <defs>
          <filter id={idRef.current}>
            {/* animated wave source */}
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.012 0.02"
              numOctaves={2}
              result="noise"
            />
            {/* warps the logo by the noise — scale is animated in JS */}
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
              result="warped"
            />
            {/* goo merge so droplets read as one liquid body */}
            <feGaussianBlur in="warped" stdDeviation={size * 0.06} result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
            />
          </filter>
        </defs>
      </svg>

      <canvas
        ref={canvasRef}
        style={{ width: size, height: size, filter: `url(#${idRef.current})` }}
      />

      <span
        className="pointer-events-none absolute rounded-full bg-white/60 blur-[1px]"
        style={{
          width: size * 0.22,
          height: size * 0.22,
          top: size * 0.16,
          left: size * 0.2,
        }}
      />
    </span>
  )
}

export default LogoMark