import { motion } from 'framer-motion'
import { Layers, Wallet, Activity, ShieldCheck } from 'lucide-react'
import TiltCard from '../components/TiltCard'

const features = [
  {
    title: 'Multi-chain',
    desc: 'Switch between Ethereum, Arbitrum, Polygon, and more from one interface.',
    Icon: Layers,
  },
  {
    title: 'Wallet agnostic',
    desc: 'MetaMask, Trust Wallet, Coinbase Wallet, or anything WalletConnect supports.',
    Icon: Wallet,
  },
  {
    title: 'Live market data',
    desc: 'Real-time prices across every supported network, refreshed automatically.',
    Icon: Activity,
  },
  {
    title: 'Built to last',
    desc: 'A stable, well-documented interface designed to keep working the way you expect.',
    Icon: ShieldCheck,
  },
]

function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Why Hyperliquid
        </span>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
          Built to stay on top of every chain
        </h2>
      </motion.div>

      <div
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        style={{ perspective: 1000 }}
      >
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <TiltCard className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10">
                <f.Icon className="h-5 w-5 text-emerald-400" strokeWidth={1.75} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-400">{f.desc}</p>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Features
