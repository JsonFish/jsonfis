'use client'

import React, { useEffect, useRef, useState } from 'react'

interface TypeWriterProps {
  typeList: string[]
  size?: string
  color?: string
  timeSpace?: number
  wordPrintTime?: number
  className?: string
}

export default function TypeWriter({
  typeList,
  size = '1rem',
  color = '',
  timeSpace = 0.8,
  wordPrintTime = 0.1,
  className = '',
}: TypeWriterProps) {
  const [text, setText] = useState('')
  const loopIndexRef = useRef(0)

  useEffect(() => {
    if (typeList.length === 0) return

    const currentText = typeList[loopIndexRef.current]
    let textIndex = 0
    setText('')

    const typeInterval = setInterval(() => {
      setText(currentText.slice(0, textIndex + 1))
      
      if (textIndex < currentText.length - 1) {
        textIndex++
      } else {
        clearInterval(typeInterval)
        setTimeout(() => {
          loopIndexRef.current = (loopIndexRef.current + 1) % typeList.length
          // 触发重新渲染
          setText('')
        }, timeSpace * 1000)
      }
    }, wordPrintTime * 1000)

    return () => clearInterval(typeInterval)
  }, [typeList, timeSpace, wordPrintTime, text])

  return (
    <div className={`flex items-center ${className}`}>
      <span style={{ fontSize: size, color: color || 'inherit' }}>
        {text}
      </span>
      <span className="typewriter-cursor ml-1" style={{ fontSize: size }}>
        |
      </span>
    </div>
  )
}

