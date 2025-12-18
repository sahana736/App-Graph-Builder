import React from 'react'

interface Props {
  value: number
  onChange: (v: number) => void
}

export const ShadSlider: React.FC<Props> = ({ value, onChange }) => {
  return (
    <input
      type="range"
      min={0}
      max={100}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full"
    />
  )
}
