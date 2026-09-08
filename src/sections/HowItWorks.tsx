import { motion } from 'framer-motion'

const steps = [
  {
    step: '01',
    title: 'Pick your wallet',
    desc: 'Search or browse 30+ wallets, including MetaMask, Trust Wallet, Coinbase Wallet, and Rainbow.',
  },
  {
    step: '02',
    title: 'Connect instantly',
    desc: 'Select a wallet or scan a WalletConnect QR code to link it in seconds.',
  },
  {
    step: '03',
    title: 'Switch networks anytime',
    desc: 'Move between Ethereum, Arbitrum, Polygon, and more without reconnecting your wallet.',
  },
]

function HowItWorks() {
  return (
    <section className="border-t border-white/10 bg-white/[0.02] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold text-white sm:text-4xl"
        >
          How it works
        </motion.h2>

        <div
          className="mt-14 grid gap-10 md:grid-cols-3"
          style={{ perspective: 1000 }}
        >
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 40, rotateX: -20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <span className="text-5xl font-bold text-emerald-400/20">
                {s.step}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-neutral-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
