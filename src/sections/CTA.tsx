import { motion } from 'framer-motion'
import { useWalletModal } from '../context/WalletModalContext'
import LiquidBlob from '../components/LiquidBlob'

function CTA() {
  const { open } = useWalletModal()

  return (
    <section className="relative mx-auto mb-24 max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-400/10 to-transparent px-6 py-20 text-center">
      <LiquidBlob
        className="left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2"
        color="bg-emerald-400/10"
      />
      <motion.div className="relative"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Ready to connect?
        </h2>
        <p className="mt-4 text-neutral-400">
          Track live prices across every chain the moment you connect.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={open}
            className="w-full rounded-lg bg-emerald-400 px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-emerald-300 sm:w-auto"
          >
            Connect Wallet
          </button>
          <button
            type="button"
            onClick={open}
            className="w-full rounded-lg border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/10 sm:w-auto"
          >
            Fix Issue
          </button>
        </div>
      </motion.div>
    </section>
  )
}

export default CTA
