# HookHub — Product Spec

## Overview

HookHub is a directory site for discovering and browsing open-source Claude Code hooks. The ecosystem is young (mid-2025 onward), growing fast, and has no dominant directory. This MVP focuses exclusively on **displaying** hooks — no user accounts, no submission flow, no backend.

## What Are Claude Code Hooks?

Claude Code hooks are user-defined scripts/commands that execute automatically at specific lifecycle events (e.g., `PreToolUse`, `PostToolUse`, `Notification`, `Stop`, `SessionStart`). They enable deterministic, programmatic control over Claude Code's behavior — blocking dangerous commands, auto-formatting output, sending desktop notifications, injecting context, and more. There are 30 hook events across 7 lifecycle categories and 5 handler types (command, prompt, http, mcp_tool, agent).

## Tech Stack

- **Next.js 16.2.10** (App Router)
- **React 19.2.4**
- **TypeScript 5** (strict mode)
- **Tailwind CSS v4** (with `@tailwindcss/postcss`)
- **ESLint 9** (`eslint-config-next`)

## Data Model

### HookEntry Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | Yes | Display name of the hook/project |
| `description` | string | Yes | One-sentence summary of what it does |
| `category` | HookCategory | Yes | One of 6 categories (see below) |
| `repoUrl` | string | Yes | Full GitHub repository URL |
| `author` | string | No | GitHub owner/org name |
| `stars` | number | No | GitHub star count |
| `language` | string | No | Primary programming language |
| `license` | string | No | SPDX identifier |
| `hookEvents` | string[] | No | Which lifecycle events this hook targets |
| `platforms` | string[] | No | Supported platforms |
| `lastUpdated` | string | No | ISO date of last significant update |

### Categories

| ID | Label | Description |
|---|---|---|
| `security` | Security | PreToolUse hooks that block dangerous commands, protect secrets |
| `code-quality` | Code Quality | PostToolUse hooks for formatting, linting, validation |
| `notifications` | Notifications | Notification/Stop hooks for desktop alerts |
| `context-memory` | Context & Memory | SessionStart/UserPromptSubmit hooks that inject context |
| `autonomous-dev` | Autonomous Development | Multi-event systems for autonomous coding workflows |
| `frameworks-tools` | Frameworks & Tools | DSLs, CLIs, type-safe wrappers for building hooks |

## Routes

| Route | Purpose |
|---|---|
| `/` | Home page — header, category filter, hook grid, footer |

## Component Tree

```
app/
├── layout.tsx                  (Server) RootLayout — metadata, fonts, global shell
└── page.tsx                    (Server) HomePage — renders HookDirectory

components/
├── HookDirectory.tsx           (Client) Filter state + composes CategoryFilter + HookGrid
├── CategoryFilter.tsx          (Client) Pill bar for category selection
├── HookGrid.tsx                (Server) Responsive grid container with empty state
└── HookCard.tsx                (Server) Single hook card

lib/
├── types.ts                    HookCategory type + HookEntry interface
├── categories.ts               Category definitions, metadata, badge color helper
└── data.ts                     Static curated hook data (12 entries)
```

### Client/Server Boundary

Only `HookDirectory` and `CategoryFilter` are client components (interactivity). `HookGrid` and `HookCard` are server components (pure presentation). This minimizes the client bundle.

## Styling

- **Tailwind v4** with `dark:` variants for dark mode via `prefers-color-scheme`
- No icon library — inline SVGs for star and external-link icons
- No additional npm dependencies — pure Next.js + Tailwind
- Category badge colors map per category (red, green, blue, purple, amber, cyan)

## Data Strategy

- **MVP**: Static data in `lib/data.ts` — a TypeScript array of 12 curated hook entries
- **Future**: Swap for a JSON file, headless CMS, or database without changing component interfaces

## Key Decisions

1. **Static data in TypeScript file, not API** — zero latency, type-safe, trivially tree-shaken. `lib/data.ts` acts as a dependency-injectable data source.
2. **Filter state in client component, not URL params** — `useState` is 4 lines of code. No `nuqs` dependency needed for MVP. Can migrate to URL params later.
3. **Cards are Server Components** — purely presentational, no hydration cost, faster FCP.
4. **No icon library** — inline SVGs suffice for MVP's limited icon needs.
5. **Category badge colors are explicit Tailwind classes** — avoids dynamic class generation that would break Tailwind's JIT.

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```
