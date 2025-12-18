import React from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import type { GraphNodeData } from '../../types'

export const CustomNode: React.FC<NodeProps<GraphNodeData>> = ({ data }) => {
  const healthColor = 
    data.health === 'Healthy' ? 'bg-green-500' : 
    data.health === 'Degraded' ? 'bg-yellow-500' : 
    'bg-red-500'

  return (
    <div className="px-4 py-3 shadow-md rounded-md bg-white border-2 border-gray-200 min-w-[150px]">
      <Handle type="target" position={Position.Top} className="w-2 h-2" />
      
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${healthColor}`} />
        <div className="font-medium text-sm">{data.name}</div>
      </div>
      
      {data.description && (
        <div className="text-xs text-gray-500 mt-1">{data.description}</div>
      )}
      
      <Handle type="source" position={Position.Bottom} className="w-2 h-2" />
    </div>
  )
}
