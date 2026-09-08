import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'

const page = findDocPage('security')

const points = [
  {
    title: 'Not affiliated with any wallet or exchange',
    body: 'This interface is not affiliated with, endorsed by, or operated by Hyperliquid Labs, any wallet provider, or any exchange named on this site.',
  },
  {
    title: 'Wallet connections are simulated',
    body: 'Selecting a wallet in the connect flow shows a preview of the connection experience. No real wallet session, signature request, or transaction is created.',
  },
  {
    title: 'No funds move through this site',
    body: 'Nothing can be deposited, withdrawn, staked, or traded here. There is no custody of assets at any point.',
  },
  {
    title: 'Market data is informational only',
    body: 'Prices are sourced from a third-party market data provider (CoinGecko), may be delayed, and are not financial advice.',
  },
]

function Security() {
  return (
    <DocsShell activeId="security">
      <DocPageHeader page={page} />

      <div className="mt-10 space-y-4">
        {points.map((p) => (
          <div
            key={p.title}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
          >
            <h3 className="text-sm font-semibold text-white">{p.title}</h3>
            <p className="mt-2 text-sm text-neutral-400">{p.body}</p>
          </div>
        ))}
      </div>
    </DocsShell>
  )
}

export default Security
