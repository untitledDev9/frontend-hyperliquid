import { lazy, Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  type Variants,
} from 'framer-motion'
import LiquidBlob from './LiquidBlob'
import { useWalletModal } from '../context/WalletModalContext'
import { useMouseParallax } from '../hooks/useMouseParallax'

const Scene3D = lazy(() => import('./Scene3D'))

const CHAINS = ['Ethereum', 'Arbitrum', 'Polygon', 'Base', 'Optimism'] as const

const STATS = [
  { value: '40+', label: 'Chains' },
  { value: '350+', label: 'Wallets' },
  { value: '<1s', label: 'Sync' },
] as const

const headline = ['Connect', 'your', 'wallet.']

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
}

const word: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const fade: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function ScenePlaceholder() {
  return (
    <div className="flex h-[420px] w-full items-center justify-center sm:h-[520px]">
      <div className="liquid-blob h-40 w-40 animate-pulse bg-gradient-to-br from-emerald-400/40 to-cyan-500/40 blur-md" />
    </div>
  )
}

function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { open } = useWalletModal()
  const reduce = useReducedMotion()
  const parallax = useMouseParallax(reduce ? 0 : 28)

  // Smooth the raw parallax so it drifts instead of snapping.
  const px = useSpring(parallax.x, { stiffness: 60, damping: 18, mass: 0.6 })
  const py = useSpring(parallax.y, { stiffness: 60, damping: 18, mass: 0.6 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.15])
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.8])
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -48])
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 140])

  return (
    <section
      ref={sectionRef}
      className="relative isolate mx-auto grid min-h-[88vh] max-w-7xl items-center gap-10 overflow-hidden px-6 py-20 md:grid-cols-2 md:py-28"
    >
      {/* ---- Background system ---- */}
      {/* Radial spotlight */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(16,185,129,0.15),transparent_70%)]" />

      {/* Parallax perspective grid */}
      <motion.div
        style={{ y: gridY }}
        className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-[120%] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px]" />
      </motion.div>

      {/* Grain */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]" />

      {/* Drifting blobs */}
      <motion.div
        style={{ x: px, y: py }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <LiquidBlob className="left-[-10%] top-[8%] h-72 w-72" color="bg-emerald-400/10" />
        <LiquidBlob
          className="bottom-[-12%] right-[4%] h-96 w-96"
          color="bg-cyan-400/10"
          delay="-4s"
        />
      </motion.div>

      {/* ---- Text column ---- */}
      <motion.div style={{ y: textY, opacity: textOpacity }}>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center md:text-left"
        >
          <motion.span
            variants={fade}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Multi-chain wallet connector
          </motion.span>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="flex flex-wrap justify-center gap-x-3 md:justify-start">
              {headline.map((w) => (
                <motion.span key={w} variants={word} className="inline-block">
                  {w}
                </motion.span>
              ))}
            </span>
            <motion.span
              variants={word}
              className="mt-1 block bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent"
            >
              Track markets everywhere.
            </motion.span>
          </h1>

          <motion.p
            variants={fade}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-400 md:mx-0"
          >
            Link MetaMask, Trust Wallet, Coinbase Wallet, or any
            WalletConnect-compatible wallet — then follow live prices across
            every major chain in real time.
          </motion.p>

          {/* Chain ticker */}
          <motion.div
            variants={fade}
            className="mt-6 flex flex-wrap items-center justify-center gap-2 md:justify-start"
          >
            {CHAINS.map((c) => (
              <span
                key={c}
                className="rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-1 text-xs text-neutral-400"
              >
                {c}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={fade}
            className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:justify-start"
          >
            <button
              type="button"
              onClick={open}
              className="group relative overflow-hidden rounded-xl bg-emerald-400 px-6 py-3 text-sm font-semibold text-neutral-950 shadow-[0_0_0_0_rgba(16,185,129,0.5)] transition-all hover:shadow-[0_0_32px_-4px_rgba(16,185,129,0.6)]"
            >
              <span className="relative z-10">Connect Wallet</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>
            <button
              type="button"
              onClick={open}
              className="rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white/25 hover:bg-white/10"
            >
              Fix Issue
            </button>
            <Link
              to="/markets"
              className="rounded-xl border border-white/10 bg-white/[0.02] px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white/20 hover:bg-white/5"
            >
              View markets
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.dl
            variants={fade}
            className="mt-12 flex items-center justify-center gap-8 md:justify-start"
          >
            {STATS.map((s) => (
              <div key={s.label} className="text-center md:text-left">
                <dt className="text-2xl font-semibold text-white">{s.value}</dt>
                <dd className="text-xs uppercase tracking-wider text-neutral-500">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </motion.div>

      {/* ---- Scene column ---- */}
      <motion.div
        style={{ scale: sceneScale, y: sceneY, x: reduce ? 0 : px }}
        className="relative"
      >
        {/* Orbit rings behind canvas */}
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="h-[420px] w-[420px] rounded-full border border-white/[0.04]" />
          <div className="absolute h-[300px] w-[300px] rounded-full border border-emerald-400/[0.06]" />
          <div className="absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12),transparent_60%)] blur-2xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<ScenePlaceholder />}>
            <Scene3D />
          </Suspense>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero