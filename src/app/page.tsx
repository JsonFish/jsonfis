'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import TypeWriter from '@/components/TypeWriter';
import SvgIcon from '@/components/SvgIcon';
import { blogAPI, BlogInfo } from '@/lib/api';

const linkBgColor: Record<string, string> = {
  github: 'black',
  gitee: 'red',
  juejin: '#3f7ef7',
  csdn: '#e96140',
  bilibili: '#54adde',
};

const blogName = 'Json';

export default function Home() {
  const [blogInfo, setBlogInfo] = useState<BlogInfo | null>(null);

  useEffect(() => {
    const a = {
      value: 1,
      valueOf() {
        return this.value++;
      },
    };
    console.log(a.valueOf());
    console.log(a.valueOf());
    blogAPI
      .getInfo()
      .then(response => {
        if (response.code === 200) {
          setBlogInfo(response.data);
        }
      })
      .catch(console.error);
  }, []);

  const links = blogInfo
    ? [
        { title: 'github', url: blogInfo.githubLink },
        { title: 'gitee', url: blogInfo.giteeLink },
        { title: 'juejin', url: blogInfo.juejinLink },
        { title: 'csdn', url: blogInfo.csdnLink },
        { title: 'bilibili', url: blogInfo.bilibiliLink },
      ]
    : [];

  const toLink = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="w-60 mx-auto flex justify-between">
      <div className="flex pb-20 justify-between items-center w-full px-14">
        <div>
          <p className="text-2xl mb-2">Hi 👋, Welcome To My Blog. ✨</p>
          <p className="text-4xl font-bold mb-2">
            I&apos;m
            <span className="text-cyan-400"> {blogName}</span>.
          </p>
          <TypeWriter
            className="mb-2"
            size="1.5rem"
            timeSpace={1}
            wordPrintTime={0.1}
            typeList={[
              '一名前端开发工程师。',
              'A Front-End Development Engineer.',
            ]}
          />
          <div className="text-2xl mb-4 flex items-center">
            I&apos;m Interested In&ensp;
            <SvgIcon width="24px" height="24px" name="vue" />
            <span className="text-emerald-400">Vue</span>, &ensp;
            <SvgIcon width="24px" height="24px" name="react" />
            <span className="text-cyan-500">React</span> &ensp;And&ensp;
            <SvgIcon width="24px" height="24px" name="nestjs" />
            <span className="text-rose-600">NestJs</span>.
          </div>
          <div>
            <p className="text-sm mb-1">More about me</p>
          </div>
          <div className="flex gap-4 h-8">
            {links.map(item => (
              <div
                key={item.title}
                onClick={() => toLink(item.url)}
                title={item.title}
                className="w-8 h-8 rounded-2xl flex justify-center items-center cursor-pointer"
                style={{ backgroundColor: linkBgColor[item.title] }}
              >
                <SvgIcon name={item.title} width="1.3rem" height="1.3rem" />
              </div>
            ))}
          </div>
        </div>
        <div>
          {blogInfo?.blogAvatar && (
            <Image
              src={blogInfo.blogAvatar}
              alt="Avatar"
              width={224}
              height={224}
              className="w-56 h-56 rounded-full object-cover"
              unoptimized
            />
          )}
        </div>
      </div>
    </div>
  );
}
