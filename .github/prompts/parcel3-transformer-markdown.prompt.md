# Task: Migrate nkube-site to static HTML generation with Parcel 3

You are working in https://github.com/nkube-fx/nkube-site on the branch `fate/parcel3-migration`.

## Goal

Today `src/index.js` parses `home.md` in the browser and writes the whole page into `<div id="app">`. The published `index.html` has an empty body, so crawlers that do not run JavaScript see no content.

After this task, Parcel 3 compiles `src/content/Home.md` into a complete `dist/index.html` at build time. The page must look and behave exactly as it does now.

This is an in-place migration of one page. The approach below was tested against this repository on 2026-12-31 with `parcel@3.0.0-alpha.6`. The result matched the Parcel 2 page pixel for pixel at three widths. **Follow the approach as written. Do not research alternatives.**

## Fixed decisions

| Topic | Decision |
| --- | --- |
| Parcel version | `parcel@3.0.0-alpha.6`, exact. Not `next`, `latest`, `^` or `~`. |
| Other `@parcel/*` packages | None. The Markdown and HTML transformers are inside the `parcel` binary. `@parcel/transformer-markdown` is a name used in `.parcelrc`. It does not exist on npm, so do not install it. |
| Page shell | `src/layout.html` |
| Page content | `src/content/Home.md`, Markdown with embedded HTML |
| Icons | Static SVG files in `src/content/icons/`, inserted with `<parcel:include>` |
| Pico CSS and asciinema-player | Keep both, at the versions already in the lockfile |
| `lucide`, `marked`, `@parcel/transformer-inline-string` | Remove |
| Build-time macros, custom plugins | None needed |
| `--public-url ./` | Keep. It works at `https://nkube.net/` and at `https://nkube-fx.github.io/nkube-site/`. |
| `.github/workflows/pages.yml` | No change needed |

## Out of scope

- New pages, sections, navigation items, features or product claims
- Any change to wording, metadata, visual design or heading levels
- `robots.txt`, `sitemap.xml`, analytics, self-hosting the Google font
- `README.md`, unused files in `assets/`, the contents of `assets/`
- Other frameworks, site generators or Markdown renderers

If you notice a problem in one of these areas, write it in the final report. Do not fix it.

## Rules

- Work through the phases in order. Commit at the end of phases 1, 2 and 3.
- Do not push to `main` and do not merge. A push to `main` deploys the live site.
- If a step fails twice, stop. Report the command, its output and what you tried. Do not switch to another Parcel version or to Parcel 2.
- If you did not run a check, do not report it as passed.

---

## Phase 0: Record the baseline

1. Verify that the branch is `fate/parcel3-migration` and the working tree is clean.
2. Build the current site and keep the result outside the repository:

   ```sh
   npm ci
   npm run build
   mkdir -p ../nkube-baseline
   cp -r dist/. ../nkube-baseline/
   ```

**Done when:** `../nkube-baseline/index.html` exists and its body contains only `<div id=app></div>`.

## Phase 1: Dependencies and configuration

1. Change the packages. **Do not delete or regenerate `package-lock.json` from scratch.** Doing so moves `asciinema-player` from 3.18.1 to 3.19.0, which changes the player's markup and size.

   ```sh
   npm uninstall lucide marked @parcel/transformer-inline-string
   npm install --save-dev --save-exact parcel@3.0.0-alpha.6
   ```

2. Set the scripts in `package.json`:

   ```json
   "scripts": {
     "start": "parcel serve src/content/Home.md --host 0.0.0.0",
     "prebuild": "node -e \"require('node:fs').rmSync('dist', { recursive: true, force: true })\"",
     "build": "parcel build src/content/Home.md --public-url ./ && node -e \"const fs = require('node:fs'); fs.copyFileSync('assets/social-preview.jpg', 'dist/social-preview.jpg'); fs.mkdirSync('dist/fonts', { recursive: true }); fs.copyFileSync('assets/fonts/LICENSE.txt', 'dist/fonts/LICENSE.txt')\""
   }
   ```

   - Parcel 3 needs an explicit `serve` command.
   - `prebuild` is required. `parcel serve` also writes to `dist/`, and Parcel does not remove old files.
   - The copy step stays. The social metadata uses the fixed URL `https://nkube.net/social-preview.jpg`.

