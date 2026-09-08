import { motion } from 'framer-motion'
import WalletOrbit from '../components/WalletOrbit'

function ConnectShowcase() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          One click, every wallet
        </span>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
          A connector built around your wallet
        </h2>
      </motion.div>

      <WalletOrbit />
    </section>
  )
}

export default ConnectShowcase
