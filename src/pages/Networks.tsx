import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import LiquidBlob from '../components/LiquidBlob'
import { networks } from '../data/networks'

function Networks() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <Navbar />

      <div className="relative overflow-hidden border-b border-white/10">
        <LiquidBlob
          className="right-[10%] top-[-40%] h-64 w-64"
          color="bg-emerald-400/10"
        />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            Networks
          </motion.h1>
          <p className="mt-4 max-w-xl text-neutral-400">
            Hyperliquid works across multiple EVM-compatible networks. Switch
            chains from the network selector without reconnecting your
            wallet.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {networks.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5">
                <n.Icon variant="branded" size={22} />
              </span>
              <div>
                <p className="text-sm font-medium text-white">{n.name}</p>
                <p className="text-xs text-neutral-500">
                  Chain ID {n.chainId}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Networks
