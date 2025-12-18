import React, { useMemo } from 'react'
import { useUIStore } from '../stores/uiStore'
import { ShadTabs as Tabs } from './shad/Tabs'
import { ShadSlider as Slider } from './shad/Slider'
import { ShadInput as Input } from './shad/Input'
import { Badge } from './shad/Badge'
import type { AppNode } from '../types'

interface Props {
  nodes: AppNode[]
  setNodes: (n: AppNode[]) => void
}

export const Inspector: React.FC<Props> = ({ nodes, setNodes }) => {
  const selectedNodeId = useUIStore((s) => s.selectedNodeId)
  const activeInspectorTab = useUIStore((s) => s.activeInspectorTab)
  const setActiveInspectorTab = useUIStore((s) => s.setActiveInspectorTab)
  const node = useMemo(() => nodes.find((n) => n.id === selectedNodeId) ?? null, [nodes, selectedNodeId])

  if (!node) return <div className="p-4 text-sm text-gray-500">Select a node to inspect.</div>

  const updateNode = (patch: Partial<AppNode['data']>) => {
    setNodes(nodes.map((n) => (n.id === node.id ? { ...n, data: { ...n.data, ...patch } } : n)))
  }

  // Calculate mock CPU and Memory based on slider value
  const cpuUsage = Math.round(node.data.sliderValue * 0.6)
  const memoryUsage = Math.round(node.data.sliderValue * 0.9)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div className="text-lg font-semibold text-gray-700">Node Inspector</div>
        <Badge variant={node.data.health === 'Healthy' ? 'green' : node.data.health === 'Degraded' ? 'yellow' : 'red'}>
          {node.data.health}
        </Badge>
      </div>

      <Tabs
        value={activeInspectorTab}
        onValueChange={(v) => setActiveInspectorTab(v as 'config' | 'runtime')}
        items={[{ key: 'config', label: 'Config' }, { key: 'runtime', label: 'Runtime' }]}
      />

      {activeInspectorTab === 'config' && (
        <div className="space-y-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <Input 
              value={node.data.name} 
              onChange={(e) => updateNode({ name: e.target.value })} 
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea 
              value={node.data.description ?? ''} 
              onChange={(e) => updateNode({ description: e.target.value })} 
              className="w-full border rounded px-3 py-2 text-sm min-h-[80px] focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Add a description..."
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">Config Value</label>
              <Input 
                type="number" 
                min="0"
                max="100"
                value={node.data.sliderValue} 
                onChange={(e) => updateNode({ sliderValue: Math.min(100, Math.max(0, Number(e.target.value || 0))) })} 
                className="w-20 text-right"
              />
            </div>
            <Slider 
              value={node.data.sliderValue} 
              onChange={(v) => updateNode({ sliderValue: v })} 
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3 mt-4">
            <div className="text-sm font-medium text-gray-600 mb-2">Quick Stats</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-gray-500">Status</div>
                <div className="text-sm font-semibold">{node.data.health}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">Config</div>
                <div className="text-sm font-semibold">{node.data.sliderValue}%</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeInspectorTab === 'runtime' && (
        <div className="space-y-4 mt-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">CPU Usage</span>
              <span className="text-sm font-semibold">{cpuUsage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all" 
                style={{ width: `${cpuUsage}%` }}
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Memory Usage</span>
              <span className="text-sm font-semibold">{memoryUsage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all" 
                style={{ width: `${memoryUsage}%` }}
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3 mt-4">
            <div className="text-sm font-medium text-gray-600 mb-2">Quick Stats</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-gray-500">Status</div>
                <div className="text-sm font-semibold">{node.data.health}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">Config</div>
                <div className="text-sm font-semibold">{node.data.sliderValue}%</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