3. Create `.parcelrc`:

   ```json
   {
     "extends": "@parcel/config-default",
     "transformers": {
       "*.md": [
         {
           "plugin": "@parcel/transformer-markdown",
           "config": { "layout": "src/layout.html" }
         }
       ]
     },
     "namers": [
       {
         "plugin": "@parcel/namer-default",
         "config": {
           "rules": { "src/content/Home.md": "index.html" }
         }
       }
     ]
   }
   ```

   Do not enable `gfm`, `toc`, `anchors`, `title` or `description`. The page does not need them, and `anchors` changes the headings.

4. Remove the `.parcel-cache/` line from `.gitignore`. Parcel 3 has no disk cache.

**Done when:** `npx parcel --version` prints `3.0.0-alpha.6`, and `package-lock.json` still has `asciinema-player` 3.18.1 and `@picocss/pico` 2.1.1. The build does not work yet. That is expected.

## Phase 2: Layout, content and script

### 2.1 `src/layout.html`

Run `git mv src/index.html src/layout.html`. Keep the whole `<head>` as it is, with two changes:

1. Replace the single stylesheet link with these three, **in this order**:

   ```html
   <link rel="stylesheet" href="npm:@picocss/pico/css/pico.min.css">
   <link rel="stylesheet" href="npm:asciinema-player/dist/bundle/asciinema-player.css">
   <link rel="stylesheet" href="./styles.css">
   ```

   Do not import Pico or the player CSS from JavaScript any more. Parcel 3 places imported CSS after `styles.css`, and then Pico overrides the site's own styles.

2. Put the slot inside the existing wrapper:

   ```html
   <div id="app"><parcel:slot></parcel:slot></div>
   ```

   **Keep `<div id="app">`.** Without it, Pico's `body > header`, `body > main` and `body > footer` rules apply and add padding.

### 2.2 `src/content/icons/`

Create `hexagon.svg`, `arrow-right.svg`, `arrow-up-right.svg`, `copy.svg` and `check.svg`. Use this wrapper, with the file name in the class:

```html
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-NAME">SHAPES</svg>
```

| NAME | SHAPES |
| --- | --- |
| `hexagon` | `<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>` |
| `arrow-right` | `<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>` |
| `arrow-up-right` | `<path d="M7 7h10v10"/><path d="M7 17 17 7"/>` |
| `copy` | `<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>` |
| `check` | `<path d="M20 6 9 17l-5-5"/>` |

### 2.3 `src/content/Home.md`

Rename the file in two steps, because a case-only rename can be lost on Windows and macOS:

```sh
git mv src/content/home.md src/content/home.tmp.md
git mv src/content/home.tmp.md src/content/Home.md
```

Build the new content from two sources: the HTML template string assigned to `innerHTML` in `src/index.js`, and the sections of the old `home.md`.

1. Start with the HTML from the template string. Keep every element, class, id, attribute and text.
2. Replace each `${render('NAME')}` with the Markdown under `## NAME`. Leave out the `## NAME` line itself, because it was only a marker. Put one blank line before and one after the Markdown.
3. Replace each `<i data-lucide="NAME"></i>` with `<parcel:include src="icons/NAME.svg"></parcel:include>`.
4. In the hero section, write the heading as `<h1 id="hero-title">Nkube</h1>` instead of `# Nkube`. The section's `aria-labelledby` needs this id, which the old script added at runtime.
5. Replace `${exampleLines}` with static HTML. The `data-command` attributes are what the copy button reads:

   ```html
   <div><span class="prompt">$</span> <span data-command>cd MyApi</span></div><div><span class="prompt">$</span> <span data-command>nkube deploy</span></div><div><span class="prompt">$</span> <span data-command>nkube test</span></div><div><span class="prompt">$</span> <span data-command>nkube debug</span><span class="cursor"></span></div>
   ```

6. Put both icons in the copy button, first `icons/copy.svg`, then `icons/check.svg`.

Markdown rules that matter here:

- **Start every line at column 0.** After a blank line, four or more spaces turn HTML into a code block.
- Put a blank line between Markdown and the HTML around it. Without the blank line, Markdown stays plain text.
- Use `<parcel:include>` only inside another HTML element. On its own, Markdown treats it as text.

