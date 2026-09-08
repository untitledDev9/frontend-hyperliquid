import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'

const page = findDocPage('faq')

const faqs = [
  {
    q: 'Which wallets can I connect?',
    a: 'The connect flow covers 30+ wallets, including MetaMask, Trust Wallet, Coinbase Wallet, Rainbow, Ledger, and Phantom.',
  },
  {
    q: 'Which networks are supported?',
    a: 'Ethereum, Arbitrum, Polygon, Optimism, Base, and BNB Chain today, with more planned.',
  },
  {
    q: 'Where do the market prices come from?',
    a: 'Live prices update automatically every 30 seconds, sourced from third-party market data providers.',
  },
  {
    q: 'Is Hyperliquid affiliated with any wallet or exchange?',
    a: 'No. This is an independent project and is not affiliated with, endorsed by, or operated by any wallet provider or exchange named on this site.',
  },
]

function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <DocsShell activeId="faq">
      <DocPageHeader page={page} />

      <div className="mt-10 space-y-3">
        {faqs.map((f, i) => (
          <div
            key={f.q}
            className="rounded-xl border border-white/10 bg-white/[0.03]"
          >
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white"
            >
              {f.q}
              <motion.span
                animate={{ rotate: open === i ? 45 : 0 }}
                className="text-emerald-400"
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden px-5 text-sm text-neutral-400"
                >
                  <p className="pb-4">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </DocsShell>
  )
}

export default FAQ
