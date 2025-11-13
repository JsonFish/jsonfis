'use client'

import React, { useEffect } from 'react'
import Image from 'next/image'
import { Moon, Sun, User } from 'lucide-react'
import { useThemeStore, useUserStore } from '@/lib/store'

export default function ThemeToggle() {
  const { darkTheme, toggleTheme } = useThemeStore()
  const { avatar, logOut } = useUserStore()

  useEffect(() => {
    // 初始化主题
    if (darkTheme) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkTheme])

  const handleThemeChange = (e: React.MouseEvent) => {
    const { clientX, clientY } = e

    // 使用 View Transition API（如果支持）
    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const transition = (document as any).startViewTransition(() => {
        toggleTheme()
        document.documentElement.classList.toggle('dark')
      })

      transition.ready.then(() => {
        const radius = Math.hypot(
          Math.max(clientX, window.innerWidth - clientX),
          Math.max(clientY, window.innerHeight - clientY)
        )
        
        const clipPath = [
          `circle(0% at ${clientX}px ${clientY}px)`,
          `circle(${radius}px at ${clientX}px ${clientY}px)`,
        ]
        
        const isDark = document.documentElement.classList.contains('dark')
        
        document.documentElement.animate(
          {
            clipPath: isDark ? clipPath.reverse() : clipPath,
          },
          {
            duration: 600,
            pseudoElement: isDark
              ? '::view-transition-old(root)'
              : '::view-transition-new(root)',
          }
        )
      })
    } else {
      toggleTheme()
      document.documentElement.classList.toggle('dark')
    }
  }

  return (
    <div className="flex justify-center items-center ml-5">
      <div className="h-8 w-px bg-gray-300 dark:bg-gray-700 mr-7" />
      
      {!avatar ? (
        <div
          title="登录"
          className="w-7 h-7 flex justify-center items-center rounded-lg border hover:cursor-pointer hover:bg-btnHover"
        >
          <User size={18} />
        </div>
      ) : (
        <div className="relative group">
          <Image
            src={avatar}
            alt="avatar"
            width={28}
            height={28}
            className="w-7 h-7 rounded-full cursor-pointer"
            unoptimized
          />
          <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-md shadow-lg hidden group-hover:block">
            <button
              onClick={logOut}
              className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              退出登录
            </button>
          </div>
        </div>
      )}
      
      <div
        className="w-7 h-7 ml-3 flex rounded-lg justify-center items-center border hover:cursor-pointer hover:bg-btnHover"
        onClick={handleThemeChange}
      >
        {darkTheme ? <Moon size={18} /> : <Sun size={18} />}
      </div>
    </div>
  )
}

