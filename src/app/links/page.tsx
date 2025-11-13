'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { linkAPI, LinkInfo } from '@/lib/api';
import { useUserStore } from '@/lib/store';

export default function LinksPage() {
  const [linkList, setLinkList] = useState<LinkInfo[]>([]);
  const [total, setTotal] = useState(0);
  const [showDialog, setShowDialog] = useState(false);
  const [formData, setFormData] = useState({
    avatar: '',
    name: '',
    description: '',
    link: '',
  });
  const { username, avatar } = useUserStore();

  useEffect(() => {
    linkAPI
      .getList()
      .then(response => {
        if (response.code === 200) {
          setLinkList(response.data.linkList);
          setTotal(response.data.total);
        }
      })
      .catch(console.error);
  }, []);

  const toLink = (url: string) => {
    window.open(url, '_blank');
  };

  const handleApply = () => {
    if (!username || !avatar) {
      alert('请先登录哦！');
      return;
    }
    setShowDialog(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.avatar ||
      !formData.name ||
      !formData.description ||
      !formData.link
    ) {
      alert('请填写完整信息');
      return;
    }

    const urlRegex = /^http(s)?:\/\//;
    if (!urlRegex.test(formData.link)) {
      alert('请输入以http或https开头的网站地址');
      return;
    }

    try {
      const response = await linkAPI.apply(formData);
      if (response.code === 200) {
        alert('申请成功！');
        setShowDialog(false);
        setFormData({ avatar: '', name: '', description: '', link: '' });
      } else {
        alert(response.message);
      }
    } catch (error) {
      console.error(error);
      alert('申请失败，请稍后重试');
    }
  };

  return (
    <div>
      <div className="mx-auto my-0 w-65">
        <div className="w-full h-20 ml-4">
          <p className="text-3xl">Links</p>
          <p className="text-xs">{total} links</p>
        </div>
        <div className="text-center my-5">
          <button
            onClick={handleApply}
            className="px-4 py-2 bg-loginBtnBg text-loginBtnText rounded hover:bg-loginBtnHover"
          >
            apply
          </button>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {linkList.map((item, index) => (
            <div
              key={item.id}
              className={`
                an${index + 1} flex justify-between border border-solid
                border-slate-400 h-20 rounded-2xl p-2 opacity-0
                translate-x-1/4 cursor-pointer hover:bg-articleCard
              `}
              onClick={() => toLink(item.link)}
            >
              <div className="w-20 h-full flex justify-center items-center">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  width={64}
                  height={64}
                  className="w-16 h-16 object-cover rounded transition-transform hover:scale-110"
                  unoptimized
                />
              </div>
              <div className="flex-1 ml-2">
                <p className="mt-3 text-base font-bold line-clamp-1">
                  {item.name}
                </p>
                <p className="text-xs line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-96">
            <h2 className="text-xl text-center mb-4">友链申请</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm mb-2">网站头像URL</label>
                <input
                  type="text"
                  value={formData.avatar}
                  onChange={e =>
                    setFormData({ ...formData, avatar: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded dark:bg-gray-700"
                  placeholder="请输入头像URL"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm mb-2">网站名称</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded dark:bg-gray-700"
                  placeholder="请输入网站名称"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm mb-2">网站描述</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={e =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded dark:bg-gray-700"
                  placeholder="描述一下你的网站"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm mb-2">网站地址</label>
                <input
                  type="text"
                  value={formData.link}
                  onChange={e =>
                    setFormData({ ...formData, link: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded dark:bg-gray-700"
                  placeholder="必须以'http'或'https'开头"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowDialog(false)}
                  className="px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-loginBtnBg text-loginBtnText rounded hover:bg-loginBtnHover"
                >
                  申请
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