Example of the result:

```md
<div class="feature-wrap"><div class="feature-label">01 / SHIP</div><article class="feature feature-orange"><div class="feature-top"><span>01</span><span>↗</span></div><div class="markdown">

### /deploy

Go from an ASP.NET Core project to a development deployment with a workflow built for .NET.

`Build` `Containerize` `Deploy`

</div><div class="feature-bottom">PROJECT → CLUSTER <span>+</span></div></article></div>
```

### 2.4 `src/index.js`

Keep only the interactive parts:

- **Imports:** keep `asciinema-player` and the two `url:../assets/*.cast` imports. Remove both CSS imports and the `marked`, `lucide` and `bundle-text:` imports.
- **Players:** keep both `AsciinemaPlayer.create` blocks unchanged, including `startAt: 15`, the replay on `ended`, the reduced-motion checks and the `IntersectionObserver`.
- **Page rendering:** delete all of it, including `createIcons` and the line that sets the `hero-title` id.
- **Copy button:** replace it with this:

  ```js
  const copyButton = document.querySelector('.copy-button');
  const commands = [...document.querySelectorAll('[data-command]')].map((element) => element.textContent).join('\n');
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(commands);
      copyButton.dataset.copied = '';
      copyButton.setAttribute('aria-label', 'Commands copied');
      setTimeout(() => {
        delete copyButton.dataset.copied;
        copyButton.setAttribute('aria-label', 'Copy example commands');
      }, 2000);
    } catch {
      copyButton.setAttribute('aria-label', 'Unable to copy commands');
    }
  });
  ```

### 2.5 `src/styles.css`

Leave the file in place. Add one line before `@keyframes blink`:

```css
.copy-button .lucide-check, .copy-button[data-copied] .lucide-copy { display: none; }.copy-button[data-copied] .lucide-check { display: block; }
```

**Done when:** `npm run build` succeeds and `dist/index.html` contains the text `From your project to your cluster.`

## Phase 3: Documentation

Update `SITE.md` only where it is now wrong:

- The content is in `src/content/Home.md`, and the page shell and metadata are in `src/layout.html`.
- The content is compiled at build time. Level-two headings no longer mark sections.
- State the three Markdown rules from section 2.3.
- To change the terminal example, edit the `data-command` lines.
- Parcel is pinned to an exact alpha version. Upgrade it on purpose, and compare the page before and after.

Keep the GitHub Pages section.

## Phase 4: Verification

Run every check on a clean install and record the result.

1. `rm -rf node_modules && npm ci && npm run build` succeeds.
2. The static output is complete. This command must print `static output OK`:

   ```sh
   node -e "
   const h = require('node:fs').readFileSync('dist/index.html', 'utf8');
   const count = (re) => (h.match(re) || []).length;
   const css = [...h.matchAll(/<link rel=\"?stylesheet\"? href=\"?([^\" >]+)/g)].map((m) => m[1].split('-')[0]);
   const a = require('node:assert');
   a.equal(count(/<h1[ >]/g), 1); a.equal(count(/<h3[ >]/g), 12);
   a.equal(count(/<svg/g), 11); a.equal(count(/data-command/g), 4);
   a.deepEqual(css, ['pico', 'asciinema', 'styles']);
   a.ok(!/parcel:|data-lucide|<pre/.test(h)); a.ok(/id=\"?app\"?/.test(h));
   a.ok(h.includes('https://nkube.net/social-preview.jpg'));
   a.ok(require('node:fs').existsSync('dist/social-preview.jpg'));
   console.log('static output OK');
   "
   ```

3. `git grep -nE "marked|lucide'|innerHTML|bundle-text" -- src` finds nothing.
4. The page matches the baseline in a browser. Save the script from the appendix **outside the repository**, then run it as described there. It must print `PASS`.
5. `npm start` serves the full page at `http://localhost:1234/`. Afterwards run `npm run build` again, because the dev server overwrites `dist/`.
6. `git status` shows no temporary files, and `git diff origin/main -- .github/workflows assets README.md` is empty.

