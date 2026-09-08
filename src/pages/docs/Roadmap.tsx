import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'

const page = findDocPage('roadmap')

function Roadmap() {
  return (
    <DocsShell activeId="roadmap">
      <DocPageHeader page={page} />
    </DocsShell>
  )
}

export default Roadmap
