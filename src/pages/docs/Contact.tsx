import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { findDocPage } from '../../data/docsContent'

const page = findDocPage('contact')

function Contact() {
  return (
    <DocsShell activeId="contact">
      <DocPageHeader page={page} />
    </DocsShell>
  )
}

export default Contact
