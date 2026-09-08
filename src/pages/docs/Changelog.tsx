import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'

const page = findDocPage('changelog')

const entries = [
  {
    date: '2026',
    title: 'Initial preview',
    items: [
      'Wallet-selection interface covering 30+ wallets.',
      'Live market prices across major assets.',
      'Multi-network wallet list covering six EVM chains.',
      'Full documentation section, including this changelog.',
    ],
  },
]

function Changelog() {
  return (
    <DocsShell activeId="changelog">
      <DocPageHeader page={page} />

      <div className="mt-10 space-y-6">
        {entries.map((entry) => (
          <div
            key={entry.date}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
          >
            <div className="flex items-baseline gap-3">
              <span className="text-xs font-semibold text-emerald-400">
                {entry.date}
              </span>
              <h3 className="text-sm font-semibold text-white">
                {entry.title}
              </h3>
            </div>
            <ul className="mt-3 space-y-1.5">
              {entry.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 text-sm text-neutral-400"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </DocsShell>
  )
}

export default Changelog
