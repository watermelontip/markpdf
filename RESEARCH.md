# MarkPDF - 开源调研报告

> 调研时间: 2026-06-11

## 核心需求

开发者经常需要将 Markdown 文档转换为 PDF：
- 技术文档需要 PDF 格式分享
- 简历、报告需要 PDF 输出
- 学术论文需要 PDF 格式

## 需求证据

1. **npm trends** — `markdown-pdf` 每周 100K+ 下载
2. **Stack Overflow** — "Markdown to PDF" 相关问题 5,000+
3. **GitHub** — md-to-pdf (6K+ stars)

## 竞品分析

### 1. markdown-pdf (npm)
- **优势**: Node.js 库，功能完整
- **不足**: CLI 为主，无 web UI

### 2. md-to-pdf (GitHub 6K+ stars)
- **优势**: 支持 CSS 自定义
- **不足**: 需要 Node.js 环境

### 3. Pandoc
- **优势**: 功能强大，支持多种格式
- **不足**: CLI 为主，学习曲线陡峭

## 我们的差异化

1. **Web UI** — 浏览器中直接使用
2. **实时预览** — 左侧 Markdown，右侧 PDF 预览
3. **多种主题** — 内置多种 PDF 主题
4. **自定义样式** — 支持 CSS 自定义
5. **导出 PDF** — 一键导出 PDF 文件
6. **深浅色主题** — 现代 UI 设计

## 技术选型

- **框架**: React + TypeScript + Vite
- **UI**: Tailwind CSS
- **Markdown 解析**: marked
- **PDF 生成**: html2pdf.js
- **部署**: GitHub Pages
