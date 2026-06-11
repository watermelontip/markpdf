export interface Theme {
  id: string;
  name: string;
  css: string;
}

export const themes: Theme[] = [
  {
    id: 'default',
    name: '默认',
    css: `
      body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
      h1 { font-size: 2em; border-bottom: 2px solid #eee; padding-bottom: 0.3em; }
      h2 { font-size: 1.5em; border-bottom: 1px solid #eee; padding-bottom: 0.3em; }
      h3 { font-size: 1.25em; }
      code { background: #f4f4f4; padding: 2px 6px; border-radius: 4px; font-size: 0.9em; }
      pre { background: #f8f8f8; padding: 16px; border-radius: 8px; overflow-x: auto; }
      blockquote { border-left: 4px solid #ddd; margin: 0; padding-left: 16px; color: #666; }
      table { border-collapse: collapse; width: 100%; }
      th, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; }
      th { background: #f4f4f4; }
      a { color: #0366d6; text-decoration: none; }
      img { max-width: 100%; }
    `,
  },
  {
    id: 'github',
    name: 'GitHub',
    css: `
      body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; line-height: 1.5; color: #24292e; }
      h1 { font-size: 2em; border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
      h2 { font-size: 1.5em; border-bottom: 1px solid #eaecef; padding-bottom: 0.3em; }
      code { background: rgba(27,31,35,0.05); padding: 2px 6px; border-radius: 3px; font-size: 85%; }
      pre { background: #f6f8fa; padding: 16px; border-radius: 6px; overflow: auto; }
      blockquote { border-left: 4px solid #dfe2e5; margin: 0; padding: 0 16px; color: #6a737d; }
      table { border-collapse: collapse; border-spacing: 0; }
      th, td { padding: 6px 13px; border: 1px solid #dfe2e5; }
      th { font-weight: 600; background: #f6f8fa; }
      a { color: #0366d6; }
    `,
  },
  {
    id: 'academic',
    name: '学术',
    css: `
      body { font-family: 'Times New Roman', Times, serif; line-height: 1.8; color: #333; font-size: 12pt; }
      h1 { font-size: 18pt; text-align: center; margin-bottom: 1em; }
      h2 { font-size: 14pt; margin-top: 1.5em; }
      h3 { font-size: 12pt; font-style: italic; }
      code { font-family: 'Courier New', monospace; background: #f5f5f5; padding: 1px 4px; }
      pre { background: #f5f5f5; padding: 12px; border: 1px solid #ddd; }
      blockquote { margin-left: 2em; font-style: italic; }
      table { border-collapse: collapse; margin: 1em auto; }
      th, td { border: 1px solid #999; padding: 8px 12px; }
      th { background: #eee; }
    `,
  },
  {
    id: 'minimal',
    name: '极简',
    css: `
      body { font-family: 'Helvetica Neue', Arial, sans-serif; line-height: 1.7; color: #444; max-width: 800px; margin: 0 auto; padding: 2em; }
      h1 { font-size: 1.8em; font-weight: 300; margin-bottom: 0.5em; }
      h2 { font-size: 1.4em; font-weight: 400; color: #666; }
      h3 { font-size: 1.1em; font-weight: 500; }
      code { font-family: 'Menlo', monospace; font-size: 0.85em; }
      pre { background: #fafafa; padding: 1em; border-left: 3px solid #ddd; }
      blockquote { color: #888; border-left: 3px solid #ddd; padding-left: 1em; }
      a { color: #555; border-bottom: 1px solid #ddd; }
    `,
  },
  {
    id: 'dark',
    name: '暗色',
    css: `
      body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #e0e0e0; background: #1a1a2e; }
      h1 { color: #fff; border-bottom: 2px solid #333; }
      h2 { color: #fff; border-bottom: 1px solid #333; }
      h3 { color: #fff; }
      code { background: #2d2d3d; padding: 2px 6px; border-radius: 4px; color: #a0a0ff; }
      pre { background: #16213e; padding: 16px; border-radius: 8px; color: #e0e0e0; }
      blockquote { border-left: 4px solid #444; color: #aaa; }
      table { border-collapse: collapse; }
      th, td { border: 1px solid #333; padding: 8px 12px; }
      th { background: #16213e; color: #fff; }
      a { color: #66b3ff; }
    `,
  },
];