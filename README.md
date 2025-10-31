
# Product Page Demo (Vanilla HTML/CSS/JS)

## Overview
A single-product page demo built with **vanilla HTML, CSS and JavaScript** that mimics common Shopify theme behaviour. Fully responsive and modular — includes features like image gallery, size chart modal, variant swatches, compare colours modal, recommended "pair well with" row, product bundle, tabs, related products, plus small bonus features: image zoom on hover and localStorage persistence of selected colour/size.

## Features Implemented
- Scrollable thumbnails and main image; clicking thumbnails updates main image.
- Size Chart modal (dismissible via close button, overlay click, and ESC key).
- Colour swatches and size selection; selected values persist to localStorage.
- "Compare Colours" modal allowing selection of multiple colours for side-by-side visual comparison.
- "Pair well with" horizontal scrollable product row with Add button simulation.
- Static product bundle with combined total and "Add Bundle to Cart" button.
- Tabs: Description, Product Information, Shipping Details (pure JS).
- Related products grid (4 items) with badges.
- Accessibility considerations (aria attributes, focus states), responsive layout, micro-interactions.
- Bonus: basic image zoom on hover and localStorage persistence.

## Folder Structure
```
product-page-demo/
  index.html
  css/styles.css
  js/main.js
  assets/*.svg
  README.md
```

## How to run locally
1. Unzip the folder (or clone the repo if provided).
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge).
3. No build tools required — plain static site.

## Notes
- All images are placeholders (SVG) included in `assets/`.
- This is a frontend-only demo; "Add to cart" and bundle functions are simulated with alerts.
- Feel free to replace placeholder images with real product images and wire up a backend/cart system when ready.
