# The Quiet Path

ARCKER’s bilingual static game website uses HTML, CSS, vanilla JavaScript, Web Audio, local WOFF2 fonts and WebP illustrations. No build or package installation is required.

## Local preview

Run `python3 -m http.server 8000` from the project root and open http://localhost:8000/. To check the project path, serve the parent directory and open the folder named `the-quiet-path-website`.

## Editing

Edit English page content in index.html and matching Persian keys and dynamic labels in app.js. Update the scenes list and both languages’ descriptions together. Keep artwork in art/ and animation layers in art/layers/. Keep font licenses with the fonts. Adjust layout in style.css and input-driven effects in motion.js.

Only use confirmed public receiving information in payments.js. If a wallet changes, replace its PNG in qr/ and decode it to verify the exact address. The card option needs both the holder and number.

## GitHub Pages

Publish the project files at the root of the main branch of 42CX32/the-quiet-path-website. Select main and the root directory as the GitHub Pages source. Check https://42cx32.github.io/the-quiet-path-website/ in both languages, including navigation, mobile controls, gallery and clipboard. For a source archive run `zip -r quiet-path.zip *.html *.css *.js *.svg *.md art fonts qr` in the project root.
