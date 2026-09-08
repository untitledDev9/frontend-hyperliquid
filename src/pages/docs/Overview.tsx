import { Link } from 'react-router-dom'
import DocsShell from './DocsShell'
import DocPageHeader from './DocPageHeader'
import { docCategories, findDocPage } from '../../data/docsContent'

const page = findDocPage('overview')
const otherPages = docCategories
  .flatMap((c) => c.pages)
  .filter((p) => p.id !== 'overview')

function Overview() {
  return (
    <DocsShell activeId="overview">
      <DocPageHeader page={page} />

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {otherPages.map((p) => (
          <Link
            key={p.id}
            to={p.path}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-medium text-white transition-colors hover:border-emerald-400/40 hover:bg-white/5"
          >
            {p.title}
            <span className="text-neutral-500">→</span>
          </Link>
        ))}
      </div>
    </DocsShell>
  )
}

export default Overview
