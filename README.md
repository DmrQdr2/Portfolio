# Portfolio

My personal IT and software portfolio, built to show real coursework and projects to apprenticeship and internship employers, not a template.

**Live site:** https://dmrqdr2.github.io/Portfolio/

## What it is

A single-page site covering experience, education, featured projects, and technical skills, with a contact section at the bottom. Dark mode by default, with a light mode toggle that remembers your choice.

## Built with

- Semantic HTML5
- Modern CSS: custom properties for theming, Grid and Flexbox for layout, no preprocessor
- Vanilla JavaScript: no frameworks, no build tools, nothing to install

This was a deliberate choice. The site is meant to be hosted directly on GitHub Pages with zero build step, and to load fast with nothing to compile or bundle.

## Structure

```
index.html    – all page content and markup
styles.css    – design tokens (colours, type, spacing) and every component style
script.js     – theme toggle, mobile nav, copy-email button
```

## Features

- Light/dark theme toggle, stored in `localStorage` so it persists between visits
- Mobile nav that collapses into a hamburger menu under 680px
- A one-click "copy email" button on the contact section, with a clipboard fallback to a `mailto:` link for older browsers
- Fully keyboard accessible, with visible focus states and a skip-to-content link

## Running it locally

No build step needed. Clone the repo and open `index.html` directly, or serve the folder with any static file server:

```
git clone https://github.com/DmrQdr2/Portfolio.git
cd Portfolio
```

## Updating it

Each project card links to its own repo where possible. When I finish something new, it goes into the `project-grid` in `index.html` alongside the others, with a short description of the problem, the tech used, and what I actually learned building it rather than a generic summary.
