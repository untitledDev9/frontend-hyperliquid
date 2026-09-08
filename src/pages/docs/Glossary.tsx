import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'

const page = findDocPage('glossary')

const terms = [
  {
    term: 'Wallet',
    def: 'An app or device that holds the keys needed to control a blockchain address.',
  },
  {
    term: 'Address',
    def: "A public identifier for a wallet, similar to an account number, that's safe to share.",
  },
  {
    term: 'Network / Chain',
    def: 'A specific blockchain, such as Ethereum or Arbitrum. Assets and wallets on one network do not automatically exist on another.',
  },
  {
    term: 'Gas',
    def: 'The fee paid to a network to process a transaction, paid in that network’s native token.',
  },
  {
    term: 'WalletConnect',
    def: 'An open protocol that lets a mobile wallet connect to a website by scanning a QR code or following a deep link.',
  },
  {
    term: 'Signature request',
    def: 'A prompt from a wallet asking you to approve a specific action. Connecting a wallet does not, by itself, trigger one.',
  },
]

function Glossary() {
  return (
    <DocsShell activeId="glossary">
      <DocPageHeader page={page} />

      <div className="mt-10 space-y-4">
        {terms.map((t) => (
          <div
            key={t.term}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
          >
            <h3 className="text-sm font-semibold text-white">{t.term}</h3>
            <p className="mt-2 text-sm text-neutral-400">{t.def}</p>
          </div>
        ))}
      </div>
    </DocsShell>
  )
}

export default Glossary
