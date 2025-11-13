'use client'

import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Eye } from 'lucide-react'
import { articleAPI, ArticleInfo } from '@/lib/api'
import dynamic from 'next/dynamic'

// 动态导入 Markdown 预览组件
const MDPreview = dynamic(
  () => import('@/components/MDPreview'),
  { ssr: false }
)

export default function ArticlePage() {
  const params = useParams()
  const [article, setArticle] = useState<ArticleInfo | null>(null)

  useEffect(() => {
    const id = Number(params.id)
    if (id) {
      articleAPI.getInfo(id).then((response) => {
        if (response.code === 200) {
          setArticle(response.data)
        }
      }).catch(console.error)
    }
  }, [params.id])

  if (!article) {
    return (
      <div className="w-65 mx-auto text-center py-20">
        <p className="text-xl">加载中...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="mt-20">
        <p className="text-center text-2xl">{article.title}</p>
        <div className="flex justify-center">
          <div className="flex items-center mr-4">
            <Eye size={14} className="mr-1" />
            <span>{article.views}</span>
          </div>
          <span className="mr-4">{article.categoryName || '前端'}</span>
          {article.tags?.map((tag, index) => (
            <span key={index} className="mr-1">
              {'# ' + tag.tagName}
            </span>
          ))}
        </div>
      </div>
      <div className="my-0 mx-auto w-65 min-h-screen">
        <MDPreview content={article.content} />
      </div>
    </div>
  )
}

