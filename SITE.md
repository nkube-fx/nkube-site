# Nkube coming soon site

The site uses Parcel 3, Pico CSS, and Markdown. The page content is in `src/content/Home.md`; the page shell and metadata are in `src/layout.html`. Parcel compiles the content into static HTML at build time, so level-two headings no longer mark sections.

`Home.md` is Markdown with embedded HTML. Follow these rules when you edit it:

- Start every line at column 0. After a blank line, four or more spaces turn HTML into a code block.
- Put a blank line between Markdown and the HTML around it. Without the blank line, Markdown stays plain text.
- Use `<parcel:include>` only inside another HTML element. On its own, Markdown treats it as text.

To change the terminal example, edit the `data-command` lines. They supply both the terminal display and the copy button.

```sh
npm install
npm start
```

Run `npm run build` to generate the static site in `dist/`. The project and its commands are still experimental; the terminal is an illustration of the intended workflow, not an installation guide.

Social sharing metadata in `src/layout.html` points to `https://nkube.net/`. The build copies `assets/social-preview.jpg` to the site root so that social platforms can access it at a stable URL. Update these URLs if the site domain changes.

Parcel is pinned to an exact alpha version. Upgrade it on purpose, and compare the page before and after.

## GitHub Pages

In the repository settings under **Pages > Build and deployment**, set the source to **GitHub Actions**. The Pages workflow builds and deploys changes pushed to `main`; it can also be started manually from the Actions tab. The default site URL is `https://nkube-fx.github.io/nkube-site/`.
