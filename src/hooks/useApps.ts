import { useQuery } from '@tanstack/react-query'
import { fetchApps } from '../api/mockApi'
import type { AppSummary } from '../types'

export function useApps() {
  return useQuery<AppSummary[]>({
    queryKey: ['apps'],
    queryFn: fetchApps,
    staleTime: 1000 * 60,
    retry: 1
  })
}
