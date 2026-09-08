import { motion } from 'framer-motion'
import { wallets } from '../data/wallets'

const orbitIds = [
  'metamask',
  'trust',
  'coinbase',
  'wallet-connect',
  'rainbow',
  'phantom',
  'rabby',
  'ledger',
]
const orbitWallets = orbitIds.map(
  (id) => wallets.find((w) => w.id === id)!,
)

function WalletOrbit() {
  const radius = 150
  const count = orbitWallets.length
  const duration = 26

  return (
    <div
      className="relative mx-auto flex h-[420px] w-full max-w-lg items-center justify-center"
      style={{ perspective: 900 }}
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute h-24 w-24 rounded-full border border-emerald-400/40"
          animate={{ scale: [1, 2.6], opacity: [0.5, 0] }}
          transition={{
            duration: 3.6,
            repeat: Infinity,
            delay: i * 1.2,
            ease: 'easeOut',
          }}
        />
      ))}

      <div className="liquid-blob absolute h-16 w-16 bg-gradient-to-br from-emerald-300 to-emerald-500 shadow-[0_0_50px_12px_rgba(52,211,153,0.35)]" />

      <div
        className="absolute inset-0"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(58deg)' }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{ rotateZ: 360 }}
          transition={{ duration, repeat: Infinity, ease: 'linear' }}
        >
          {orbitWallets.map((w, i) => {
            const angle = (i / count) * 360
            return (
              <div
                key={w.id}
                className="absolute left-1/2 top-1/2 h-0 w-0"
                style={{ transform: `rotate(${angle}deg) translateX(${radius}px)` }}
              >
                <motion.div
                  animate={{ rotateZ: -360 }}
                  transition={{ duration, repeat: Infinity, ease: 'linear' }}
                  className="flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-neutral-950 shadow-lg"
                >
                  <w.Icon variant="branded" size={22} />
                </motion.div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}

export default WalletOrbit
