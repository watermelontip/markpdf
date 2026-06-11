interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function MarkdownEditor({ value, onChange }: MarkdownEditorProps) {
  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300">
          Markdown 编辑
        </h2>
        <span className="text-xs text-dark-400 dark:text-dark-500">
          {value.length} 字符
        </span>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="在此输入 Markdown..."
        className="flex-1 min-h-[400px] w-full p-4 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 outline-none resize-y font-mono text-sm leading-relaxed text-dark-800 dark:text-dark-200 placeholder-dark-400 dark:placeholder-dark-600 transition-all"
        spellCheck={false}
      />
    </div>
  );
}