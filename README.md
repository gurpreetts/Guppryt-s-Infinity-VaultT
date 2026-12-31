# Marvel Vault — Action Figure Archive

A static collector showcase website for Marvel action figures, ready for zero-build hosting on **GitHub Pages**.

## Features

- **Museum-Grade Dark Showcase** with spotlight carousel and hero stats bar
- **Interactive Collection Grid** with live search, series filter pills, scale dropdown, and sorting
- **Full Spec Detail Modal** showing articulation points, materials, included accessories, display tips, and prev/next navigation
- **Saved Wishlist Drawer** persisted in `localStorage` with estimated total value and one-click **Copy as Markdown**
- **Interactive Shelf Fit Guide** comparing `1/12`, `1/6`, and `1/4` scale figures against your shelf height

## Project Structure

```text
marvel-action-figures/
├── index.html
├── styles.css
├── app.js
├── assets/                  # Studio action figure images
├── .nojekyll                # Serve static files directly on GitHub Pages
└── .github/workflows/
    └── deploy.yml           # Auto-deploy to GitHub Pages on push to main
```

## Customizing Figures

Open `app.js` and edit the `FIGURES` array to add, remove, or update characters, scales, prices, or accessories. Place any new images inside `assets/` and use relative paths like `assets/my-figure.png`.

## Publishing to GitHub Pages

1. Create a public GitHub repository (for example, `marvel-action-figures`, or `gurpreetts.github.io` for a personal root site).
2. Upload all files in this folder (including `.nojekyll`, `assets/`, and `.github/workflows/deploy.yml`).
3. In your repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions** (or **Deploy from a branch** → `main` / `/ (root)`).
5. Your site will be live at `https://gurpreetts.github.io/marvel-action-figures/` (or `https://gurpreetts.github.io/` for a root repo).
