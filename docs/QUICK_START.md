# 快速开始

本指南将帮助你快速运行项目。

## 前置要求

- Node.js 18+
- pnpm 8+

## 安装步骤

### 1. 安装依赖

```bash
cd /Users/Zhuanz1/Desktop/demo/nextjs
pnpm install
```

### 2. 配置API地址

由于项目需要后端API支持，你可以选择以下两种方式之一：

#### 方式一：使用Mock数据（推荐用于快速预览）

创建 `src/lib/mock-api.ts` 文件用于模拟API响应：

```typescript
// 这是一个简单的Mock示例
export const mockBlogInfo = {
  blogName: 'Json',
  blogAvatar: '/image.png',
  githubLink: 'https://github.com',
  giteeLink: 'https://gitee.com',
  juejinLink: 'https://juejin.cn',
  csdnLink: 'https://csdn.net',
  bilibiliLink: 'https://bilibili.com',
}

export const mockArticles = [
  {
    id: 1,
    title: '示例文章',
    description: '这是一篇示例文章',
    content: '# 标题\n\n这是内容',
    createTime: new Date().toISOString(),
    views: 100,
    tags: [{ tagName: 'javascript' }],
  },
]
```

#### 方式二：连接实际后端API

创建 `.env.local` 文件：

```env
NEXT_PUBLIC_API_URL=http://your-backend-url.com/api
```

### 3. 启动开发服务器

```bash
pnpm dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 项目结构

```
nextjs/
├── src/
│   ├── app/              # Next.js 页面
│   │   ├── articles/     # 文章相关页面
│   │   ├── links/        # 友链页面
│   │   ├── message/      # 留言板页面
│   │   ├── layout.tsx    # 根布局
│   │   ├── page.tsx      # 首页
│   │   └── globals.css   # 全局样式
│   ├── components/       # React组件
│   └── lib/             # 工具库
├── public/              # 静态资源
├── docs/                # 文档
└── package.json
```

## 可用脚本

```bash
# 开发模式
pnpm dev

# 构建生产版本
pnpm build

# 启动生产服务器
pnpm start

# 代码检查
pnpm lint

# 代码格式化
pnpm format

# 运行测试
pnpm test
```

## 下一步

- 阅读 [设置指南](./SETUP.md) 了解详细配置
- 阅读 [差异说明](./DIFFERENCES.md) 了解与Vue版本的区别
- 查看 [README](../README.md) 了解项目功能

## 常见问题

### 1. 依赖安装失败

尝试清除缓存后重新安装：

```bash
pnpm store prune
rm -rf node_modules
pnpm install
```

### 2. 端口被占用

修改端口号：

```bash
pnpm dev -p 3001
```

### 3. 图标不显示

确保 `public/sprite.svg` 文件存在，查看浏览器控制台是否有错误。

## 获取帮助

如果遇到问题：

1. 检查 Node.js 和 pnpm 版本
2. 查看浏览器控制台错误
3. 检查 API 连接状态
4. 查看项目文档

## 开发建议

1. 使用 VS Code 编辑器
2. 安装推荐的扩展：
   - ESLint
   - Prettier
   - Tailwind CSS IntelliSense
3. 启用自动格式化
4. 定期运行 `pnpm lint` 检查代码

祝你使用愉快！ 🎉

