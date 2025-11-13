# Vue vs Next.js 重构差异说明

## 概述

本文档说明从Vue 3 JSX到Next.js重构过程中的主要差异和变化。

## 技术栈对比

| 特性 | Vue 3 JSX | Next.js |
|------|-----------|---------|
| 框架 | Vue 3 | React 19 |
| 路由 | Vue Router | Next.js App Router |
| 状态管理 | Pinia | Zustand |
| UI组件库 | Element Plus | 自定义组件 |
| 样式方案 | SCSS + Tailwind | CSS + Tailwind |
| 构建工具 | Vite | Next.js (Turbopack) |

## 主要变化

### 1. 组件语法

**Vue 3 JSX:**
```tsx
export default defineComponent({
  name: 'Component',
  setup() {
    return () => (
      <div>Content</div>
    )
  }
})
```

**Next.js:**
```tsx
'use client'
export default function Component() {
  return (
    <div>Content</div>
  )
}
```

### 2. 状态管理

**Vue 3 (Pinia):**
```ts
export const useThemeStore = defineStore('theme', {
  state: () => ({
    darkTheme: true
  }),
  actions: {
    toggleTheme() {
      this.darkTheme = !this.darkTheme
    }
  }
})
```

**Next.js (Zustand):**
```ts
export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      darkTheme: true,
      toggleTheme: () => set((state) => ({ darkTheme: !state.darkTheme })),
    }),
    { name: 'theme-storage' }
  )
)
```

### 3. 路由系统

**Vue Router:**
```ts
const routes = [
  {
    path: '/articles',
    component: () => import('@/views/articleList/index')
  }
]
```

**Next.js App Router:**
- 文件系统路由
- `app/articles/page.tsx` 自动映射到 `/articles`
- `app/articles/[id]/page.tsx` 映射到 `/articles/:id`

### 4. 数据获取

**Vue 3:**
```ts
onMounted(async () => {
  const response = await getArticleList(1, 100)
  articleList.value = response.data.articleList
})
```

**Next.js:**
```ts
useEffect(() => {
  articleAPI.getList(1, 100).then((response) => {
    if (response.code === 200) {
      setArticleList(response.data.articleList)
    }
  })
}, [])
```

### 5. 响应式数据

**Vue 3:**
```ts
const count = ref(0)
const double = computed(() => count.value * 2)
```

**React/Next.js:**
```ts
const [count, setCount] = useState(0)
const double = useMemo(() => count * 2, [count])
```

## 移除的功能

### 1. Element Plus组件

原Vue项目使用Element Plus，Next.js版本使用自定义组件和原生HTML元素替代：

- `<el-button>` → `<button>`
- `<el-input>` → `<input>`
- `<el-dialog>` → 自定义模态框
- `<el-avatar>` → `<img>`

### 2. 忽略的组件

根据要求，以下组件未被迁移：
- AI组件 (`src/components/AI/`)
- Chat组件 (`src/components/Chat/`)
- Music组件 (`src/components/Music/`)

### 3. Markdown编辑器

- Vue版本: `md-editor-v3`
- Next.js版本: `react-markdown` + `react-syntax-highlighter`

## 新增功能

### 1. TypeScript严格类型

Next.js版本使用更严格的TypeScript类型定义。

### 2. 服务端渲染(SSR)

Next.js天然支持SSR，可以提升首屏加载速度和SEO。

### 3. 图片优化

可以使用Next.js的`<Image>`组件进行自动图片优化。

## 配置文件变化

### 1. 构建配置

- Vue: `vite.config.ts`
- Next.js: `next.config.ts`

### 2. TypeScript配置

Next.js使用更严格的TypeScript配置。

### 3. 路由配置

Vue需要手动配置路由文件，Next.js使用文件系统路由。

## 样式处理

### 相同点
- 都使用Tailwind CSS
- 都支持CSS变量
- 都支持暗黑模式

### 不同点
- Vue版本使用SCSS模块
- Next.js版本主要使用CSS和Tailwind类名
- 动画实现方式略有不同

## 性能优化

Next.js版本的优化：

1. **自动代码分割**: 每个页面自动分割
2. **动态导入**: Markdown组件使用动态导入
3. **图片优化**: 可选使用Next.js Image组件
4. **字体优化**: Next.js自动优化Web字体

## 部署差异

### Vue 3 (Vite)
```bash
pnpm build  # 生成静态文件到dist/
# 部署dist目录到任何静态服务器
```

### Next.js
```bash
pnpm build  # 生成优化构建
pnpm start  # 启动Node.js服务器
# 或部署到Vercel/Netlify等平台
```

## 迁移建议

如果你需要从Vue版本迁移数据或配置：

1. **API兼容**: 确保后端API响应格式一致
2. **图标资源**: 复制SVG图标文件
3. **图片资源**: 复制静态图片到public目录
4. **环境变量**: 重新配置.env.local
5. **样式主题**: CSS变量保持一致，迁移应该平滑

## 开发体验

### Vue 3优势
- 更灵活的模板语法
- 更直观的响应式系统
- 丰富的UI组件库

### Next.js优势
- 更好的SSR支持
- 自动路由和代码分割
- 更强的TypeScript支持
- 更大的React生态系统

## 总结

两个版本在功能上保持一致，主要差异在于：
- 框架选择（Vue vs React）
- 路由系统（Vue Router vs App Router）
- 状态管理（Pinia vs Zustand）
- 组件库（Element Plus vs 自定义组件）

重构保持了原有的UI设计和用户体验，同时利用了Next.js的现代特性。

