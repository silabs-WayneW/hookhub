'use client'

import { useState, useMemo } from 'react'
import type { HookCategory } from '@/lib/types'
import { hooks as allHooks } from '@/lib/data'
import { CategoryFilter } from '@/components/CategoryFilter'
import { HookGrid } from '@/components/HookGrid'

export function HookDirectory () {
  const [selectedCategory, setSelectedCategory] = useState<HookCategory | null>(null)

  const filteredHooks = useMemo(
    () => selectedCategory ? allHooks.filter((h) => h.category === selectedCategory) : allHooks,
    [selectedCategory]
  )

  return (
    <section>
      <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
      <HookGrid hooks={filteredHooks} />
    </section>
  )
}
