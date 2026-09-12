import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import LogoMark from './LogoMark'
import { useWalletModal } from '../context/WalletModalContext'

const navLinks = [
  { label: 'Markets', to: '/markets' },
  { label: 'Networks', to: '/networks' },
  { label: 'Docs', to: '/docs' },
]

function Navbar() {
  const { open } = useWalletModal()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-1.5 sm:gap-2"
          onClick={() => setMenuOpen(false)}
        >
          <LogoMark />
          <span className="min-w-0 truncate text-base font-semibold tracking-tight text-white sm:text-lg">
            Hyperliquid
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm text-neutral-400 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={open}
            className="hidden shrink-0 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.03] px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/10 sm:inline-flex sm:px-4 sm:text-sm"
          >
            Fix Issue
          </button>
          <button
            type="button"
            onClick={open}
            className="shrink-0 whitespace-nowrap rounded-lg bg-emerald-400 px-2.5 py-2 text-xs font-semibold text-neutral-950 transition-colors hover:bg-emerald-300 sm:px-4 sm:text-sm"
          >
            Connect Wallet
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-neutral-300 transition-colors hover:bg-white/5 md:hidden"
          >
            <span className="relative block h-3.5 w-4">
              <motion.span
                className="absolute left-0 top-0 h-[1.5px] w-4 bg-current"
                animate={
                  menuOpen ? { rotate: 45, top: '50%' } : { rotate: 0, top: 0 }
                }
              />
              <motion.span
                className="absolute left-0 top-1/2 h-[1.5px] w-4 bg-current"
                animate={{ opacity: menuOpen ? 0 : 1 }}
              />
              <motion.span
                className="absolute bottom-0 left-0 h-[1.5px] w-4 bg-current"
                animate={
                  menuOpen
                    ? { rotate: -45, bottom: '50%' }
                    : { rotate: 0, bottom: 0 }
                }
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3 sm:px-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-2 py-2 text-sm text-neutral-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  open()
                }}
                className="mt-2 rounded-md border border-white/15 bg-white/[0.03] px-2 py-2 text-left text-sm font-medium text-white transition-colors hover:border-white/25 hover:bg-white/10"
              >
                Fix Issue
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