If you cannot run a browser, skip check 4, say so clearly, and list it as a required manual check. Do not claim that the page looks the same.

## Final report

Keep it short:

- Result of each verification check, with the command
- Files added, changed and removed
- Deviations from this prompt, and why
- Problems noticed but not fixed
- Reminder: the GitHub Pages deployment has not been tested, because it only runs after a merge to `main`

---

## Appendix: browser comparison

It compares text, element geometry, key styles, copy button and full-page pixels at three widths. The new build is served from a subfolder, which also tests the GitHub Pages path.

```sh
mkdir -p ../nkube-verify && cd ../nkube-verify
npm init -y && npm install playwright && npx playwright install chromium
# save the script below as compare.mjs in this folder
node compare.mjs ../nkube-baseline ../nkube-site/dist
```

If Chromium is already installed, skip the browser download and set `CHROME_PATH`.

```js
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const [oldDir, newDir] = process.argv.slice(2).map((dir) => path.resolve(dir));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  const [, side, rest] = new URL(req.url, 'http://x').pathname.match(/^\/(old|new\/nkube-site)\/(.*)$/) || [];
  const file = side && path.join(side === 'old' ? oldDir : newDir, rest || 'index.html');
  if (!file || !fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(0);
const base = `http://localhost:${server.address().port}`;
const urls = { old: `${base}/old/`, new: `${base}/new/nkube-site/` };

const snapshot = () => {
  const props = ['display', 'color', 'backgroundColor', 'fontSize', 'fontWeight', 'lineHeight', 'marginTop', 'marginBottom', 'paddingTop', 'paddingLeft'];
  const players = '#asciinema-player, #asciinema-player-debug';
  const elements = [...document.querySelectorAll('body *')]
    .filter((el) => !el.matches('script, #app, [data-command], .lucide-check, svg *') && !el.closest(players))
    .map((el) => {
      const box = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return [el.tagName.toLowerCase(), [...el.classList].sort().join('.'), el.id,
        ...[box.x, box.y + scrollY, box.width, box.height].map(Math.round), ...props.map((prop) => style[prop])].join('|');
    });
  const body = document.body.cloneNode(true);
  body.querySelectorAll(`script, ${players}`).forEach((el) => el.remove());
  return { elements, text: body.textContent.replace(/\s+/g, '') };
};

const failures = [];
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
for (const width of [1440, 800, 390]) {
  const result = {};
  for (const side of ['old', 'new']) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await context.newPage();
    page.on('pageerror', (error) => failures.push(`${width} ${side}: ${error.message}`));
    page.on('response', (res) => res.status() >= 400 && res.url().startsWith(base) && failures.push(`${width} ${side}: ${res.status()} ${res.url()}`));
    await page.goto(urls[side]);
    await page.waitForSelector('#asciinema-player-debug .ap-player');
    await page.waitForTimeout(1500);
    result[side] = await page.evaluate(snapshot);
    result[side].pixels = await page.screenshot({ fullPage: true, path: `${side}-${width}.png` });
    await page.click('.copy-button');
    await page.waitForTimeout(100);
    result[side].copied = await page.evaluate(() => navigator.clipboard.readText());
    await context.close();
  }
  const { old: a, new: b } = result;
  if (a.text !== b.text) failures.push(`${width}: text differs`);
  if (a.copied !== b.copied) failures.push(`${width}: copied commands differ`);
  if (a.elements.length !== b.elements.length) failures.push(`${width}: ${a.elements.length} elements before, ${b.elements.length} after`);
  const index = a.elements.findIndex((line, i) => line !== b.elements[i]);
  if (index >= 0) failures.push(`${width}: first difference\n  old ${a.elements[index]}\n  new ${b.elements[index]}`);
  if (!a.pixels.equals(b.pixels)) failures.push(`${width}: screenshots differ, see old-${width}.png and new-${width}.png`);
}
const noScript = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
await noScript.goto(urls.new);
if (!(await noScript.innerText('main')).includes('From your project to your cluster.')) failures.push('content is missing without JavaScript');
await browser.close();
server.close();
console.log(failures.length ? `FAIL\n${failures.join('\n')}` : 'PASS');
process.exitCode = failures.length ? 1 : 0;
```
