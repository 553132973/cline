# TechBlog - 技术博客脚手架

一个基于 Vite + React + TypeScript 的技术博客脚手架项目。

## 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **React Router 6** - 路由管理
- **CSS Variables** - 样式变量

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
tech-blog/
├── src/
│   ├── components/       # 组件
│   │   ├── Header.tsx    # 头部导航
│   │   ├── Footer.tsx    # 底部信息
│   │   ├── Sidebar.tsx   # 侧边栏
│   │   └── Layout.tsx    # 布局组件
│   ├── pages/            # 页面
│   │   ├── Home.tsx      # 首页（文章列表）
│   │   ├── Article.tsx   # 文章详情
│   │   ├── Category.tsx  # 分类页面
│   │   └── About.tsx     # 关于页面
│   ├── data/             # 数据
│   │   └── articles.ts   # 文章数据
│   ├── App.tsx           # 应用入口
│   ├── main.tsx          # 渲染入口
│   └── index.css         # 全局样式
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## 功能特性

- ✅ 响应式设计，支持移动端
- ✅ 文章列表与详情展示
- ✅ 分类浏览功能
- ✅ 标签云展示
- ✅ 路由导航
- ✅ 代码高亮样式
- ✅ 自定义 CSS 变量主题

## 自定义配置

### 修改主题色

编辑 `src/index.css` 中的 CSS 变量：

```css
:root {
  --primary-color: #2563eb;
  --primary-hover: #1d4ed8;
  --text-color: #1f2937;
  /* ... */
}
```

### 添加文章

编辑 `src/data/articles.ts` 文件，添加新的文章数据：

```typescript
export const articles: Article[] = [
  {
    id: "6",
    title: "你的文章标题",
    summary: "文章摘要",
    content: "文章内容（支持 Markdown 语法）",
    category: "分类名称",
    tags: ["标签1", "标签2"],
    author: "作者",
    date: "2024-03-20",
    readTime: 5,
  },
];
```

## License

MIT