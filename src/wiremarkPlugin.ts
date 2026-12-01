import type { MarkdownIt, RendererRule } from 'markdown-it';
import { render } from '@wiremark/core';

export type WiremarkTheme = 'light' | 'dark';

export interface WiremarkPluginOptions {
  /** Called on every render so the SVG follows the current editor theme. */
  getTheme: () => WiremarkTheme;
}

const LANGUAGES = new Set(['wireframe', 'wiremark']);

/**
 * markdown-it plugin that renders ```wireframe and ```wiremark fences as inline wiremark SVG.
 * Structural errors render as an inline message so one bad block cannot
 * break the rest of the preview; all other fences go to the default renderer.
 */
export function wiremarkPlugin(md: MarkdownIt, options: WiremarkPluginOptions): void {
  const defaultFence = md.renderer.rules.fence!;

  const wiremarkFence: RendererRule = (tokens, idx, opts, env, self) => {
    const token = tokens[idx];
    const language = token.info.trim().split(/\s+/)[0];
    if (!LANGUAGES.has(language)) return defaultFence(tokens, idx, opts, env, self);

    try {
      const { svg } = render(token.content, { theme: options.getTheme() });
      return `<div class="wiremark">${svg}</div>\n`;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return `<pre class="wiremark-error">wiremark: ${md.utils.escapeHtml(message)}</pre>\n`;
    }
  };

  md.renderer.rules.fence = wiremarkFence;
}
