import { motion } from 'framer-motion'
import CandleChart from '../components/CandleChart'

function MarketPulse() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Markets never sleep
        </span>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
          Live data, always moving
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-12"
      >
        <CandleChart />
      </motion.div>
    </section>
  )
}

export default MarketPulse
