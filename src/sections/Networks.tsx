import { motion } from 'framer-motion'
import { networks } from '../data/networks'

function Networks() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="text-center text-3xl font-semibold text-white sm:text-4xl"
      >
        Supported networks
      </motion.h2>
      <p className="mx-auto mt-3 max-w-md text-center text-neutral-400">
        Switch chains from the network selector without reconnecting your
        wallet.
      </p>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {networks.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            whileHover={{ y: -6, scale: 1.05 }}
            className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-6 text-sm font-medium text-neutral-300"
          >
            <n.Icon variant="branded" size={28} />
            {n.name}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Networks
