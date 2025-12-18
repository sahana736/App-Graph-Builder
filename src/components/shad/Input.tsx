import React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement>

export const ShadInput: React.FC<Props> = ({ className = '', ...rest }) => {
  return <input {...rest} className={`px-2 py-1 border rounded ${className}`} />
}
