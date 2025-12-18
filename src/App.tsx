import React, { useEffect, useState } from 'react'
import { LeftRail } from './components/LeftRail'
import { TopBar } from './components/TopBar'
import { RightPanel } from './components/RightPanel'
import { FlowCanvas } from './components/Canvas/FlowCanvas'
import { useUIStore } from './stores/uiStore'
import { useGraph } from './hooks/useGraph'
import type { AppNode, AppEdge } from './types'

const App: React.FC = () => {
  const selectedAppId = useUIStore((s) => s.selectedAppId)
  const setSelectedNodeId = useUIStore((s) => s.setSelectedNodeId)

  const [nodes, setNodes] = useState<AppNode[]>([])
  const [edges, setEdges] = useState<AppEdge[]>([])

  const graphQuery = useGraph(selectedAppId)

  // Load graph when app changes
  useEffect(() => {
    if (graphQuery.data) {
      setNodes(graphQuery.data.nodes)
      setEdges(graphQuery.data.edges)
      setSelectedNodeId(null)
    }
  }, [graphQuery.data, setSelectedNodeId])

  // Listen for global add-node event
  useEffect(() => {
    const handler = () => {
      const id = `n-${Date.now()}`
      const newNode: AppNode = {
        id,
        type: 'default',
        position: {
          x: 100 + (nodes.length * 30) % 300,
          y: 100 + (nodes.length * 20) % 200
        },
        data: {
          name: `New Service ${nodes.length + 1}`,
          description: '',
          health: 'Healthy',
          sliderValue: 50
        }
      }
      setNodes((prev) => [...prev, newNode])
    }

    window.addEventListener('add-node', handler)
    return () => window.removeEventListener('add-node', handler)
  }, [nodes.length])

  return (
    <div className="h-screen flex flex-col">
      <div className="flex flex-1 min-h-0">
        <LeftRail />

        <div className="flex-1 flex flex-col min-h-0">
          <div className="h-12 border-b">
            <TopBar />
          </div>

          <div className="flex-1 flex min-h-0">
            <div className="flex-1 bg-gray-50 dotted-bg relative">
              <FlowCanvas
                nodes={nodes}
                edges={edges}
                setNodes={setNodes}
                setEdges={setEdges}
              />
            </div>

            <RightPanel nodes={nodes} setNodes={setNodes} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
