# App Graph Builder

A responsive ReactFlow-based application for visualizing and managing service graphs with real-time node inspection and editing capabilities.

![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue)
![React](https://img.shields.io/badge/React-18-blue)
![ReactFlow](https://img.shields.io/badge/ReactFlow-11-purple)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5174 in your browser
```

## 📋 Features

### ✅ Core Requirements

- **Layout Composition**: Top bar, left rail navigation, right panel (apps + inspector), and dotted canvas
- **ReactFlow Integration**: Interactive graph with 3 nodes, drag, select, delete, zoom, and pan
- **Node Inspector**: Tabbed interface with status badges, synced slider/input controls (0-100)
- **TanStack Query**: Mock API data fetching with loading and error states
- **Zustand State Management**: Centralized UI state (selected app/node, mobile panel, active tab)
- **Responsive Design**: Right panel becomes a slide-over drawer on mobile devices
- **TypeScript Strict Mode**: Full type safety with strict compiler settings
- **All Required Scripts**: dev, build, preview, lint, typecheck

### ✨ Bonus Features

- **Add Node Button**: Creates new service nodes dynamically
- **Custom Node Styling**: Visual health indicators and styled cards
- **Keyboard Shortcuts**: Delete/Backspace to remove nodes
- **Runtime Metrics**: CPU and Memory usage displays
- **Enhanced UI**: App icons, descriptions, and polished design

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** + **Vite** | Fast development and build tooling |
| **TypeScript** (strict) | Type-safe development |
| **ReactFlow** (xyflow) | Interactive node-based graphs |
| **TanStack Query** | Server state management with caching |
| **Zustand** | Lightweight client state management |
| **Tailwind CSS** | Utility-first styling |
| **Radix UI** | Accessible component primitives |

## 📁 Project Structure

```
src/
├── api/
│   └── mockApi.ts              # API client functions (uses MSW)
├── mocks/
│   ├── handlers.ts             # MSW request handlers
│   └── browser.ts              # MSW browser setup
├── components/
│   ├── Canvas/
│   │   ├── FlowCanvas.tsx      # ReactFlow canvas with interactions
│   │   └── CustomNode.tsx      # Custom node component
│   ├── shad/                   # shadcn-style UI components
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Slider.tsx
│   │   └── Tabs.tsx
│   ├── Inspector.tsx           # Node inspector with tabs
│   ├── LeftRail.tsx            # Icon navigation rail
│   ├── RightPanel.tsx          # Apps list + Inspector
│   └── TopBar.tsx              # Top navigation bar
├── hooks/
│   ├── useApps.ts              # TanStack Query hook for apps
│   └── useGraph.ts             # TanStack Query hook for graphs
├── stores/
│   └── uiStore.ts              # Zustand store for UI state
├── types.ts                    # TypeScript type definitions
├── App.tsx                     # Main application component
├── main.tsx                    # Application entry point
└── index.css                   # Global styles
```

## 🎯 How to Use

### 1. Select an Application
- Click on **Payments**, **Orders**, or **Notifications** in the right panel
- Each app loads a different graph with 3 nodes

### 2. Interact with Nodes
- **Click** a node to select it and open the inspector
- **Drag** nodes to reposition them
- **Delete** selected node with `Delete` or `Backspace` key
- **Connect** nodes by dragging from connection handles

### 3. Canvas Controls
- **Zoom**: Mouse wheel or controls in bottom-left
- **Pan**: Click and drag on empty canvas space
- **Fit View**: Button in top bar centers all nodes
- **Add Node**: Button in top bar creates new nodes

### 4. Node Inspector

#### Config Tab
- **Name**: Edit the node name
- **Description**: Add notes about the node
- **Config Value**: Slider (0-100) synced with numeric input
- **Quick Stats**: Status and config percentage

#### Runtime Tab
- **CPU Usage**: Dynamic progress bar
- **Memory Usage**: Dynamic progress bar
- **Quick Stats**: Real-time metrics

### 5. Responsive Design
- On mobile, tap the menu icon (☰) in left rail to open apps panel
- Click backdrop or close button (✕) to dismiss

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (http://localhost:5174) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript compiler check |

## 🔧 Key Implementation Decisions

### 1. Mock Service Worker (MSW)
Using MSW to intercept API requests (`/api/apps` and `/api/apps/:appId/graph`) and return mock data with simulated network latency (500-900ms) and random errors (~8% failure rate). This provides realistic network behavior without a real backend.

### 2. Default App Selection
Set `selectedAppId` to `'app-1'` on mount so the graph loads immediately without requiring user interaction.

### 3. Global Event System
Used custom events (`add-node`, `fit-view`) for cross-component communication to avoid prop drilling and maintain clean component boundaries.

### 4. Zustand over Context API
Chose Zustand for its simplicity, minimal boilerplate, excellent TypeScript support, and better performance characteristics.

### 5. Custom Node Components
Created `CustomNode` component to display node data with health indicators, names, and descriptions instead of using default ReactFlow nodes.

### 6. Controlled ReactFlow State
Used controlled components with `setNodes`/`setEdges` for predictable state updates and easy integration with inspector edits.

## 🎨 Component Architecture

### State Management Flow

```
User Action
    ↓
Zustand Store (UI State)
    ↓
Component Re-render
    ↓
TanStack Query (Server State)
    ↓
ReactFlow (Canvas State)
```

### Data Flow

```
Mock API → TanStack Query → App Component → FlowCanvas
                                ↓
                          RightPanel → Inspector
                                ↓
                          Zustand Store
```

## ⚠️ Known Limitations

1. **No Persistence**: Node edits and graph changes are lost on page refresh (in-memory only)
2. **Basic Validation**: Numeric input doesn't strictly enforce 0-100 range
3. **No Undo/Redo**: Node deletions and edits cannot be undone
4. **Limited Error Recovery**: Error states show message but don't provide retry mechanism
5. **Mock Data Only**: All data is simulated with no real backend

## 🚀 Future Enhancements

- [ ] Persist graph state to localStorage or backend
- [ ] Multiple node types (Service, Database, Cache) with different styling
- [ ] Undo/Redo functionality with command pattern
- [ ] Node search and filtering
- [ ] Export/Import graph as JSON
- [ ] Real-time collaboration features
- [ ] Keyboard shortcuts (Ctrl+F for fit, Ctrl+N for new node)
- [ ] Drag-and-drop node creation from palette
- [ ] Edge labels and styling options
- [ ] Mini-map for large graphs

## 📊 Requirements Compliance

See [REQUIREMENTS_CHECKLIST.md](./REQUIREMENTS_CHECKLIST.md) for detailed verification of all requirements.

**Summary**: ✅ All core requirements met (100%) + bonus features implemented

## 🧪 Testing

```bash
# Type checking
npm run typecheck  # ✅ No errors

# Linting
npm run lint       # ✅ No errors

# Build verification
npm run build      # ✅ Builds successfully
```

## 📝 License

MIT

---

**Built with ❤️ using React, TypeScript, and ReactFlow**
