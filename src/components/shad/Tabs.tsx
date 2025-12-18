import * as RadixTabs from '@radix-ui/react-tabs'
import React from 'react'

type TabKey = 'config' | 'runtime'

interface TabsProps {
  value: TabKey
  onValueChange: (v: TabKey) => void
  items: { key: TabKey; label: string }[]
}

export const ShadTabs: React.FC<TabsProps> = ({ value, onValueChange, items }) => {
  return (
    <RadixTabs.Root value={value} onValueChange={(v) => onValueChange(v as TabKey)} className="flex">
      <RadixTabs.List className="flex space-x-2" aria-label="Tabs">
        {items.map((it) => (
          <RadixTabs.Trigger key={it.key} value={it.key} className={`px-3 py-1 rounded ${value === it.key ? 'bg-sky-600 text-white' : 'bg-gray-100'}`}>
            {it.label}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
    </RadixTabs.Root>
  )
}
