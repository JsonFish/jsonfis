'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Send } from 'lucide-react';
import { messageAPI, MessageInfo } from '@/lib/api';
import { useUserStore } from '@/lib/store';

export default function MessagePage() {
  const [messages, setMessages] = useState<MessageInfo[]>([]);
  const [total, setTotal] = useState(0);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const { username, avatar } = useUserStore();

  useEffect(() => {
    messageAPI
      .getList()
      .then(response => {
        if (response.code === 200) {
          setMessages(response.data.messageList);
          setTotal(response.data.total);
        }
      })
      .catch(console.error);
  }, []);

  const handleSend = async () => {
    if (!username) {
      alert('登陆后才能留言哦!');
      setText('');
      return;
    }

    if (text.length < 1) {
      alert('请输入留言内容');
      return;
    }

    setLoading(true);
    try {
      const response = await messageAPI.add({ text });
      if (response.code === 200) {
        alert('留言成功');
        // 添加新留言到列表
        const newMessage: MessageInfo = {
          text,
          avatar,
          username,
          createTime: new Date().toISOString(),
        };
        setMessages([newMessage, ...messages]);
        setText('');
        setTotal(total + 1);
      } else {
        alert(response.message);
      }
    } catch (error) {
      console.error(error);
      alert('留言失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      {/* 弹幕区域 */}
      <div className="h-30 relative overflow-hidden">
        {messages.slice(0, 10).map((msg, index) => (
          <div
            key={index}
            className="absolute animate-scroll text-menuActive text-base whitespace-nowrap"
            style={{
              top: `${(index % 10) * 10}%`,
              animationDelay: `${index * 0.5}s`,
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div>
        <div className="w-45 mx-auto flex">
          <div>
            <p className="text-3xl">Message</p>
            <p className="text-xs">
              {total} message | {1023} views
            </p>
          </div>
          <div className="my-auto ml-32">
            <div className="flex w-72">
              <input
                type="text"
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="说点什么吧"
                className="flex-1 px-3 py-2 border rounded-l dark:bg-gray-700"
                onKeyPress={e => e.key === 'Enter' && handleSend()}
              />
              <button
                onClick={handleSend}
                disabled={loading}
                className="px-4 py-2 bg-loginBtnBg text-loginBtnText rounded-r hover:bg-loginBtnHover flex items-center"
              >
                <Send size={16} className="mr-1" />
                发送
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto my-0 w-65">
          {messages.map((item, index) => (
            <div
              key={index}
              className="py-3 w-full max-w-2xl mx-auto border-b border-dashed border-gray-600"
            >
              <div className="flex items-start">
                <Image
                  className="w-14 h-14 rounded-full"
                  src={item.avatar}
                  alt="User Avatar"
                  width={56}
                  height={56}
                  unoptimized
                />
                <div className="ml-4 flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center">
                        <span className="font-bold text-base mr-4">
                          {item.username}
                        </span>
                        {item.browserName && (
                          <span className="bg-gray-600 opacity-40 px-1 rounded-sm text-10 mr-4 text-white">
                            {item.browserName +
                              ' ' +
                              item.browserVersion?.slice(0, 5)}
                          </span>
                        )}
                        {item.osName && (
                          <span className="bg-gray-600 opacity-40 px-1 rounded-sm text-10 text-white">
                            {item.osName + ' ' + item.osVersion}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="my-1 text-sm">{item.text}</div>
                  <div className="text-10">
                    {item.ipAddress && item.ipAddress !== '-' && (
                      <span className="bg-gray-600 opacity-40 px-1 py-0.5 rounded-sm mr-4 text-white">
                        {item.ipAddress}
                      </span>
                    )}
                    <span>{item.createTime}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(100vw);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-scroll {
          animation: scroll 15s linear infinite;
        }
      `}</style>
    </div>
  );
}
