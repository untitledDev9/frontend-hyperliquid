import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'

const page = findDocPage('terms')

function Terms() {
  return (
    <DocsShell activeId="terms">
      <DocPageHeader page={page} />
    </DocsShell>
  )
}

export default Terms
