import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'

const page = findDocPage('privacy')

function Privacy() {
  return (
    <DocsShell activeId="privacy">
      <DocPageHeader page={page} />
    </DocsShell>
  )
}

export default Privacy
