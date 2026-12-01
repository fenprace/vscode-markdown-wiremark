# Markdown Preview Wiremark Support

Renders ` ```wireframe ` and ` ```wiremark ` blocks ([wiremark](https://docs.wiremark.dev/)) in VS Code's built-in Markdown preview, the way Mermaid extensions do.

- SVG is rendered by `@wiremark/core` in the extension host, so no script runs in the preview.
- The wireframe follows the editor theme (light / dark) and re-renders on theme change.
- A structural error shows inline in the preview, and the rest of the document still renders.

## Build and install

```sh
npm install
npm run package          # typecheck + test + bundle + .vsix
code --install-extension markdown-wiremark-0.0.1.vsix
```

Open `examples/demo.md` and run **Markdown: Open Preview to the Side**.

## Develop

- `src/wiremarkPlugin.ts` is a plain markdown-it plugin (no `vscode` import), tested with `npm test`.
- `src/vscodeExtension.ts` wires it in through `markdown.markdownItPlugins`.
