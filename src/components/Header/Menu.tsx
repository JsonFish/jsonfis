'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, FileText, Link as LinkIcon, MessageSquare } from 'lucide-react'

const menuItems = [
  { path: '/', title: '首页', icon: Home },
  { path: '/articles', title: '文章', icon: FileText },
  { path: '/links', title: '友链', icon: LinkIcon },
  { path: '/message', title: '留言板', icon: MessageSquare },
]

export default function Menu() {
  const pathname = usePathname()

  return (
    <div className="flex text-menu">
      {menuItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.path
        
        return (
          <Link
            key={item.path}
            href={item.path}
            className={`
              flex items-center h-full mx-2 cursor-pointer
              hover:text-menuActive hover:font-semibold
              ${isActive ? 'text-menuActive font-semibold' : ''}
            `}
          >
            <Icon className="w-4 mr-1" />
            <span className="text-sm leading-4">{item.title}</span>
          </Link>
        )
      })}
    </div>
  )
}

