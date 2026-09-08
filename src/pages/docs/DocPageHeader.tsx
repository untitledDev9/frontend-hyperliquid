import type { DocPage } from '../../data/docsContent'

function DocPageHeader({ page }: { page: DocPage }) {
  return (
    <div>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {page.title}
      </h2>
      <p className="mt-3 text-neutral-400">{page.summary}</p>
      <ul className="mt-6 space-y-2">
        {page.details.map((d) => (
          <li key={d} className="flex gap-3 text-sm text-neutral-300">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/60" />
            {d}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DocPageHeader
