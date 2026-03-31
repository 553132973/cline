export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readTime: number;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "React 18 新特性详解",
    summary: "深入探讨 React 18 带来的重大更新，包括并发渲染、自动批处理等特性。",
    content: `
# React 18 新特性详解

React 18 是 React 的一个重要版本，引入了许多令人期待的新特性。

## 并发渲染（Concurrent Rendering）

并发渲染是 React 18 最重大的更新。它允许 React 同时准备多个版本的 UI。

\`\`\`jsx
function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Component />
    </Suspense>
  );
}
\`\`\`

## 自动批处理（Automatic Batching）

React 18 自动对所有状态更新进行批处理，包括在 Promise、setTimeout 和原生事件处理程序中。

## 新的 Root API

\`\`\`jsx
import { createRoot } from 'react-dom/client';
const root = createRoot(document.getElementById('root'));
root.render(<App />);
\`\`\`

## Transitions

使用 startTransition 可以将状态更新标记为非紧急。

\`\`\`jsx
import { startTransition } from 'react';

// 紧急更新
setInputValue(input);

// 非紧急更新
startTransition(() => {
  setSearchQuery(input);
});
\`\`\`
    `,
    category: "React",
    tags: ["React", "前端", "JavaScript"],
    author: "TechBlog",
    date: "2024-03-15",
    readTime: 8,
  },
  {
    id: "2",
    title: "TypeScript 高级类型技巧",
    summary: "学习 TypeScript 中的高级类型操作，提升代码的类型安全性。",
    content: `
# TypeScript 高级类型技巧

TypeScript 提供了强大的类型系统，掌握高级类型技巧可以让我们的代码更加健壮。

## 条件类型

\`\`\`typescript
type IsString<T> = T extends string ? true : false;
\`\`\`

## 映射类型

\`\`\`typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};
\`\`\`

## 模板字面量类型

\`\`\`typescript
type EventName<T extends string> = \`on\${Capitalize<T>}\`;
type ClickEvent = EventName<'click'>; // onClick
\`\`\`

## 工具类型

TypeScript 内置了许多实用的工具类型：
- Partial<T>
- Required<T>
- Pick<T, K>
- Omit<T, K>
    `,
    category: "TypeScript",
    tags: ["TypeScript", "类型系统"],
    author: "TechBlog",
    date: "2024-03-10",
    readTime: 6,
  },
  {
    id: "3",
    title: "Vite 构建优化实践",
    summary: "如何通过配置和优化提升 Vite 项目的构建速度和生产性能。",
    content: `
# Vite 构建优化实践

Vite 作为新一代前端构建工具，以其快速的开发体验著称。但在生产构建时，我们仍需要进行一些优化。

## 代码分割

\`\`\`typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
});
\`\`\`

## 压缩优化

使用 terser 或 esbuild 进行代码压缩。

## 预加载指令

利用 Vite 的预加载指令优化资源加载。
    `,
    category: "构建工具",
    tags: ["Vite", "构建优化", "前端工程化"],
    author: "TechBlog",
    date: "2024-03-05",
    readTime: 5,
  },
  {
    id: "4",
    title: "CSS 现代布局技术",
    summary: "探索 CSS Grid 和 Flexbox 的现代网页布局方案。",
    content: `
# CSS 现代布局技术

现代 CSS 提供了强大的布局能力，让我们能够用更少的代码实现复杂的布局。

## CSS Grid

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}
\`\`\`

## Flexbox 技巧

\`\`\`css
.center {
  display: flex;
  align-items: center;
  justify-content: center;
}
\`\`\`

## 容器查询

\`\`\`css
@container (min-width: 400px) {
  .card {
    flex-direction: row;
  }
}
\`\`\`
    `,
    category: "CSS",
    tags: ["CSS", "Grid", "Flexbox", "布局"],
    author: "TechBlog",
    date: "2024-02-28",
    readTime: 7,
  },
  {
    id: "5",
    title: "Node.js 性能调优指南",
    summary: "从内存管理到事件循环，全面优化 Node.js 应用性能。",
    content: `
# Node.js 性能调优指南

Node.js 的性能优化涉及多个方面，包括内存管理、事件循环、I/O 操作等。

## 内存管理

使用 --max-old-space-size 调整内存限制。

## 事件循环

理解事件循环的六个阶段。

## 集群模式

\`\`\`javascript
import cluster from 'node:cluster';
import { availableParallelism } from 'node:os';

if (cluster.isPrimary) {
  for (let i = 0; i < availableParallelism(); i++) {
    cluster.fork();
  }
}
\`\`\`
    `,
    category: "Node.js",
    tags: ["Node.js", "性能优化", "后端"],
    author: "TechBlog",
    date: "2024-02-20",
    readTime: 10,
  },
];

export const categories = [
  { name: "React", count: 12 },
  { name: "TypeScript", count: 8 },
  { name: "CSS", count: 6 },
  { name: "Node.js", count: 5 },
  { name: "构建工具", count: 4 },
  { name: "其他", count: 3 },
];