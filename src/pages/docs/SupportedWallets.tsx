import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'
import { wallets } from '../../data/wallets'

const page = findDocPage('supported-wallets')

function SupportedWallets() {
  return (
    <DocsShell activeId="supported-wallets">
      <DocPageHeader page={page} />

      <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-6">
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

export default SupportedWallets
