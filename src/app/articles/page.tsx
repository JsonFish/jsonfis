'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Eye } from 'lucide-react'
import { articleAPI, ArticleInfo } from '@/lib/api'
import SvgIcon from '@/components/SvgIcon'

export default function ArticlesPage() {
  const [articleList, setArticleList] = useState<ArticleInfo[]>([])
  const [total, setTotal] = useState(0)
  const [views, setViews] = useState(0)

  useEffect(() => {
    articleAPI.getList(1, 100).then((response) => {
      if (response.code === 200) {
        setArticleList(response.data.articleList)
        setTotal(response.data.total)
        const totalViews = response.data.articleList.reduce(
          (sum, item) => sum + (item.views || 0),
          0
        )
        setViews(totalViews)
      }
    }).catch(console.error)
  }, [])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const year = date.getFullYear()
    return `${month}/${day}/${year}`
  }

  return (
    <div className="w-70 mx-auto">
      <div className="w-full h-20 ml-8">
        <p className="text-3xl">Articles</p>
        <p className="text-xs">{total} articles | {views} views</p>
      </div>
      {articleList.map((item, index) => (
        <div
          key={item.id}
          className={`
            an${index + 1} w-33 flex px-4 mx-4 mb-16 float-left
            hover:bg-articleCard rounded overflow-hidden
            opacity-0 translate-x-1/4
          `}
        >
          <div className="w-full py-2">
            <Link href={`/articles/${item.id}`}>
              <span className="text-xl font-bold line-clamp-1 cursor-pointer hover:text-cyan-500">
                {item.title}
              </span>
            </Link>
            <Link href={`/articles/${item.id}`}>
              <div className="mt-2 h-12 cursor-pointer">
                <p className="line-clamp-2">{item.description}</p>
              </div>
            </Link>
            <div className="flex justify-between">
              <div className="flex cursor-pointer">
                <div className="flex items-center mr-2">
                  <Eye size={14} className="mr-1" />
                  <span className="text-xs">{item.views}</span>
                </div>
                <div className="flex items-center">
                  {item.tags?.map((tag, tagIndex) => (
                    <div
                      key={tagIndex}
                      className="flex items-center"
                      style={{ lineHeight: '12px' }}
                    >
                      <SvgIcon
                        className="mr-1"
                        name={tag.tagName}
                        width="14px"
                        height="14px"
                      />
                      <span className="text-xs mr-1">{tag.tagName}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-xs">{formatDate(item.createTime)}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

