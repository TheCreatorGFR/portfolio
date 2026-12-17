# TESTING.md

Test plan for the portfolio site. Each test has a **Local result** (run on the local files at phone width 375px and laptop width 1280px in Chrome, plus an automated axe-core accessibility scan) and a **Live result** (to be run on the GitHub Pages site). Local Lighthouse (Accessibility) scores were measured by running Lighthouse against the same files served on localhost. The Live result column is filled in after re-running the tests on the GitHub Pages site.

Live site: https://TheCreatorGFR.github.io/portfolio/

| ID | Testing | Steps | Expected | Local result | Live result |
|----|---------|-------|----------|--------------|-------------|
| T1 | Nav links on Home | Open Home. Click Home, About, Projects, Skills, Contact in turn | Each link opens the right page; current page is highlighted | Pass | Pass (live site, 2026-12-17) |
| T2 | Nav links on About | Open About. Click all five nav links | Each link opens the right page | Pass | Pass (live site, 2026-12-17) |
| T3 | Nav links on Projects | Open Projects. Click all five nav links | Each link opens the right page | Pass | Pass (live site, 2026-12-17) |
| T4 | Nav links on Skills | Open Skills. Click all five nav links | Each link opens the right page | Pass | Pass (live site, 2026-12-17) |
| T5 | Nav links on Contact | Open Contact. Click all five nav links | Each link opens the right page | Pass | Pass (live site, 2026-12-17) |
| T6 | Page links and images | On every page, click each in-page link (cards, project buttons, email) and look at every image | Links open the correct destination; all images load | Pass | Pass (live site, 2026-12-17) |
| T7 | Every page on a phone-sized screen | Set window to 375px wide. Open all five pages and scroll down | No sideways scrolling; text readable; images fit | Pass | Pass (live site, 2026-12-17) |
| T8 | Every page on a laptop | Set window to 1280px wide. Open all five pages | Layout uses columns; full nav bar visible; no sideways scrolling | Pass | Pass (live site, 2026-12-17) |
| T9 | Mobile menu opens and closes | On a phone-sized screen, click Menu, then Close; open it again and press Esc | Menu opens showing all five links, closes with the button and with Esc, and the button's label changes | Pass | Pass (live site, 2026-12-17) |
| T10 | Menu hidden on laptop | At laptop width, look at the header | Nav links are always visible and the Menu button is hidden | Pass | Pass (live site, 2026-12-17) |
| T11 | Dark mode toggle | Click "Dark mode", then reload the page, then click "Light mode" | Colors switch; choice is remembered after reload; switches back | Pass | Pass (live site, 2026-12-17) |
| T12 | Contact form - invalid input | On Contact, click Send with empty fields. Then enter name "Sam", email "bad", message "short" and click Send | Error text appears under each bad field; focus moves to the first bad field; nothing is sent | Pass | Pass (live site, 2026-12-17) |
| T13 | Contact form - valid input | Enter name "Sam", email "sam@example.com", message "Hello, nice site!" and click Send | Errors clear, a thank-you message appears and the email app opens with the message filled in | Pass | Pass (live site, 2026-12-17) |
| T14 | Keyboard navigation | On each page press Tab repeatedly, use Enter on links and buttons | Focus goes in a logical order with a visible outline; skip link appears first; Enter activates links and buttons | Pass | Pass (live site, 2026-12-17) |
| T15 | Browser console | Open DevTools Console on every page, use the menu, theme toggle and form | No errors | Pass | Pass (live site, 2026-12-17) |
| T16 | Automated accessibility scan (axe-core) | Run axe-core on all five pages in light and dark mode | No violations | Pass | Pass (live site, 2026-12-17) |
| T17 | Lighthouse Accessibility - Home | Chrome DevTools > Lighthouse > Accessibility on the live Home page | Score 90 or higher | Pass (score 100) | Pass (score 100, PageSpeed Insights, 2026-12-17) |
| T18 | Lighthouse Accessibility - About | Same, About page | Score 90 or higher | Pass (score 100, PageSpeed Insights, 2026-12-17) |
| T19 | Lighthouse Accessibility - Projects | Same, Projects page | Score 90 or higher | Pass (score 100, PageSpeed Insights, 2026-12-17) |
| T20 | Lighthouse Accessibility - Skills | Same, Skills page | Score 90 or higher | Pass (score 100, PageSpeed Insights, 2026-12-17) |
| T21 | Lighthouse Accessibility - Contact | Same, Contact page | Score 90 or higher | Pass (score 100, PageSpeed Insights, 2026-12-17) |

## Failed tests and re-runs
Record any failure here with the fix and the second result.

| ID | First result | Fix made | Re-run result |
|----|--------------|----------|---------------|
| | | | |
