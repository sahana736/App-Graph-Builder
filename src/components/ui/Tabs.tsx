import React from 'react'

type TabKey = 'config' | 'runtime'

interface TabsProps {
  value: TabKey
  onValueChange: (v: TabKey) => void
  items: { key: TabKey; label: string }[]
}

export const Tabs: React.FC<TabsProps> = ({ value, onValueChange, items }) => {
  return (
    <div className="flex space-x-2">
      {items.map((it) => (
        <button
          key={it.key}
          onClick={() => onValueChange(it.key)}
          className={`px-3 py-1 rounded ${value === it.key ? 'bg-sky-600 text-white' : 'bg-gray-100'}`}
        >
          {it.label}
        </button>
      ))}
    </div>
  )
}
