# Hanuman Theme Website

A responsive, dependency-free landing page inspired by Nord's information architecture, with original Hanuman Theme branding and palette.

## Local preview

Open `index.html` directly, or run `python3 -m http.server 8000` in this directory and visit `http://localhost:8000`.

## GitHub Pages

1. Create a public GitHub repository (for example, `hanumantheme/web`).
2. Commit the contents of this directory to its `main` branch, including `.github/workflows/deploy.yml`.
3. In repository **Settings → Pages**, select **GitHub Actions** as the build/deployment source.
4. The workflow publishes the site at `https://hanumantheme.github.io/web/` if the repository belongs to the `hanumantheme` organization. Replace links in `index.html` if using another owner.
5. For a root URL, instead create an organization repository named `hanumantheme.github.io`.

**Note:** The application port cards are explicitly marked as planned. GitHub organization links are placeholders until the organization is created.

## Palette previews

The Dark and Light buttons and the page theme switch update the site, editor, and 13 palette colors together. Both controls use the same saved theme. See `dark.palette` and `light.palette` in `palette.json` for the eight accents and five interface colors in each group.

## Base color tokens

- Saffron `#E9A05B`
- Surya `#E5C77A`
- Akash `#83B4D8`
- Vanara `#8CBFA0`
- Agni `#E98780`
- Kamal `#DB95B8`
- Jamun `#B39DDB`
- Sagar `#76C6C1`
- Megh `#D7DEE5`
- Dhund `#A7B5C2`
- Shila `#344454`
- Ratri `#202D3A`
- Dhaval `#F5F3ED`

## Soft Palette v2

The site now uses softened brand tokens for UI surfaces and editor previews. Dark mode uses slate navy (`#202D3A`) with cool off-white text (`#D7DEE5`); light mode uses warm ivory (`#F5F3ED`) with slate text (`#344454`).

Light-mode syntax highlighting uses darker role variants for legibility: orange `#AC622E`, blue `#356D9C`, green `#397950`, and gold `#926C25`. The original colorful Hanuman portrait remains the brand artwork.

The GitHub Actions workflow is included but publishing requires uploading this folder to your repository and enabling GitHub Pages.
