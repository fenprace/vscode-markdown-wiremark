import { test } from "node:test";
import assert from "node:assert/strict";
import MarkdownIt from "markdown-it";
import { wiremarkPlugin, type WiremarkTheme } from "./wiremarkPlugin.ts";

const LOGIN = [
  "Wireframe mobile",
  "  Stack column gap=2",
  '    Typography h4 "Sign in"',
  '    Button "Sign in" contained',
].join("\n");

function renderMd(markdown: string, theme: WiremarkTheme = "light"): string {
  const md = new MarkdownIt().use(wiremarkPlugin, { getTheme: () => theme });
  return md.render(markdown);
}

test("renders a wireframe fence as inline SVG", () => {
  const html = renderMd("```wireframe\n" + LOGIN + "\n```\n");
  assert.match(html, /<div class="wiremark">\s*<svg[\s\S]*<\/svg>\s*<\/div>/);
  assert.doesNotMatch(html, /<pre><code/);
});

test("renders a wiremark fence as inline SVG", () => {
  const html = renderMd("```wiremark\n" + LOGIN + "\n```\n");
  assert.match(html, /<div class="wiremark">\s*<svg[\s\S]*<\/svg>\s*<\/div>/);
  assert.doesNotMatch(html, /<pre><code/);
});

test("leaves other fences to the default renderer", () => {
  const html = renderMd("```js\nconst a = 1;\n```\n");
  assert.match(html, /<pre><code class="language-js">const a = 1;/);
  assert.doesNotMatch(html, /<svg/);
});

test("ignores trailing info after the language name", () => {
  const html = renderMd("```wireframe title\n" + LOGIN + "\n```\n");
  assert.match(html, /<div class="wiremark">/);
});

test("reads the theme at render time, not at plugin setup", () => {
  let theme: WiremarkTheme = "light";
  const md = new MarkdownIt().use(wiremarkPlugin, { getTheme: () => theme });
  const src = "```wireframe\n" + LOGIN + "\n```\n";
  const light = md.render(src);
  theme = "dark";
  const dark = md.render(src);
  assert.notEqual(light, dark);
  assert.match(dark, /#1e2127/i);
});

test("shows a structural error inline instead of throwing", () => {
  const html = renderMd(
    "```wireframe\nWireframe\n\tNotAComponent <script>\n```\n",
  );
  assert.match(html, /<pre class="wiremark-error">wiremark: /);
  assert.doesNotMatch(html, /<script>/);
});
