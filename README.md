# The Pink Stairs website

Live at **https://thepinkstairs.org**.

A standalone, responsive website with a homepage and six detail pages. The site uses plain HTML, CSS, and JavaScript with no runtime dependencies or build step.

## Preview locally

With Node.js installed, run these commands from this folder:

```sh
npm run dev
```

Open the printed local URL. To check the local links, anchors, assets, metadata, and JavaScript syntax:

```sh
npm run check
```

## Edit the site

- `dist/index.html`: homepage content.
- `dist/programs/`: Heart-to-Heart Letters, Cherry Venus Magazine, Women On The Rise, and Young Feminist’s Book Club pages.
- `dist/get-involved/`: internship and chapter pages.
- `dist/site.css`: colors, typography, layout, responsive styles, and transitions.
- `dist/site.js`: accessible program tabs, mobile navigation, smooth anchor navigation, and active navigation.
- `dist/motion.js` and `dist/motion.css`: viewport-triggered entrances, rolling impact digits, an observer-triggered hero exit, and motion fallbacks.
- `dist/fonts.css` and `dist/assets/fonts/`: locally hosted Google Fonts Latin subsets and their OFL licenses.
- `dist/assets/`: original logo, community images, and all 18 original partner/sponsor logos.
- `sources.json`: original content and asset sources.

## Functional scope

All internal navigation and program pages work within the website. Program actions connect to the organization's existing Google Forms, magazine PDF, Spotify show, YouTube episode, library listings, and chapter handbook. Contact links open an email app. The website does not create a new submission database or send any form responses itself.

Impact and partners occupy separate homepage sections. The program explorer supports arrow keys, Home, and End, and keeps a stable layout while changing features. With JavaScript disabled, all four program descriptions and their links remain available.

The existing internship pages contain past application dates, so the website offers an email inquiry for the next intake. The book club links to the library's event listings and offers an inquiry link; it does not claim a session is currently open. These labels can be updated when new dates are available.

Animations run once as each element enters the viewport. Impact digits roll upward, and the hero gently fades as it leaves. Animations respect the visitor's reduced-motion preference, including a preference change during an animation. Content and ordinary navigation remain available with JavaScript disabled. Visitor access is public. Canonical URLs, Open Graph URLs, robots.txt, and the sitemap use https://thepinkstairs.org. Both the root domain and www are configured on the website host.

The Sponsor us action opens a sponsorship email to thepinkstairs@gmail.com. The root domain and www DNS records point to the new host. Google Workspace email records and info.thepinkstairs.org forwarding remain unchanged. DNS and deployment details are recorded in [the domain connection guide](docs/domain-connection.md).

## Hosting and GitHub

This repository contains the site source and assets. The live website remains hosted through Sites; a GitHub push alone does not redeploy it. The existing Sites manifest is retained for maintenance. You can also host `dist/` with another static website provider.
