import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { wallets } from '../data/wallets'
import { useWalletModal } from '../context/WalletModalContext'

type ConnectStage = 'connecting' | 'redirecting' | 'manual'

const AUTO_CONNECT_TIMEOUT = 5000
const REDIRECT_DELAY = 1800

const manualTabs = [
  {
    id: 'extension',
    label: 'Extension',
    header: 'Browser extension',
    body: (name: string) =>
      `Open the ${name} extension in your browser toolbar and approve the connection request there.`,
  },
  {
    id: 'mobile',
    label: 'Mobile',
    header: 'Mobile app',
    body: (name: string) =>
      `Open ${name} on your phone and approve the connection request from the app.`,
  },
  {
    id: 'qr',
    label: 'QR code',
    header: 'Scan to connect',
    body: (name: string) =>
      `Scan this code with ${name} on your phone to connect.`,
  },
] as const

type ManualTabId = (typeof manualTabs)[number]['id']

function QRPlaceholder() {
  const cells = Array.from({ length: 49 }, (_, i) => (i * 37 + 13) % 5 < 2)
  return (
    <div className="grid w-fit grid-cols-7 gap-0.5 rounded-lg bg-white p-3">
      {cells.map((filled, i) => (
        <div
          key={i}
          className={`h-2.5 w-2.5 ${filled ? 'bg-neutral-950' : 'bg-white'}`}
        />
      ))}
    </div>
  )
}

function WalletModal() {
  const { isOpen, close } = useWalletModal()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [stage, setStage] = useState<ConnectStage>('connecting')
  const [attempt, setAttempt] = useState(0)
  const [manualTab, setManualTab] = useState<ManualTabId>('extension')

  const filtered = useMemo(
    () =>
      wallets.filter((w) => w.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  )

  const selectedWallet = wallets.find((w) => w.id === selected)

  // Placeholder timeout until real auto-connect detection is wired up —
  // simulates "tried to auto-connect, got no response" after a fixed delay.
  useEffect(() => {
    if (!selected) return
    setStage('connecting')
    setManualTab('extension')
    const timer = setTimeout(() => setStage('redirecting'), AUTO_CONNECT_TIMEOUT)
    return () => clearTimeout(timer)
  }, [selected, attempt])

  useEffect(() => {
    if (stage !== 'redirecting') return
    const timer = setTimeout(() => setStage('manual'), REDIRECT_DELAY)
    return () => clearTimeout(timer)
  }, [stage])

  function handleClose() {
    close()
    setTimeout(() => {
      setSelected(null)
      setQuery('')
    }, 200)
  }

  function handleRetry() {
    setAttempt((a) => a + 1)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 30, scale: 0.95, rotateX: -8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            style={{ transformPerspective: 1200 }}
            className="flex max-h-[80vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
              <h2 className="text-lg font-semibold text-white">
                Connect a wallet
              </h2>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close"
                className="rounded-md p-1 text-neutral-500 transition-colors hover:bg-white/5 hover:text-white"
              >
                ✕
              </button>
            </div>

            {!selectedWallet ? (
              <>
                <div className="shrink-0 px-5 pt-4">
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search 30+ wallets..."
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:ring-1 focus:ring-emerald-400"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3 overflow-y-auto p-5 sm:grid-cols-4">
                  {filtered.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setSelected(w.id)}
                      className="flex flex-col items-center gap-2 rounded-xl border border-white/5 p-3 text-center transition-colors hover:border-white/20 hover:bg-white/5"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5">
                        <w.Icon variant="branded" size={24} />
                      </span>
                      <span className="text-xs text-neutral-300">{w.name}</span>
                    </button>
                  ))}
                  {filtered.length === 0 && (
                    <p className="col-span-full py-8 text-center text-sm text-neutral-500">
                      No wallets match "{query}"
                    </p>
                  )}
                </div>
              </>
            ) : stage === 'manual' ? (
              <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
                <div className="flex shrink-0 items-center gap-3 px-5 pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5">
                    <selectedWallet.Icon variant="branded" size={22} />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">
                      Connect manually
                    </p>
                    <p className="text-xs text-neutral-500">
                      Automatic detection didn't work for {selectedWallet.name}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex shrink-0 gap-6 border-b border-white/10 px-5">
                  {manualTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setManualTab(tab.id)}
                      className={`border-b-2 pb-3 text-sm font-medium transition-colors ${
                        manualTab === tab.id
                          ? 'border-emerald-400 text-emerald-400'
                          : 'border-transparent text-neutral-500 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {manualTabs
                    .filter((tab) => tab.id === manualTab)
                    .map((tab) => (
                      <motion.div
                        key={tab.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col items-center gap-4 px-5 py-6 text-center"
                      >
                        <h3 className="text-base font-semibold text-white">
                          {tab.header}
                        </h3>
                        <p className="max-w-xs text-sm text-neutral-400">
                          {tab.body(selectedWallet.name)}
                        </p>
                        {tab.id === 'qr' && <QRPlaceholder />}
                      </motion.div>
                    ))}
                </AnimatePresence>

                <div className="flex shrink-0 flex-col items-center gap-3 border-t border-white/10 px-5 py-4">
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="w-full rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-emerald-300"
                  >
                    Try again
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="text-sm font-medium text-emerald-400 hover:text-emerald-300"
                  >
                    ← Choose a different wallet
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 px-5 py-14 text-center">
                <motion.span
                  animate={stage === 'connecting' ? { rotate: 360 } : { rotate: 0 }}
                  transition={
                    stage === 'connecting'
                      ? { duration: 1.2, repeat: Infinity, ease: 'linear' }
                      : { duration: 0.3 }
                  }
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5"
                >
                  <selectedWallet.Icon variant="branded" size={36} />
                </motion.span>

                <AnimatePresence mode="wait">
                  {stage === 'connecting' && (
                    <motion.div
                      key="connecting"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <p className="font-medium text-white">
                        Connecting to {selectedWallet.name}…
                      </p>
                      <p className="mt-1 text-sm text-neutral-500">
                        Preview only — no wallet session is created.
                      </p>
                    </motion.div>
                  )}

                  {stage === 'redirecting' && (
                    <motion.div
                      key="redirecting"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <p className="font-medium text-white">
                        Couldn't connect automatically
                      </p>
                      <p className="mt-1 text-sm text-neutral-500">
                        Redirecting to manual connection…
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="mt-1 text-sm font-medium text-emerald-400 hover:text-emerald-300"
                >
                  ← Choose a different wallet
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default WalletModal
