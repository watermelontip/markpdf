import { themes } from '../lib/themes';

interface ToolbarProps {
  currentTheme: string;
  onThemeChange: (themeId: string) => void;
  onExport: () => void;
  isExporting: boolean;
}

export function Toolbar({ currentTheme, onThemeChange, onExport, isExporting }: ToolbarProps) {
  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in">
      <div className="flex flex-wrap items-center gap-4">
        {/* Theme selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-dark-500 dark:text-dark-400">主题:</span>
          <div className="flex gap-2">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => onThemeChange(theme.id)}
                className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                  currentTheme === theme.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30'
                }`}
              >
                {theme.name}
              </button>
            ))}
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Export button */}
        <button
          onClick={onExport}
          disabled={isExporting}
          className={`px-4 py-2 text-sm rounded-lg font-medium transition-all ${
            isExporting
              ? 'bg-dark-300 dark:bg-dark-600 text-dark-500 dark:text-dark-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 text-white shadow-lg shadow-primary-500/25'
          }`}
        >
          {isExporting ? '导出中...' : '导出 PDF'}
        </button>
      </div>
    </div>
  );
}