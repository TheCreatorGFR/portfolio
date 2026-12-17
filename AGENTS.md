# AGENTS.md

Codex: read this file before every task and follow it.

## What this site is
A static personal portfolio for Matthias Ceus, a Software & Data Engineering student at NJIT. It is hosted on GitHub Pages from the `main` branch, root folder.

Pages (all in the repo root, all linked from the nav on every page):
- `index.html` - Home: short intro and links to other pages
- `about.html` - About Me: background, education, experience, interests
- `projects.html` - Projects: three projects with image, description and link
- `skills.html` - Skills: technical skills and strengths
- `contact.html` - Contact: email, links and a validated contact form

## Design
- Style: clean, modern, card-based layout with generous spacing; rounded corners and soft shadows.
- Colors (CSS variables in `css/style.css`): indigo primary `#3b3fd8`, burnt-orange accent `#b45309`, light background `#f6f7fb`, dark navy text `#1b2033`. Dark mode swaps these variables.
- Fonts: headings `Trebuchet MS`, body `Segoe UI`, with system fallbacks. No web fonts, no CDN links.
- Layout: mobile first; media queries at 700px (two columns) and 820px (full nav bar) and 1000px (three columns).
- Contrast must meet WCAG AA in both light and dark mode.

## Rules
- Plain HTML, CSS and JavaScript only. No frameworks, no libraries, no build tools, no npm.
- One external stylesheet (`css/style.css`) and one script (`js/main.js`). No inline `style=` attributes and no inline `<style>` blocks.
- Use relative file paths only (for example `css/style.css`, not `/css/style.css`) so the site works on GitHub Pages and when opening `index.html` directly.
- Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`). Exactly one `<h1>` per page; headings in order.
- Every image needs meaningful `alt` text and each image file stays under 500 KB.
- Every interactive element must work with the keyboard (Tab and Enter) and have a visible focus style.
- No API keys, passwords or tokens. Never add a phone number or home address.
- No console errors. Do not add placeholder text such as "lorem ipsum".

## Git
- Do one task at a time.
- After each task, commit with a clear message (for example `Add Skills page with progress bars`), then push to `origin main`.
- To undo a change, revert the commit. Never use `git reset` or force push.

## Testing
Before finishing a task, open the changed page at phone width (about 375px) and laptop width, check for sideways scrolling, and tab through it. Record results in `TESTING.md`.
