import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'

const page = findDocPage('disconnecting')

function Disconnecting() {
  return (
    <DocsShell activeId="disconnecting">
      <DocPageHeader page={page} />
    </DocsShell>
  )
}

export default Disconnecting
