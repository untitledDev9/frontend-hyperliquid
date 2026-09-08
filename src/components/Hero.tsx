import { lazy, Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import LiquidBlob from './LiquidBlob'
import { useWalletModal } from '../context/WalletModalContext'
import { useMouseParallax } from '../hooks/useMouseParallax'

const Scene3D = lazy(() => import('./Scene3D'))

function ScenePlaceholder() {
  return (
    <div className="flex h-[420px] w-full items-center justify-center sm:h-[520px]">
      <div className="liquid-blob h-40 w-40 bg-gradient-to-br from-emerald-400/40 to-emerald-600/40 blur-md" />
    </div>
  )
}

function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { open } = useWalletModal()
  const parallax = useMouseParallax(24)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2])
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.82])
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -40])

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto grid max-w-7xl items-center gap-8 overflow-hidden px-6 py-16 md:grid-cols-2 md:py-24"
    >
      <motion.div
        style={{ x: parallax.x, y: parallax.y }}
        className="pointer-events-none absolute inset-0"
      >
        <LiquidBlob
          className="left-[-10%] top-[10%] h-72 w-72"
          color="bg-emerald-400/10"
        />
        <LiquidBlob
          className="bottom-[-10%] right-[5%] h-96 w-96"
          color="bg-cyan-400/10"
          delay="-4s"
        />
      </motion.div>

      <motion.div style={{ y: textY, opacity: textOpacity }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center md:text-left"
        >
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium text-emerald-400">
            Multi-chain wallet connector
          </span>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            Connect your wallet.
            <br />
            Track markets everywhere.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-neutral-400 md:mx-0">
            Link MetaMask, Trust Wallet, Coinbase Wallet, or any
            WalletConnect-compatible wallet — then follow live prices across
            Ethereum, Arbitrum, Polygon, and more.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4 md:justify-start">
            <button
              type="button"
              onClick={open}
              className="rounded-lg bg-emerald-400 px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-emerald-300"
            >
              Connect Wallet
            </button>
            <Link
              to="/markets"
              className="rounded-lg border border-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
            >
              View markets
            </Link>
          </div>
        </motion.div>
      </motion.div>

      <motion.div style={{ scale: sceneScale, y: sceneY }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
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
