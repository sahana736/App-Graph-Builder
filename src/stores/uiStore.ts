import { create } from 'zustand'

type ActiveTab = 'config' | 'runtime'

interface UIState {
  selectedAppId: string | null
  setSelectedAppId: (id: string | null) => void
  selectedNodeId: string | null
  setSelectedNodeId: (id: string | null) => void
  isMobilePanelOpen: boolean
  setIsMobilePanelOpen: (v: boolean) => void
  activeInspectorTab: ActiveTab
  setActiveInspectorTab: (t: ActiveTab) => void
}

export const useUIStore = create<UIState>((set) => ({
  selectedAppId: 'app-1',
  setSelectedAppId: (id) => set({ selectedAppId: id }),
  selectedNodeId: null,
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  isMobilePanelOpen: false,
  setIsMobilePanelOpen: (v) => set({ isMobilePanelOpen: v }),
  activeInspectorTab: 'config',
  setActiveInspectorTab: (t) => set({ activeInspectorTab: t })
}))
