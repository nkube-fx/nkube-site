# Task: Migrate the existing Nkube website to Parcel 3

You are working inside the existing repository: https://github.com/nkube-fx/nkube-site.

You are a senior front-end develop and site-builder, plan and implement the migration works. 

## Objective

Refactor the **entire existing website** to use **Parcel 3 as its single static-site build system**, including the landing page and any content already present. This is an **in-place migration**, not a greenfield rewrite or a new documentation site.

**Scope is strictly limited to content and features already committed to this repository.** Do not invent documentation, CLI reference pages, features, product claims, roadmap items, or new navigation sections. Preserve the site's current identity, content, styling, assets, behavior, and public URLs wherever possible. The central goal is to replace browser-time JavaScript content insertion with build-time Markdown-to-HTML generation.

## Phase 0: Mandatory repository audit (before editing)

1. Inspect `README.md`, `SITE.md`, `package.json`, lockfile, `.gitignore`, `src/`, `assets/`, and every existing workflow under `.github/workflows/`.
2. Inventory all HTML, Markdown, CSS, JavaScript, images, fonts, routes, links, and deployment settings actually present.
3. Identify the current framework/bundler, dependencies, entry points, output directory, site base URL, and GitHub Pages deployment method.
4. **The current website already uses Pico CSS.** Inspect its actual integration (package dependency, imports/CDN, version, theme, overrides and components) and preserve it as a required part of the migration.
5. Record the current URLs and page content as a migration baseline. Note any ambiguity or risk before modifying files.
6. Check the official Parcel 3 documentation and npm registry for a **specific published Parcel 3 prerelease version** that supports native Markdown, HTML layouts, slots, and build-time macros. Use one exact, published version, not `next`, `latest`, `^`, `~`, or an unverified version string. Pin compatible `@parcel/*` packages to the same release family where applicable. If a compatible published set cannot be established, stop and report the blocker instead of silently using Parcel 2 or inventing versions.

## Target structure and content ownership (explicit user decision)

```text
src/
  layout.html             # shared page shell and Pico CSS integration
  content/
    Home.md               # existing homepage content, including embedded HTML where needed
    ...                   # existing content-local icons, if any
  styles/                 # existing custom styles, adjusted only as needed
assets/                   # existing root-level shared assets, kept in place
```

- `src/layout.html` owns the common HTML document shell, head metadata defaults, Pico CSS imports, and `<parcel:slot></parcel:slot>` for compiled page content.
- `src/content/Home.md` owns the **actual homepage content**. Move existing homepage content into this Markdown file without rewriting its wording or removing its embedded HTML, icons, or sections. Do not split the content into JavaScript string templates.
- Existing icons that belong with the content may live under `src/content/`; do not move root-level `assets/` items unnecessarily.
- Keep `assets/` at the repository root and ensure its existing images/fonts/icons can be referenced from both Markdown and layout using Parcel-resolved URLs or an explicitly tested static-copy mechanism where needed. Preserve public URLs where possible.
- The final production output must contain complete rendered HTML content. **Do not fetch Markdown in the browser, parse Markdown at runtime, or inject page sections with JavaScript.** Retain browser JavaScript only for genuinely interactive existing features.
- The source Markdown may contain semantic inline HTML for existing complex content, provided Parcel's native Markdown pipeline renders it correctly and the result remains accessible.
- Preserve the existing public homepage route even if the source entry is `src/content/Home.md`; verify the actual output path instead of assuming Parcel automatically maps `Home.md` to `/`.

## Mandatory focused spike before full migration

If native Parcel 3 behavior is uncertain, create a **small isolated spike** before editing the production page. It must demonstrate:

1. A minimal `src/layout.html` with a `<parcel:slot>` and the existing Pico CSS styling approach.
2. `src/content/Home.md` (or a temporary representative copy) with Markdown headings, embedded HTML, and one existing icon.
3. A reference to a real asset under root `assets/`, including correct emitted URL and GitHub Pages base-path behavior.
4. A build producing complete static HTML with the content already present, with no runtime Markdown fetch or DOM insertion.
5. Correct homepage output routing and working CSS/image URLs.

Record exact Parcel 3 versions, commands, observed output, and limitations. Remove temporary spike files after incorporating the proven approach. If the spike exposes a blocker, explain it and propose the smallest compatible adjustment before proceeding. Do not silently add a second Markdown renderer or site generator.

## Architecture constraints

