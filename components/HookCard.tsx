import type { HookEntry } from '@/lib/types'
import { getCategoryMeta, getCategoryBadgeClasses } from '@/lib/categories'

export function HookCard ({ hook }: { hook: HookEntry }) {
  const meta = getCategoryMeta(hook.category)
  const badgeClasses = getCategoryBadgeClasses(hook.category)

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      {/* Category badge */}
      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClasses}`}>
          {meta.icon} {meta.label}
        </span>
      </div>

      {/* Name */}
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        {hook.name}
      </h3>

      {/* Description */}
      <p className="line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {hook.description}
      </p>

      {/* Footer */}
      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="font-medium text-zinc-700 dark:text-zinc-300">
          {hook.author}
        </span>
        <span className="inline-flex items-center gap-0.5">
          <svg className="h-3 w-3" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
          </svg>
          {hook.stars}
        </span>
        <span>{hook.language}</span>
        <span className="rounded border border-zinc-200 px-1.5 py-px dark:border-zinc-700">
          {hook.license}
        </span>
      </div>

      {/* Link to repo */}
      <a
        href={hook.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        View on GitHub
        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z" clipRule="evenodd" />
        </svg>
      </a>
    </article>
  )
}
