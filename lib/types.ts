export type HookCategory =
  | 'security'
  | 'code-quality'
  | 'notifications'
  | 'context-memory'
  | 'autonomous-dev'
  | 'frameworks-tools'

export interface HookEntry {
  /** Display name of the hook/project */
  name: string
  /** One-sentence description of what the hook does */
  description: string
  /** Which lifecycle category this belongs to */
  category: HookCategory
  /** GitHub author or organization name */
  author: string
  /** Full URL to the GitHub repository */
  repoUrl: string
  /** GitHub star count (approximate, for display) */
  stars: number
  /** Primary programming language */
  language: string
  /** SPDX license identifier, e.g. "MIT", "Apache-2.0" */
  license: string
  /** Which Claude Code hook events this uses */
  hookEvents: string[]
  /** Supported platforms */
  platforms: string[]
  /** ISO date string of last significant update */
  lastUpdated: string
}
