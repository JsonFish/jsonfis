# 项目设置指南

## 依赖安装

首先安装项目依赖：

```bash
pnpm install
```

## 环境变量配置

创建 `.env.local` 文件并配置API地址：

```bash
cp .env.local.example .env.local
```

编辑 `.env.local` 文件，设置你的API基础URL：

```env
NEXT_PUBLIC_API_URL=http://your-api-url.com
```

## SVG图标设置

项目使用SVG sprite来管理图标。你需要：

### 1. 准备图标文件

将以下SVG图标文件放置在 `public/icons/` 目录：

- `logo.svg` - 网站Logo
- `vue.svg` - Vue图标
- `react.svg` - React图标
- `nestjs.svg` - NestJS图标
- `github.svg` - GitHub图标
- `gitee.svg` - Gitee图标
- `juejin.svg` - 掘金图标
- `csdn.svg` - CSDN图标
- `bilibili.svg` - Bilibili图标

### 2. 创建SVG sprite

在 `public/` 目录创建 `sprite.svg` 文件：

```html
<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">
  <defs>
    <!-- 添加你的图标定义 -->
    <symbol id="icon-logo" viewBox="0 0 24 24">
      <!-- Logo SVG path -->
    </symbol>
    <symbol id="icon-vue" viewBox="0 0 24 24">
      <!-- Vue SVG path -->
    </symbol>
    <!-- 其他图标... -->
  </defs>
</svg>
```

### 3. 在HTML中引入sprite

在 `src/app/layout.tsx` 中添加：

```tsx
<body>
  <object data="/sprite.svg" type="image/svg+xml" style={{display: 'none'}} />
  {/* 其他内容 */}
</body>
```

## API接口说明

项目需要以下API接口：

### 1. 获取博客信息
```
GET /info
Response: {
  code: 200,
  data: {
    blogName: string,
    blogAvatar: string,
    githubLink: string,
    giteeLink: string,
    juejinLink: string,
    csdnLink: string,
    bilibiliLink: string
  }
}
```

### 2. 获取文章列表
```
GET /article?page=1&pageSize=100
Response: {
  code: 200,
  data: {
    articleList: ArticleInfo[],
    total: number
  }
}
```

### 3. 获取文章详情
```
GET /article?id=1
Response: {
  code: 200,
  data: ArticleInfo
}
```

### 4. 获取友链列表
```
GET /link
Response: {
  code: 200,
  data: {
    linkList: LinkInfo[],
    total: number
  }
}
```

### 5. 申请友链
```
POST /link
Body: {
  avatar: string,
  name: string,
  description: string,
  link: string
}
```

### 6. 获取留言列表
```
GET /message
Response: {
  code: 200,
  data: {
    messageList: MessageInfo[],
    total: number
  }
}
```

### 7. 添加留言
```
POST /message
Body: {
  text: string
}
```

## 启动开发服务器

```bash
pnpm dev
```

访问 http://localhost:3000

## 构建生产版本

```bash
pnpm build
pnpm start
```

## 常见问题

### 1. SVG图标不显示

确保你已经：
- 创建了 `public/sprite.svg` 文件
- 在layout.tsx中引入了sprite
- 图标ID格式正确（`icon-名称`）

### 2. API请求失败

检查：
- `.env.local` 文件是否正确配置
- API服务是否正常运行
- API URL是否正确

### 3. 样式不生效

尝试：
```bash
# 清除Next.js缓存
rm -rf .next
pnpm dev
```

## 开发工具

- **格式化代码**: `pnpm format`
- **检查代码规范**: `pnpm lint`
- **修复代码规范**: `pnpm lint:fix`
- **运行测试**: `pnpm test`

