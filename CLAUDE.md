# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Critical: Next.js Version

This project uses Next.js 16.2.10 — a version with breaking changes vs. what's in training data. **Before writing any Next.js code**, read the relevant guide in `node_modules/next/dist/docs/`. APIs, conventions, and file structure may differ from what you know. Heed deprecation notices.

## Commands

```bash
npm run dev      # Start dev server on http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Tech Stack

- **Next.js 16.2.10** (App Router)
- **React 19.2.4**
- **TypeScript 5** (strict mode)
- **Tailwind CSS v4** (with `@tailwindcss/postcss`)
- **ESLint 9** (`eslint-config-next`)

## Architecture

This is a standard Next.js App Router project. The `app/` directory contains routes and layouts:

- [app/layout.tsx](app/layout.tsx) — Root layout with Geist font (from `next/font/google`), Tailwind CSS import, and dark mode support via `prefers-color-scheme`
- [app/page.tsx](app/page.tsx) — Home page (default `create-next-app` content)
- [app/globals.css](app/globals.css) — Tailwind v4 import with CSS custom properties for `--background`/`--foreground` and dark mode overrides

Path alias `@/*` maps to the project root (`./*`).
