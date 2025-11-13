// API基础配置
const API_BASE_URL: string =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

interface BasicResponse<T> {
  code: number;
  data: T;
  message: string;
}

// 文章相关类型
export interface ArticleInfo {
  content: string;
  description: string;
  title: string;
  createTime: string;
  id: number;
  isTop: number;
  views: number;
  status: number;
  tagIds: string;
  tags?: Tag[];
  updateTime?: string;
  categoryName?: string;
}

export interface Tag {
  tagName: string;
}

export interface ArticleList {
  articleList: ArticleInfo[];
  total: number;
}

// 友链相关类型
export interface LinkInfo {
  id?: number;
  avatar: string;
  name: string;
  description: string;
  link: string;
}

export interface LinkList {
  linkList: LinkInfo[];
  total: number;
}

// 留言相关类型
export interface MessageInfo {
  id?: number;
  text: string;
  avatar: string;
  username: string;
  createTime?: string;
  browserName?: string;
  browserVersion?: string;
  osName?: string;
  osVersion?: string;
  ipAddress?: string;
}

export interface MessageList {
  messageList: MessageInfo[];
  total: number;
}

// 博客信息类型
export interface BlogInfo {
  blogName: string;
  blogAvatar: string;
  githubLink: string;
  giteeLink: string;
  juejinLink: string;
  csdnLink: string;
  bilibiliLink: string;
}

// 通用fetch函数
async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit
): Promise<BasicResponse<T>> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  return response.json();
}

// 文章API
export const articleAPI = {
  getList: async (
    page: number,
    pageSize: number
  ): Promise<BasicResponse<ArticleList>> => {
    return fetchAPI<ArticleList>(`/article?page=${page}&pageSize=${pageSize}`);
  },
  getInfo: async (id: number): Promise<BasicResponse<ArticleInfo>> => {
    return fetchAPI<ArticleInfo>(`/article?id=${id}`);
  },
};

// 友链API
export const linkAPI = {
  getList: async (): Promise<BasicResponse<LinkList>> => {
    return fetchAPI<LinkList>('/link');
  },
  apply: async (data: LinkInfo): Promise<BasicResponse<LinkInfo>> => {
    return fetchAPI<LinkInfo>('/link', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// 留言API
export const messageAPI = {
  getList: async (): Promise<BasicResponse<MessageList>> => {
    return fetchAPI<MessageList>('/message');
  },
  add: async (data: {
    text: string;
  }): Promise<
    BasicResponse<{ id: number; text: string; createdAt: string }>
  > => {
    return fetchAPI<{ id: number; text: string; createdAt: string }>(
      '/message',
      {
        method: 'POST',
        body: JSON.stringify(data),
      }
    );
  },
};

// 博客信息API
export const blogAPI = {
  getInfo: async (): Promise<BasicResponse<BlogInfo>> => {
    return fetchAPI<BlogInfo>('/info');
  },
};
