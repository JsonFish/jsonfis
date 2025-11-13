'use client'

import React from 'react'
import Logo from './Logo'
import Menu from './Menu'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <div className="fixed left-0 top-0 z-10 h-16 w-full flex justify-between backdrop-blur-sm">
      <div className="w-75 my-0 mx-auto flex justify-between">
        <Logo />
        <div className="flex justify-between">
          <Menu />
          <ThemeToggle />
        </div>
      </div>
    </div>
  )
}

