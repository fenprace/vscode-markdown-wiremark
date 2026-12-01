import * as vscode from 'vscode';
import type { MarkdownIt } from 'markdown-it';
import { wiremarkPlugin, type WiremarkTheme } from './wiremarkPlugin.ts';

function currentTheme(): WiremarkTheme {
  const { kind } = vscode.window.activeColorTheme;
  return kind === vscode.ColorThemeKind.Light || kind === 4 /* HighContrastLight */ ? 'light' : 'dark';
}

/** Hooks wiremark into the built-in Markdown preview via `markdown.markdownItPlugins`. */
export function activate(context: vscode.ExtensionContext) {
  // SVG is rendered in the extension host, so a theme switch needs a re-render.
  context.subscriptions.push(
    vscode.window.onDidChangeActiveColorTheme(() => {
      void vscode.commands.executeCommand('markdown.preview.refresh');
    }),
  );

  return {
    extendMarkdownIt(md: MarkdownIt) {
      return md.use(wiremarkPlugin, { getTheme: currentTheme });
    },
  };
}
