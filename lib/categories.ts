import type { HookCategory } from '@/lib/types'

export interface CategoryMeta {
  id: HookCategory
  label: string
  description: string
  /** Emoji icon for MVP (no icon library needed) */
  icon: string
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'security',
    label: 'Security',
    description: 'PreToolUse hooks that block dangerous commands and protect secrets',
    icon: '\u{1F6E1}'
  },
  {
    id: 'code-quality',
    label: 'Code Quality',
    description: 'PostToolUse hooks for formatting, linting, and validation',
    icon: '✅'
  },
  {
    id: 'notifications',
    label: 'Notifications',
    description: 'Notification/Stop hooks for desktop alerts',
    icon: '\u{1F514}'
  },
  {
    id: 'context-memory',
    label: 'Context & Memory',
    description: 'SessionStart/UserPromptSubmit hooks that inject context',
    icon: '\u{1F9E0}'
  },
  {
    id: 'autonomous-dev',
    label: 'Autonomous Development',
    description: 'Multi-event systems for autonomous coding workflows',
    icon: '⚙'
  },
  {
    id: 'frameworks-tools',
    label: 'Frameworks & Tools',
    description: 'DSLs, CLIs, type-safe wrappers for building hooks',
    icon: '\u{1F527}'
  }
]

export function getCategoryMeta (id: HookCategory): CategoryMeta {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0]
}

/** Maps category id to Tailwind badge color classes */
export function getCategoryBadgeClasses (category: HookCategory): string {
  const map: Record<HookCategory, string> = {
    'security': 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800',
    'code-quality': 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800',
    'notifications': 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
    'context-memory': 'bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800',
    'autonomous-dev': 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800',
    'frameworks-tools': 'bg-cyan-100 text-cyan-700 border-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-400 dark:border-cyan-800'
  }
  return map[category]
}
