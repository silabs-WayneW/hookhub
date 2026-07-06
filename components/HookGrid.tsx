import type { HookEntry } from '@/lib/types'
import { HookCard } from '@/components/HookCard'

export function HookGrid ({ hooks }: { hooks: HookEntry[] }) {
  if (hooks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-lg font-medium text-zinc-500 dark:text-zinc-400">
          No hooks found
        </p>
        <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
          Try selecting a different category.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {hooks.map((hook) => (
        <HookCard key={hook.repoUrl} hook={hook} />
      ))}
    </div>
  )
}
