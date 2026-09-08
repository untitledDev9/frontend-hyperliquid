import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'

const page = findDocPage('wallet-permissions')

function WalletPermissions() {
  return (
    <DocsShell activeId="wallet-permissions">
      <DocPageHeader page={page} />
    </DocsShell>
  )
}

export default WalletPermissions
