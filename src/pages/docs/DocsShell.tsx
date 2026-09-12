import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Footer from '../../components/Footer'
import LiquidBlob from '../../components/LiquidBlob'
import LogoMark from '../../components/LogoMark'
import { docCategories, allDocPages } from '../../data/docsContent'
import { useWalletModal } from '../../context/WalletModalContext'

const tabs = [
  { id: 'docs', label: 'Documentation', categoryIds: ['getting-started', 'wallets'] },
  { id: 'support', label: 'Support', categoryIds: ['resources'] },
]

interface DocsShellProps {
  activeId: string
  children: ReactNode
}

function DocsShell({ activeId, children }: DocsShellProps) {
  const { open } = useWalletModal()
  const defaultTab =
    tabs.find((t) =>
      t.categoryIds.some((cid) =>
        docCategories
          .find((c) => c.id === cid)
          ?.pages.some((p) => p.id === activeId),
      ),
    )?.id ?? 'docs'
  const [activeTab, setActiveTab] = useState(defaultTab)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const visibleCategories = docCategories.filter((c) =>
    tabs.find((t) => t.id === activeTab)?.categoryIds.includes(c.id),
  )

  const index = allDocPages.findIndex((p) => p.id === activeId)
  const prev = allDocPages[index - 1]
  const next = allDocPages[index + 1]
  const currentPage = allDocPages[index]

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="sticky top-0 z-50 overflow-hidden border-b border-white/10 bg-neutral-950/80 backdrop-blur">
        <LiquidBlob
          className="right-[10%] top-[-40%] h-64 w-64"
          color="bg-emerald-400/10"
        />
        <div className="relative mx-auto max-w-7xl px-4 pt-6 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="flex min-w-0 items-center gap-2">
              <LogoMark size={24} />
              <span className="truncate text-lg font-semibold tracking-tight text-white">
                Hyperliquid Docs
              </span>
            </Link>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={open}
                className="hidden shrink-0 rounded-lg border border-white/15 bg-white/[0.03] px-3 py-2 text-sm font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/10 sm:inline-flex sm:px-4"
              >
                Fix Issue
              </button>
              <button
                type="button"
                onClick={open}
                className="shrink-0 rounded-lg bg-emerald-400 px-3 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-emerald-300 sm:px-4"
              >
                Connect Wallet
              </button>
            </div>
          </div>

          <div className="mt-6 flex gap-6 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 border-b-2 pb-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-emerald-400 text-emerald-400'
                    : 'border-transparent text-neutral-500 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:hidden">
        <button
          type="button"
          onClick={() => setMobileNavOpen((v) => !v)}
          className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white"
        >
          <span>
            On this page:{' '}
            <span className="font-medium text-emerald-400">
              {currentPage?.title}
            </span>
          </span>
          <motion.span animate={{ rotate: mobileNavOpen ? 180 : 0 }}>
            ▾
          </motion.span>
        </button>

        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <nav className="mt-3 space-y-6 rounded-lg border border-white/10 bg-white/[0.02] p-4">
                {visibleCategories.map((category) => (
                  <div key={category.id}>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      {category.label}
                    </p>
                    <div className="space-y-0.5">
                      {category.pages.map((page) => (
                        <Link
                          key={page.id}
                          to={page.path}
                          onClick={() => setMobileNavOpen(false)}
                          className={`block rounded-md px-3 py-1.5 text-sm transition-colors ${
                            page.id === activeId
                              ? 'bg-emerald-400/10 text-emerald-400'
                              : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          {page.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mx-auto flex max-w-7xl gap-12 px-4 pb-10 sm:px-6 md:py-10">
        <aside className="hidden w-56 shrink-0 md:block">
          <nav className="sticky top-24 space-y-6">
            {visibleCategories.map((category) => (
              <div key={category.id}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  {category.label}
                </p>
                <div className="space-y-0.5">
                  {category.pages.map((page) => (
                    <Link
                      key={page.id}
                      to={page.path}
                      className={`block rounded-md px-3 py-1.5 text-sm transition-colors ${
                        page.id === activeId
                          ? 'bg-emerald-400/10 text-emerald-400'
                          : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {page.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1" style={{ perspective: 1200 }}>
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>

          <div className="mt-16 flex items-center justify-between border-t border-white/10 pt-8 text-sm">
            {prev ? (
              <Link to={prev.path} className="text-neutral-400 hover:text-white">
                ← {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={next.path} className="text-neutral-400 hover:text-white">
                {next.title} →
              </Link>
            ) : (
              <span />
            )}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}

export default DocsShell
