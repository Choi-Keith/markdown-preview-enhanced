import { useState } from 'react';
import {
  MarkdownPreview,
  type MarkdownPreviewConfig,
} from '@caizk/markdown-preview-enhanced';
import { sampleMarkdown } from './sample';

export function App() {
  const [markdown, setMarkdown] = useState(sampleMarkdown);
  const [config, setConfig] = useState<MarkdownPreviewConfig>({
    previewTheme: 'github-light',
    mermaidTheme: 'default',
    codeBlockTheme: 'auto',
    breakOnSingleNewLine: true,
    frontMatterRenderingOption: 'table',
  });

  const patch = (partial: Partial<MarkdownPreviewConfig>) =>
    setConfig((prev) => ({ ...prev, ...partial }));

  return (
    <div className="app">
      <header className="toolbar">
        <strong>@caizk/markdown-preview-enhanced</strong>

        <label>
          Preview theme
          <select
            value={config.previewTheme}
            onChange={(e) =>
              patch({
                previewTheme: e.target
                  .value as MarkdownPreviewConfig['previewTheme'],
              })
            }
          >
            <option value="github-light">github-light</option>
            <option value="github-dark">github-dark</option>
          </select>
        </label>

        <label>
          Mermaid theme
          <select
            value={config.mermaidTheme}
            onChange={(e) =>
              patch({
                mermaidTheme: e.target
                  .value as MarkdownPreviewConfig['mermaidTheme'],
              })
            }
          >
            <option value="default">default</option>
            <option value="dark">dark</option>
            <option value="forest">forest</option>
            <option value="neutral">neutral</option>
          </select>
        </label>

        <label>
          Code theme
          <select
            value={config.codeBlockTheme}
            onChange={(e) =>
              patch({
                codeBlockTheme: e.target
                  .value as MarkdownPreviewConfig['codeBlockTheme'],
              })
            }
          >
            <option value="auto">auto</option>
            <option value="light">light</option>
            <option value="dark">dark</option>
          </select>
        </label>

        <label>
          <input
            type="checkbox"
            checked={config.breakOnSingleNewLine}
            onChange={(e) =>
              patch({ breakOnSingleNewLine: e.target.checked })
            }
          />
          breakOnSingleNewLine
        </label>
      </header>

      <main className="panes">
        <textarea
          className="editor"
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
          spellCheck={false}
        />
        <MarkdownPreview
          className="preview"
          markdown={markdown}
          config={config}
        />
      </main>
    </div>
  );
}
