import React from 'react';
import Image from 'next/image';

export default function Footer() {
  return (
    <div className="w-full bg-footer flex flex-col justify-center items-center">
      <div className="text-zinc-500 w-96 flex justify-evenly my-2">
        <span className="text-xs">&copy; 小余的个人博客</span>
        <a
          href="https://beian.miit.gov.cn"
          className="text-xs hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          豫IP备2024057248号
        </a>
      </div>
      <div className="w-96 flex justify-evenly mb-2">
        <a
          href="https://www.aliyun.com/?spm=5176.28055625.J_3207526240.1.6a27154aw7v5VK"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="https://img.shields.io/badge/%E9%98%BF%E9%87%8C%E4%BA%91-%E8%BD%BB%E9%87%8F%E6%9C%8D%E5%8A%A1%E5%99%A8-orange"
            alt="阿里云"
            width={120}
            height={20}
            unoptimized
          />
        </a>
        <a
          href="https://imzbf.github.io/md-editor-v3/zh-CN"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="https://img.shields.io/badge/MdEditorV3-MD%E7%BC%96%E8%BE%91%E5%99%A8-159957"
            alt="MD编辑器"
            width={120}
            height={20}
            unoptimized
          />
        </a>
        <a
          href="https://www.qiniu.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="https://img.shields.io/badge/%E4%B8%83%E7%89%9B%E4%BA%91-%E5%AF%B9%E8%B1%A1%E5%AD%98%E5%82%A8-07beff"
            alt="七牛云"
            width={120}
            height={20}
            unoptimized
          />
        </a>
      </div>
    </div>
  );
}
