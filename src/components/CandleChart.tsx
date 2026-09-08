import { motion } from 'framer-motion'

interface Candle {
  base: number
  variance: number
  up: boolean
  delay: number
  duration: number
}

const candles: Candle[] = Array.from({ length: 32 }, (_, i) => ({
  base: 0.28 + Math.sin(i * 0.7) * 0.14 + (i / 32) * 0.32,
  variance: 0.1 + ((i * 37) % 10) / 50,
  up: (i * 13) % 5 !== 0,
  delay: (i % 7) * 0.4,
  duration: 8 + (i % 5) * 1.2,
}))

interface FloatLabel {
  left: number
  top: number
  value: string
  up: boolean
  delay: number
  duration: number
}

const floatLabels: FloatLabel[] = [
  { left: 8, top: 22, value: '+2.4%', up: true, delay: 0, duration: 7 },
  { left: 26, top: 55, value: '-1.1%', up: false, delay: 2, duration: 7.6 },
  { left: 45, top: 15, value: '+0.8%', up: true, delay: 4, duration: 6.4 },
  { left: 63, top: 40, value: '+3.2%', up: true, delay: 1.2, duration: 7.2 },
  { left: 80, top: 20, value: '-0.6%', up: false, delay: 5, duration: 6.8 },
  { left: 92, top: 58, value: '+1.5%', up: true, delay: 3, duration: 7.4 },
]

function CandleChart() {
  return (
    <div
      className="relative mx-auto h-64 w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/60 p-6"
      style={{ perspective: 900 }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/60 to-transparent" />

      {floatLabels.map((l, i) => (
        <motion.span
          key={i}
          className={`pointer-events-none absolute z-10 rounded-full px-2 py-0.5 text-xs font-semibold backdrop-blur-sm ${
            l.up
              ? 'bg-emerald-400/15 text-emerald-300'
              : 'bg-red-400/15 text-red-300'
          }`}
          style={{ left: `${l.left}%`, top: `${l.top}%` }}
          animate={{
            y: l.up ? [10, -18, -18, -34] : [-10, 18, 18, 34],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: l.duration,
            repeat: Infinity,
            delay: l.delay,
            ease: 'easeInOut',
            times: [0, 0.25, 0.75, 1],
          }}
        >
          {l.up ? '▲' : '▼'} {l.value}
        </motion.span>
      ))}

      <div
        className="flex h-full items-end gap-1.5"
        style={{ transform: 'rotateX(10deg)', transformStyle: 'preserve-3d' }}
      >
        {candles.map((c, i) => (
          <motion.div
            key={i}
            className={`flex-1 rounded-sm ${
              c.up
                ? 'bg-emerald-400/70 shadow-[0_0_12px_rgba(52,211,153,0.5)]'
                : 'bg-red-400/60 shadow-[0_0_12px_rgba(248,113,113,0.4)]'
            }`}
            animate={{
              height: [
                `${c.base * 100}%`,
                `${(c.base + c.variance) * 100}%`,
                `${Math.max(c.base - c.variance * 0.6, 0.05) * 100}%`,
                `${c.base * 100}%`,
              ],
            }}
            transition={{
              duration: c.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: c.delay,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default CandleChart
