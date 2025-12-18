import React from 'react'
import { ShadButton as Button } from './shad/Button'
import { useUIStore } from '../stores/uiStore'

export const TopBar: React.FC = () => {
  const handleFit = () => {
    window.dispatchEvent(new CustomEvent('fit-view'))
  }
  const setIsMobilePanelOpen = useUIStore((s) => s.setIsMobilePanelOpen)
  const isMobilePanelOpen = useUIStore((s) => s.isMobilePanelOpen)

  return (
    <div className="h-12 flex items-center justify-between px-4 border-b">
      <div className="font-semibold">App Graph Builder</div>
      <div className="flex items-center gap-2">
        <Button onClick={handleFit}>Fit View</Button>
        <Button onClick={() => window.dispatchEvent(new CustomEvent('add-node'))}>Add Node</Button>
        <Button onClick={() => setIsMobilePanelOpen(!isMobilePanelOpen)} className="hidden sm:inline-flex">Apps</Button>
      </div>
    </div>
  )
}
