import { useQuery } from '@tanstack/react-query'
import { fetchGraphForApp } from '../api/mockApi'
import type { GraphPayload } from '../types'

export function useGraph(appId: string | null) {
  return useQuery<GraphPayload>({
    queryKey: ['graph', appId],
    queryFn: () => fetchGraphForApp(appId as string),
    enabled: !!appId,
    staleTime: 1000 * 30,
    retry: 1
  })
}
