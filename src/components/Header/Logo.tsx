'use client'

import React from 'react'
import Link from 'next/link'
import SvgIcon from '../SvgIcon'

const blogName = 'Json'

export default function Logo() {
  return (
    <Link href="/" className="flex justify-center items-center cursor-pointer">
      <SvgIcon
        name="logo"
        width="1.8rem"
        height="1.8rem"
        className="mr-1 text-white"
      />
      <span className="text-xl font-semibold text-sky-500">{blogName}</span>
    </Link>
  )
}

