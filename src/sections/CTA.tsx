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
        <button
          type="button"
          onClick={open}
          className="mt-8 rounded-lg bg-emerald-400 px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-emerald-300"
        >
          Connect Wallet
        </button>
      </motion.div>
    </section>
  )
}

export default CTA
