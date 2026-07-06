import { HookDirectory } from '@/components/HookDirectory'

export default function HomePage () {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          HookHub
        </h1>
        <p className="mt-3 text-lg text-zinc-500 dark:text-zinc-400">
          Discover Claude Code hooks. Browse community-built scripts for security, code quality, notifications, and more.
        </p>
      </header>
      <HookDirectory />
      <footer className="mt-16 border-t border-zinc-200 pt-8 text-center text-sm text-zinc-400 dark:border-zinc-800 dark:text-zinc-500">
        <p>
          Built by the community.{' '}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            Contribute on GitHub
          </a>
        </p>
      </footer>
    </div>
  )
}
