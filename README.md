## 技术栈

- **Next.js 15.4** - React框架
- **React 19** - UI库
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架
- **Zustand** - 状态管理
- **Lucide React** - 图标库
- **React Markdown** - Markdown渲染

## 功能特性

- ✨ 现代化的UI设计
- 🌓 支持暗黑模式切换（带动画效果）
- 📝 文章列表和详情展示
- 🔗 友链管理
- 💬 留言板功能
- 📱 响应式设计
- 🎨 打字机效果
- 🎯 动画效果

## 开始使用

### 安装依赖

```bash
pnpm install
```

### 配置环境变量

复制 `.env.example` 为 `.env.local` 并配置API地址：

```bash
cp .env.example .env.local
```

### 运行开发服务器

```bash
pnpm dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看结果。

### 构建生产版本

```bash
pnpm build
pnpm start
```

## 项目结构

```
src/
├── app/                    # Next.js App Router页面
│   ├── articles/          # 文章页面
│   ├── links/             # 友链页面
│   ├── message/           # 留言板页面
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   └── globals.css        # 全局样式
├── components/            # React组件
│   ├── Header/           # 头部组件
│   ├── Footer.tsx        # 底部组件
│   ├── TypeWriter.tsx    # 打字机组件
│   ├── SvgIcon.tsx       # SVG图标组件
│   ├── NoiseBg.tsx       # 噪点背景组件
│   └── MDPreview.tsx     # Markdown预览组件
└── lib/                   # 工具库
    ├── store.ts          # Zustand状态管理
    └── api.ts            # API接口

```

## 页面说明

- **首页 (/)**: 个人介绍和技术栈展示
- **文章列表 (/articles)**: 展示所有文章
- **文章详情 (/articles/[id])**: 文章详细内容
- **友链 (/links)**: 友情链接展示和申请
- **留言板 (/message)**: 访客留言功能

## 已忽略组件

以下组件在重构时已被忽略：
- AI组件
- Chat组件
- Music组件

## 开发说明

- 使用 `pnpm lint` 检查代码规范
- 使用 `pnpm format` 格式化代码
- 使用 `pnpm test` 运行测试

## License

MIT
