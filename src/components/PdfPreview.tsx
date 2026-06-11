import { useRef } from 'react';

interface PdfPreviewProps {
  html: string;
  themeCss: string;
}

export function PdfPreview({ html, themeCss }: PdfPreviewProps) {
  const previewRef = useRef<HTMLDivElement>(null);

  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300">
          PDF 预览
        </h2>
      </div>

      <div className="flex-1 min-h-[400px] rounded-lg border border-dark-200 dark:border-dark-700 overflow-hidden bg-white">
        <style>{themeCss}</style>
        <div
          ref={previewRef}
          id="pdf-content"
          className="p-8 max-w-[800px] mx-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}