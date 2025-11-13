# 安装说明

## 🚀 快速开始

### 1. 安装依赖

```bash
pnpm install
```

这将安装以下主要依赖：

**生产依赖:**
- next@15.4.6
- react@19.1.0
- react-dom@19.1.0
- zustand@^5.0.2 - 状态管理
- lucide-react@^0.546.0 - 图标库
- react-markdown@^9.0.1 - Markdown渲染
- remark-gfm@^4.0.0 - GitHub Flavored Markdown
- react-syntax-highlighter@^15.5.0 - 代码高亮

**开发依赖:**
- typescript@^5
- tailwindcss@^4
- tailwindcss-animate@^1.0.7
- @tailwindcss/typography@^0.5.15
- eslint@^9
- prettier@^3.6.2
- jest@^30.0.5

### 2. 配置环境变量（可选）

如果需要连接后端API，请创建 `.env.local` 文件：

```bash
echo "NEXT_PUBLIC_API_URL=http://your-api-url.com" > .env.local
```

### 3. 启动开发服务器

```bash
pnpm dev
```

服务器将在 http://localhost:3000 启动

## 📦 所需依赖说明

### 核心框架

```json
{
  "next": "15.4.6",        // Next.js框架
  "react": "19.1.0",       // React库
  "react-dom": "19.1.0"    // React DOM
}
```

### 状态管理和工具

```json
{
  "zustand": "^5.0.2"      // 轻量级状态管理
}
```

### UI和图标

```json
{
  "lucide-react": "^0.546.0"  // 图标库
}
```

### Markdown支持

```json
{
  "react-markdown": "^9.0.1",              // Markdown渲染
  "remark-gfm": "^4.0.0",                  // GFM支持
  "react-syntax-highlighter": "^15.5.0",   // 代码高亮
  "@types/react-syntax-highlighter": "^15.5.13"  // 类型定义
}
```

### 样式

```json
{
  "tailwindcss": "^4",                      // Tailwind CSS v4
  "tailwindcss-animate": "^1.0.7",         // 动画插件
  "@tailwindcss/typography": "^0.5.15"     // 排版插件
}
```

## 🔧 安装问题排查

### 问题1: pnpm not found

**解决方案:**

```bash
npm install -g pnpm
```

### 问题2: Node版本过低

**解决方案:**

确保Node.js版本 >= 18

```bash
node -v  # 检查版本
```

如果版本过低，请升级Node.js: https://nodejs.org/

### 问题3: 依赖安装失败

**解决方案:**

清除缓存后重新安装：

```bash
pnpm store prune
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

### 问题4: 端口被占用

**解决方案:**

使用其他端口：

```bash
pnpm dev -p 3001
```

### 问题5: Tailwind样式不生效

**解决方案:**

1. 确保 `tailwind.config.ts` 配置正确
2. 检查 `globals.css` 导入语句
3. 清除Next.js缓存:

```bash
rm -rf .next
pnpm dev
```

## 📝 验证安装

安装完成后，运行以下命令验证：

```bash
# 检查依赖
pnpm list --depth=0

# 检查代码规范
pnpm lint

# 运行测试
pnpm test

# 构建项目
pnpm build
```

## 🎯 下一步

安装完成后，你可以：

1. 阅读 [README.md](./README.md) 了解项目功能
2. 查看 [QUICK_START.md](./docs/QUICK_START.md) 快速开始
3. 参考 [SETUP.md](./docs/SETUP.md) 进行详细配置
4. 浏览 [DIFFERENCES.md](./docs/DIFFERENCES.md) 了解与Vue版本的差异

## 💡 开发建议

### 推荐的VS Code扩展

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next"
  ]
}
```

### VS Code设置

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## 🐛 遇到问题？

1. 查看 [常见问题](./docs/QUICK_START.md#常见问题)
2. 检查 Node.js 和 pnpm 版本
3. 查看浏览器控制台错误
4. 清除缓存后重试

## 📞 获取帮助

如果以上方法都无法解决问题：

1. 查看 Next.js 官方文档: https://nextjs.org/docs
2. 查看 React 官方文档: https://react.dev
3. 检查项目 GitHub Issues

## ✅ 检查清单

安装前确认：

- [ ] Node.js >= 18
- [ ] pnpm >= 8
- [ ] 足够的磁盘空间 (>500MB)
- [ ] 稳定的网络连接

安装后确认：

- [ ] 依赖安装成功
- [ ] 开发服务器正常启动
- [ ] 页面可以正常访问
- [ ] 热更新功能正常
- [ ] 无linter错误

---

祝你使用愉快！🎉

