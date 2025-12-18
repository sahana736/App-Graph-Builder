import React, { useCallback, useEffect, useRef, useMemo } from 'react'
import ReactFlow, {
  Background,
  Controls,
  NodeChange,
  Edge,
  EdgeChange,
  applyNodeChanges,
  applyEdgeChanges,
  useReactFlow,
  Node,
  addEdge,
  ReactFlowProvider,
  Connection,
  NodeTypes
} from 'reactflow'
import 'reactflow/dist/style.css'
import type { AppNode, AppEdge } from '../../types'
import { useUIStore } from '../../stores/uiStore'
import { CustomNode } from './CustomNode'

interface Props {
  nodes: AppNode[]
  edges: AppEdge[]
  setNodes: React.Dispatch<React.SetStateAction<AppNode[]>>
  setEdges: React.Dispatch<React.SetStateAction<AppEdge[]>>
}

export const FlowCanvasInner: React.FC<Props> = ({ nodes, edges, setNodes, setEdges }) => {
  const setSelectedNodeId = useUIStore((s) => s.setSelectedNodeId)
  const selectedNodeId = useUIStore((s) => s.selectedNodeId)
  const reactFlowInstance = useReactFlow()
  const wrapperRef = useRef<HTMLDivElement | null>(null)

  const nodeTypes: NodeTypes = useMemo(() => ({
    default: CustomNode
  }), [])

  useEffect(() => {
    // fit view after mount/content load
    setTimeout(() => {
      reactFlowInstance.fitView({ padding: 0.1 })
    }, 100)
  }, [reactFlowInstance])

  useEffect(() => {
    const onFit = () => reactFlowInstance.fitView({ padding: 0.1 })
    window.addEventListener('fit-view', onFit as EventListener)
    return () => window.removeEventListener('fit-view', onFit as EventListener)
  }, [reactFlowInstance])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Don't delete if user is typing in an input/textarea
      const target = e.target as HTMLElement
      const isInputField = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable
      
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNodeId && !isInputField) {
        e.preventDefault()
        setNodes((nds) => nds.filter((n) => n.id !== selectedNodeId))
        setEdges((eds) => eds.filter((ed) => ed.source !== selectedNodeId && ed.target !== selectedNodeId))
        setSelectedNodeId(null)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [selectedNodeId, setNodes, setEdges, setSelectedNodeId])

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id)
  }, [setSelectedNodeId])

  const onNodesChange = useCallback((changes: NodeChange[]) => {
    setNodes((nds) => applyNodeChanges(changes, nds as Node[]) as AppNode[])
  }, [setNodes])

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    setEdges((eds) => applyEdgeChanges(changes, eds as Edge[]) as AppEdge[])
  }, [setEdges])

  const onConnect = useCallback((connection: Connection) => {
    setEdges((eds) => addEdge(connection, eds as Edge[]) as AppEdge[])
  }, [setEdges])

  return (
    <div className="w-full h-full" ref={wrapperRef}>
      <ReactFlow
        nodes={nodes as Node[]}
        edges={edges as Edge[]}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onConnect={onConnect}
        fitView
        attributionPosition="bottom-left"
      >
        <Background gap={16} size={1} />
        <Controls />
      </ReactFlow>
    </div>
  )
}

export const FlowCanvas: React.FC<Props> = (props) => (
  <ReactFlowProvider>
    <FlowCanvasInner {...props} />
  </ReactFlowProvider>
)
