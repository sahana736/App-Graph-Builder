import { http, HttpResponse, delay } from 'msw'
import type { AppSummary, GraphPayload, AppNode, AppEdge } from '../types'

const APPS: AppSummary[] = [
  { id: 'app-1', name: 'Payments' },
  { id: 'app-2', name: 'Orders' },
  { id: 'app-3', name: 'Notifications' }
]

const APP_DISPLAY_NAMES: Record<string, string> = {
  'app-1': 'Payment Gateway',
  'app-2': 'Order Service',
  'app-3': 'Notification Hub'
}

function baseNodesFor(appId: string): AppNode[] {
  const displayName = APP_DISPLAY_NAMES[appId] || appId
  
  const nodes: AppNode[] = [
    {
      id: '1',
      type: 'default',
      position: { x: 50, y: 50 },
      data: { 
        name: `${displayName} API`, 
        description: 'Main API gateway', 
        health: 'Healthy', 
        sliderValue: 30
      }
    },
    {
      id: '2',
      type: 'default',
      position: { x: 300, y: 50 },
      data: { 
        name: `${displayName} Service`, 
        description: 'Core business logic', 
        health: 'Degraded', 
        sliderValue: 65
      }
    },
    {
      id: '3',
      type: 'default',
      position: { x: 175, y: 200 },
      data: { 
        name: `${displayName} Database`, 
        description: 'Primary data store', 
        health: 'Healthy', 
        sliderValue: 45
      }
    }
  ]
  return nodes
}

function baseEdges(): AppEdge[] {
  return [
    { id: 'e1-2', source: '1', target: '2' },
    { id: 'e2-3', source: '2', target: '3' }
  ]
}

export const handlers = [
  // GET /api/apps - Returns list of applications
  http.get('/api/apps', async () => {
    // Simulate network latency
    await delay(500 + Math.random() * 300)
    
    // Simulate random errors (~8% failure rate)
    if (Math.random() < 0.08) {
      return HttpResponse.json(
        { error: 'Failed to fetch apps' },
        { status: 500 }
      )
    }
    
    return HttpResponse.json({
      code: 0,
      data: APPS
    })
  }),

  // GET /api/apps/:appId/graph - Returns nodes and edges for an app
  http.get('/api/apps/:appId/graph', async ({ params }) => {
    const { appId } = params
    
    // Simulate network latency
    await delay(600 + Math.random() * 400)
    
    // Simulate random errors (~8% failure rate)
    if (Math.random() < 0.08) {
      return HttpResponse.json(
        { error: 'Failed to fetch graph' },
        { status: 500 }
      )
    }
    
    const nodes = baseNodesFor(appId as string)
    const edges = baseEdges()
    
    const payload: GraphPayload = { nodes, edges }
    
    return HttpResponse.json({
      code: 0,
      data: payload
    })
  })
]
