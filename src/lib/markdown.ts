import { marked } from 'marked';

export function parseMarkdown(md: string): string {
  return marked.parse(md) as string;
}

export const sampleMarkdown = `# MarkPDF 示例文档

## 简介

这是一个 **Markdown 转 PDF** 工具的示例文档。你可以在左侧编辑 Markdown，右侧实时预览效果。

## 功能特点

- 实时预览
- 多种主题
- 自定义样式
- 一键导出

## 代码示例

\`\`\`javascript
function hello(name) {
  console.log(\`Hello, \${name}!\`);
}

hello('World');
\`\`\`

## 表格

| 功能 | 描述 | 状态 |
|------|------|------|
| Markdown 编辑 | 支持标准 Markdown 语法 | ✅ |
| 实时预览 | 即时查看转换效果 | ✅ |
| 主题切换 | 多种内置主题 | ✅ |
| 导出 PDF | 一键导出 PDF 文件 | ✅ |

## 引用

> 这是一段引用文字，用于展示引用块的样式。

## 列表

1. 第一项
2. 第二项
3. 第三项

- 无序列表项 A
- 无序列表项 B
- 无序列表项 C

## 链接和图片

访问 [GitHub](https://github.com) 了解更多。

---

*文档由 MarkPDF 生成*
`;