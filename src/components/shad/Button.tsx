import React from 'react'

export const ShadButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className = '', ...rest }) => {
  return (
    <button {...rest} className={`inline-flex items-center px-3 py-1.5 rounded-md bg-sky-600 text-white hover:opacity-95 ${className}`}>
      {children}
    </button>
  )
}