- Parcel 3 is the only site builder/bundler. Do not add Astro, Eleventy, Docusaurus, MkDocs, Next.js, React, Vue, or a parallel static-site generator.
- Prefer native Parcel 3 Markdown transformation, HTML layouts, named slots, includes, and build-time macros when they genuinely simplify existing code.
- Use semantic, accessible HTML and preserve the current visual design and responsive behavior.
- Prefer build-time HTML over runtime JavaScript. Keep JavaScript only where existing behavior requires it.
- Apply the explicitly requested `src/layout.html` and `src/content/Home.md` structure, while otherwise keeping the repository close to its current organization. Do not create `src/docs/`, `getting-started.md`, `cli/`, `architecture/`, or sample content unless an equivalent page already exists and is being migrated.
- Do not rewrite project messaging, roadmap, feature descriptions, or README claims.
- **Pico CSS is the existing styling foundation and must remain so.** Preserve its current version where compatible, existing theme, semantic markup, custom CSS overrides and responsive behavior. Integrate Pico CSS into the Parcel 3 asset pipeline using the existing dependency/import approach where practical; do not redesign or replace it with another CSS framework.
- Avoid unnecessary custom plugins, scripts, and dependencies. Use a small build-time macro only if native Parcel functionality cannot meet an actual existing requirement.

## Implementation

### Package and dependency management

- Update the existing `package.json` rather than replacing it.
- Pin `parcel` to the exact verified Parcel 3 version and pin any required compatible Parcel packages exactly.
- Preserve Pico CSS as an existing required dependency (or existing vendored asset) and preserve other necessary dependencies; remove obsolete tooling only after confirming it is no longer used.
- Regenerate and commit `package-lock.json` using npm. Verify `npm ci` from a clean state.
- Keep or adapt existing `dev` and `build` scripts to the real entry points found during the audit; do not assume `src/docs/**/*.md` exists.

### Content, layouts, and assets

- Make `src/content/Home.md` the source of truth for homepage content and render it at build time through `src/layout.html`. Migrate any other existing content pages similarly when appropriate; do not invent pages.
- Where Markdown is used, configure `@parcel/transformer-markdown` in `.parcelrc` with a real layout path and appropriate options such as `gfm`, `toc`, `anchors`, `title`, and `description` only when useful for the existing pages.
- Use `<parcel:slot></parcel:slot>` for Markdown content and `<parcel:slot name="toc"></parcel:slot>` only where a table of contents is actually needed.
- Use the shared `src/layout.html` and native Parcel slots/includes without changing the rendered appearance or document semantics. Remove the old browser-side JavaScript Markdown renderer and content-injection path once equivalent static output is verified.
- Preserve the existing Pico CSS integration, styles and theme; ensure Parcel 3 bundles or references the CSS correctly without duplicate imports or broken paths. Preserve asset references, image alt text, metadata, favicon, canonical URLs (if present), and any SEO/social metadata already configured.
- Preserve all existing internal and external links; update source links only as needed for correct Parcel output.
- Generate navigation from the **existing** site structure. Do not invent pages or rely on unspecified filesystem ordering; preserve current labels and order.

### Routing and GitHub Pages

- Inspect the existing GitHub Pages workflow and deployment URL/base path before changing build flags.
- Preserve the site's currently published URL structure where feasible, including deep links and trailing-slash behavior.
- Configure Parcel's output paths and `--public-url` for the actual deployment target, not an assumed `/nkube-site/` path.
- Reuse the existing GitHub Actions deployment approach where possible. If using `actions/upload-pages-artifact` and `actions/deploy-pages`, retain appropriate permissions and concurrency settings.
- Use `npm ci` in CI, run the production build, and deploy only the verified output directory.

## Validation (required)

1. `npm ci` succeeds from the committed lockfile.
2. `npm run build` succeeds using the exact pinned Parcel 3 version.
3. `npm run dev` serves every existing page and asset correctly.
4. Verify generated HTML, CSS, and JavaScript paths, including GitHub Pages base-path behavior. Inspect emitted homepage HTML to prove that the Markdown content is already embedded at build time.
5. Test all existing internal navigation links and direct access to existing routes.
6. Compare the pre- and post-migration landing page and other existing pages at desktop and mobile widths, specifically checking Pico CSS typography, spacing, colors, components, responsive behavior and custom overrides. Fix visible regressions.
7. Verify headings, accessibility landmarks, image alt text, page titles, and existing metadata.
8. Confirm that no existing content, feature, or asset was unintentionally removed and that no browser-time Markdown renderer or content-injection JavaScript remains.
9. Check the GitHub Actions workflow configuration; if deployment cannot be run locally, state that explicitly rather than claiming deployment succeeded.
10. Do not claim tests passed unless they were actually executed; record exact commands and results.

## Deliverables

- Updated existing repository files with the migration implemented.
- Exact pinned Parcel 3 dependency versions and updated lockfile.
- Minimal `.parcelrc` and layout/macro files only where required by existing content.
- Updated GitHub Pages workflow only if necessary.
- Brief migration report containing: focused spike findings (if performed); audited baseline; files changed/removed; dependencies added/removed; URL and visual compatibility notes; commands executed and outcomes; unresolved issues and any required manual checks.

## Acceptance criteria

The current Pico CSS-based Nkube website looks and behaves as it did before the migration, all currently published content remains available, the build is reproducible with a verified exact Parcel 3 version, and GitHub Pages deployment remains correctly configured. No speculative documentation or future product functionality is added.

**Work incrementally. Audit first, migrate second, validate third. If the repository reality contradicts an assumption in this prompt, follow the repository and explain the deviation.**
