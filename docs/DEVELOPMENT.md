## Develop

- `src/wiremarkPlugin.ts` is a plain markdown-it plugin (no `vscode` import), tested with `npm test`.
- `src/vscodeExtension.ts` wires it in through `markdown.markdownItPlugins`.

## Release

Pushing a `v*` tag runs `.github/workflows/publish.yml`. It runs typecheck, tests and build, then publishes the version in `package.json` to the VS Code Marketplace with `vsce publish --oidc` (Trusted Publishing, no token).

```sh
npm version patch        # or minor / major / 0.1.0: updates package.json, commits, tags vX.Y.Z
git push --follow-tags   # pushes the commit and the tag, which starts the publish workflow
```

`vsce publish` does not run `npm run build`. To publish by hand, build first, or upload the `.vsix` from `npm run package` on the publisher page.
