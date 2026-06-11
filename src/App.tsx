import { useState, useMemo, useCallback } from 'react';
import html2pdf from 'html2pdf.js';
import { Header } from './components/Header';
import { MarkdownEditor } from './components/MarkdownEditor';
import { PdfPreview } from './components/PdfPreview';
import { Toolbar } from './components/Toolbar';
import { parseMarkdown, sampleMarkdown } from './lib/markdown';
import { themes } from './lib/themes';

function App() {
  const [markdown, setMarkdown] = useState(sampleMarkdown);
  const [currentTheme, setCurrentTheme] = useState('default');
  const [isExporting, setIsExporting] = useState(false);

  const html = useMemo(() => parseMarkdown(markdown), [markdown]);

  const themeCss = useMemo(() => {
    const theme = themes.find(t => t.id === currentTheme);
    return theme?.css || '';
  }, [currentTheme]);

  const handleExport = useCallback(async () => {
    setIsExporting(true);

    try {
      const element = document.getElementById('pdf-content');
      if (!element) return;

      const opt = {
        margin: 10,
        filename: 'document.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
      };

      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('Export failed:', error);
      alert('导出失败，请重试');
    } finally {
      setIsExporting(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">
            Markdown 转 PDF
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">
            在线编辑 Markdown，实时预览 PDF 效果，一键导出
          </p>
        </div>

        {/* Toolbar */}
        <div className="mb-6">
          <Toolbar
            currentTheme={currentTheme}
            onThemeChange={setCurrentTheme}
            onExport={handleExport}
            isExporting={isExporting}
          />
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <MarkdownEditor value={markdown} onChange={setMarkdown} />
          <PdfPreview html={html} themeCss={themeCss} />
        </div>

        {/* Features */}
        <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
          <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">
            功能特点
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                <span className="text-primary-600 dark:text-primary-400">📝</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">实时编辑</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">Markdown 语法</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center">
                <span className="text-accent-600 dark:text-accent-400">👁️</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">实时预览</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">即时查看</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <span className="text-green-600 dark:text-green-400">🎨</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">多种主题</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">内置主题</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <span className="text-orange-600 dark:text-orange-400">📥</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">导出 PDF</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">一键导出</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            MarkPDF — Markdown 转 PDF 工具 · 数据在浏览器本地处理 ·{' '}
            <a href="https://github.com/watermelontip/markpdf" target="_blank" rel="noopener noreferrer"
              className="text-primary-500 hover:text-primary-400 transition-colors">
              GitHub
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;