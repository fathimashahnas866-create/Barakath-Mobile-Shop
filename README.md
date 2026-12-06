# Barakath Mobile Shop

A responsive, static storefront built with HTML, CSS, and JavaScript. It can be hosted on GitHub Pages without a build step, server, or API keys.

## Preview locally

Open `index.html` in a browser. For a local server, use the editor's static preview feature or any simple static file server.

## Update before publishing

- In `script.js`, set `SHOP_WHATSAPP` to the shop's country code and phone number using digits only (for example, `94771234567`). Until then, the contact button shows that the number is coming soon.
- Update the product descriptions and service list in `index.html` to match current stock and repair services.
- Add the shop's address, opening hours, and real contact details when available.
- Google Fonts are optional; the CSS includes generic sans-serif fallbacks.

## Publish with GitHub Pages

1. Put these files at the root of the GitHub repository.
2. In the repository settings, open **Pages** and choose the branch and `/ (root)` folder.
3. Save and wait for GitHub Pages to publish the site.

All page assets use relative paths, so the site works from a project subpath as well as a custom domain.
