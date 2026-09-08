import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'

const page = findDocPage('troubleshooting')

function Troubleshooting() {
  return (
    <DocsShell activeId="troubleshooting">
      <DocPageHeader page={page} />
    </DocsShell>
  )
}

export default Troubleshooting
