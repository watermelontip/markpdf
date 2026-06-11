# MarkPDF - 产品设计文档

## 产品定位

**一句话**: 在线 Markdown 转 PDF 工具，实时预览，多种主题

MarkPDF 是一个 Web 端的 Markdown 转 PDF 工具，帮助开发者：
- 在浏览器中直接将 Markdown 转换为 PDF
- 实时预览转换效果
- 选择多种内置主题
- 自定义 CSS 样式
- 一键导出 PDF 文件

## 目标用户

1. 开发者（技术文档 PDF 化）
2. 学生（论文、报告 PDF 输出）
3. 写作者（文章 PDF 分享）

## 核心功能（≤5）

| # | 功能 | 描述 | 参考来源 |
|---|------|------|----------|
| 1 | Markdown 编辑 | 左侧 Markdown 编辑器 | marked |
| 2 | 实时预览 | 右侧实时 PDF 预览 | 自研 |
| 3 | 主题选择 | 内置多种 PDF 主题 | 自研 |
| 4 | CSS 自定义 | 支持自定义 CSS 样式 | md-to-pdf |
| 5 | 导出 PDF | 一键导出 PDF 文件 | html2pdf.js |

## 页面结构

1. **编辑区** — Markdown 编辑器
2. **预览区** — PDF 预览
3. **工具栏** — 主题选择、导出按钮

## UI 设计方向

- **主题**: 深色为主，支持浅色切换
- **配色**: 青色系 (#06B6D4) + 紫色点缀 (#8B5CF6)
- **布局**: 左右分栏（编辑 | 预览）
- **参考**: VS Code 的代码编辑器风格
- **动效**: 实时更新时平滑过渡

## 技术架构

```
MarkPDF/
├── src/
│   ├── components/
│   │   ├── MarkdownEditor.tsx   # Markdown 编辑器
│   │   ├── PdfPreview.tsx       # PDF 预览
│   │   ├── Toolbar.tsx          # 工具栏
│   │   ├── Header.tsx           # 页头
│   │   └── ThemeToggle.tsx      # 主题切换
│   ├── lib/
│   │   ├── markdown.ts          # Markdown 解析
│   │   └── themes.ts            # PDF 主题
│   ├── hooks/
│   │   └── useTheme.ts          # 主题 hook
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

## 竞品对比表

| 特性 | MarkPDF (我们) | markdown-pdf | Pandoc |
|------|----------------|--------------|--------|
| Web UI | ✅ | ❌ CLI | ❌ CLI |
| 实时预览 | ✅ | ❌ | ❌ |
| 多种主题 | ✅ | 部分 | 部分 |
| CSS 自定义 | ✅ | ✅ | 部分 |
| 导出 PDF | ✅ | ✅ | ✅ |
| 深浅色 | ✅ | N/A | N/A |
| 纯前端 | ✅ | ❌ | ❌ |
