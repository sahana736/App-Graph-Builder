import React from 'react'
import { useUIStore } from '../stores/uiStore'

const Icon = ({ label }: { label: string }) => (
  <div className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100">{label}</div>
)

export const LeftRail: React.FC = () => {
  const setIsMobilePanelOpen = useUIStore((s) => s.setIsMobilePanelOpen)

  return (
    <div className="w-14 border-r flex flex-col items-center py-4 gap-4">
      <Icon label="🏠" />
      <Icon label="🔧" />
      <Icon label="📊" />
      <button className="sm:hidden mt-auto mb-2 w-10 h-10 flex items-center justify-center rounded bg-gray-100" onClick={() => setIsMobilePanelOpen(true)}>☰</button>
    </div>
  )
}
