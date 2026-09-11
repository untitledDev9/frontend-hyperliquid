import { Link } from 'react-router-dom'
import LogoMark from './LogoMark'
import { useWalletModal } from '../context/WalletModalContext'

function Footer() {
  const { open } = useWalletModal()

  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <LogoMark size={24} />
            <span className="font-semibold text-white">Hyperliquid</span>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-neutral-400">
            <Link to="/docs/overview" className="hover:text-white">
              Docs
            </Link>
            <Link to="/markets" className="hover:text-white">
              Markets
            </Link>
            <Link to="/docs/faq" className="hover:text-white">
              FAQ
            </Link>
            <Link to="/docs/security" className="hover:text-white">
              Security
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={open}
              className="rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-emerald-300"
            >
              Connect Wallet
            </button>
            <button
              type="button"
              onClick={open}
              className="rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/10"
            >
              Fix Issue
            </button>
          </div>
        </div>

        <p className="mt-8 border-t border-white/10 pt-6 text-xs text-neutral-600">
          © {new Date().getFullYear()} Hyperliquid. Independent project — not
          affiliated with Hyperliquid Labs or any wallet provider listed on
          this site.
        </p>
      </div>
    </footer>
  )
}

export default Footer
