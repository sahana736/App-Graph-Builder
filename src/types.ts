import type { Node, Edge } from 'reactflow'

export type HealthStatus = 'Healthy' | 'Degraded' | 'Down'

export interface GraphNodeData {
  name: string
  description?: string
  health: HealthStatus
  sliderValue: number // 0-100
}

export type AppNode = Node<GraphNodeData>
export type AppEdge = Edge

export interface AppSummary {
  id: string
  name: string
}

export interface GraphPayload {
  nodes: AppNode[]
  edges: AppEdge[]
}
