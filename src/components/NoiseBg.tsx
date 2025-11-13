'use client'

import React from 'react'

export default function NoiseBg({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <div className="noise w-screen h-screen" />
    </div>
  )
}

