import React from 'react'
import { useApps } from '../hooks/useApps'
import { useUIStore } from '../stores/uiStore'
import { Inspector } from './Inspector'
import type { AppNode, AppSummary } from '../types'

interface Props {
  nodes: AppNode[]
  setNodes: (n: AppNode[]) => void
}

export const RightPanel: React.FC<Props> = ({ nodes, setNodes }) => {
  const { data: apps, isLoading: appsLoading, error: appsError } = useApps()
  const selectedAppId = useUIStore((s) => s.selectedAppId)
  const setSelectedAppId = useUIStore((s) => s.setSelectedAppId)
  const isMobilePanelOpen = useUIStore((s) => s.isMobilePanelOpen)
  const setIsMobilePanelOpen = useUIStore((s) => s.setIsMobilePanelOpen)

  // Panel classes: on small screens slide-over from right
  const panelBase = 'w-80 border-l bg-white h-full'
  const mobileClasses = isMobilePanelOpen ? 'fixed right-0 top-0 bottom-0 z-40 transform translate-x-0 transition-transform' : 'fixed right-0 top-0 bottom-0 z-40 transform translate-x-full transition-transform'

  return (
    <>
      {/* backdrop */}
      {isMobilePanelOpen && <div className="fixed inset-0 bg-black/30 z-30 sm:hidden" onClick={() => setIsMobilePanelOpen(false)} />}

      <div className={`${panelBase} ${mobileClasses} sm:relative sm:translate-x-0 overflow-y-auto`}>
        <div className="p-4 border-b flex items-center justify-between">
          <div className="text-lg font-semibold text-gray-700">Applications</div>
          <button className="sm:hidden px-2 py-1 text-sm text-gray-600" onClick={() => setIsMobilePanelOpen(false)}>✕</button>
        </div>
        
        <div className="p-4 space-y-2 border-b">
          {appsLoading && <div className="text-sm text-gray-500">Loading apps...</div>}
          {appsError && <div className="text-sm text-red-500 p-3 bg-red-50 rounded">Failed to load apps</div>}
          {apps && apps.map((a: AppSummary) => (
            <div 
              key={a.id} 
              className={`p-3 rounded-lg cursor-pointer transition-colors ${
                selectedAppId === a.id 
                  ? 'bg-blue-50 border-2 border-blue-200' 
                  : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
              }`} 
              onClick={() => { setSelectedAppId(a.id); setIsMobilePanelOpen(false); }}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  selectedAppId === a.id ? 'bg-blue-500' : 'bg-gray-300'
                }`}>
                  <span className="text-white text-lg">
                    {a.name === 'Payments' ? '💳' : a.name === 'Orders' ? '📦' : '🔔'}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-sm">{a.name}</div>
                  <div className="text-xs text-gray-500">
                    {a.name === 'Payments' && 'Processes payments and transactions'}
                    {a.name === 'Orders' && 'Manages orders and fulfillment'}
                    {a.name === 'Notifications' && 'Manages push and email notifications'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4">
          <Inspector nodes={nodes} setNodes={setNodes} />
        </div>
      </div>
    </>
  )
}
