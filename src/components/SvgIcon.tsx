'use client'

import React from 'react'

interface SvgIconProps {
  name: string
  width?: string
  height?: string
  className?: string
}

export default function SvgIcon({
  name,
  width = '16px',
  height = '16px',
  className = '',
}: SvgIconProps) {
  return (
    <svg 
      style={{ width, height }} 
      className={className}
    >
      <use xlinkHref={`#icon-${name}`} />
    </svg>
  )
}

