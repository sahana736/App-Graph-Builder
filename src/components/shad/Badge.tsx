import React from 'react'

interface Props {
  children: React.ReactNode
  variant?: 'green' | 'yellow' | 'red'
}

export const Badge: React.FC<Props> = ({ children, variant = 'green' }) => {
  const classes = variant === 'green' ? 'bg-green-100 text-green-800' : variant === 'yellow' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
  return <div className={`px-2 py-0.5 rounded-full text-xs ${classes}`}>{children}</div>
}
