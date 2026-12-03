# Offcut Grove

A responsive, single-page video editor portfolio with a high contrast, pixel-art grove. Four labeled apples on the tree navigate to the portfolio sections, with a short arcade loading screen at entry. It uses plain HTML, CSS, and JavaScript, so there is no build step or package installation.

## Run it

Open `index.html` in a modern browser. For local hosting, serve the `outputs` folder with any static file server, or upload its contents to a static host. The page loads two fonts from Google Fonts; it falls back to system fonts when offline.

## Make it yours

- In `index.html`, edit the About paragraph, site name, page title, and contact section.
- In `script.js`, replace the `projects` entries with your real project titles, formats, dates, and descriptions. The illustrated cards are placeholders; you can swap each `.project-art` for a thumbnail image.
- Replace `hello@example.com` in `index.html` with your email address.
- Edit `styles.css` to adjust the palette, typography, and layout.

The project content is intentionally sample copy and makes no claims about the editor's biography, clients, or credits.

## Stack and AI iteration

The prototype uses semantic HTML for sections and links, CSS Grid and custom properties for responsive layout and the pixel-art theme, and a small vanilla JavaScript file for project cards and the mobile menu. No framework is needed for this scope.

To iterate with an AI coding assistant, open this folder as the workspace and ask for one concrete change at a time (for example, “replace the project cards with three responsive thumbnail images; preserve keyboard accessibility”). Include your actual titles, images, and contact details in the prompt. Preview `index.html` after each change.
