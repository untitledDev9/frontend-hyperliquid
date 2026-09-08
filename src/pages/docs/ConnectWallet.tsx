import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'
import { wallets } from '../../data/wallets'
import { useWalletModal } from '../../context/WalletModalContext'

const page = findDocPage('connect-wallet')

function ConnectWallet() {
  const { open } = useWalletModal()

  return (
    <DocsShell activeId="connect-wallet">
      <DocPageHeader page={page} />

      <div className="mt-10 mb-8 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-5">
        <p className="text-sm text-neutral-300">
          {wallets.length}+ wallets are wired into the connect flow.
        </p>
        <button
          type="button"
          onClick={open}
          className="shrink-0 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-emerald-300"
        >
          Try it
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {wallets.map((w) => (
          <div
            key={w.id}
            className="flex flex-col items-center gap-2 rounded-xl border border-white/5 p-3 text-center"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5">
              <w.Icon variant="branded" size={20} />
            </span>
            <span className="text-[11px] text-neutral-400">{w.name}</span>
          </div>
        ))}
      </div>
    </DocsShell>
  )
}

export default ConnectWallet
