# Manfaat Hisham Portfolio

A framework-free portfolio built with plain HTML, CSS, and JavaScript. It is ready to host as a static site on GitHub Pages.

## GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push to `main` or run the **Deploy to GitHub Pages** workflow manually.

The workflow uploads the static site directly; Node, npm, Vite, and a build step are not required.

## Local preview

Serve the repository root with any static web server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Personal links

Replace the placeholder CV and email links in `index.html` and `script.js` when those details are ready. Logo files live in `assets/projects/` and use relative paths so project-site URLs work correctly.
