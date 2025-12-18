import { AppSummary, GraphPayload } from '../types'

interface ApiResponse<T> {
  code: number
  data: T
  error?: string
}

export async function fetchApps(): Promise<AppSummary[]> {
  const response = await fetch('/api/apps')
  
  if (!response.ok) {
    throw new Error('Failed to fetch apps')
  }
  
  const json: ApiResponse<AppSummary[]> = await response.json()
  return json.data
}

export async function fetchGraphForApp(appId: string): Promise<GraphPayload> {
  const response = await fetch(`/api/apps/${appId}/graph`)
  
  if (!response.ok) {
    throw new Error('Failed to fetch graph')
  }
  
  const json: ApiResponse<GraphPayload> = await response.json()
  return json.data
}
