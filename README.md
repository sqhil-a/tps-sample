# The Pink Stairs website

Live at **https://thepinkstairs.org**.

A standalone, responsive website with a homepage and dedicated section and program pages. The site uses plain HTML, CSS, and JavaScript with no runtime dependencies or build step.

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
- `dist/about/`: mission, impact figures, and the team directory.
- `dist/programs/`: program overview plus Heart-to-Heart Letters, Cherry Venus Magazine, Women On The Rise, and Young Feminist’s Book Club pages.
- `dist/get-involved/`: opportunities, Frosted Gifts, and internship information.
- `dist/contact/index.html`: message form and social links.
- `dist/site.css`: colors, typography, layout, responsive styles, and transitions.
- `dist/site.js`: accessible program tabs, mobile navigation, smooth anchor navigation, and contact email composition.
- `dist/motion.js` and `dist/motion.css`: viewport-triggered entrances, an observer-triggered hero exit, and motion fallbacks.
- `dist/fonts.css` and `dist/assets/fonts/`: locally hosted Google Fonts Latin subsets and their OFL licenses.
- `dist/assets/`: transparent logo, favicon, community images, and all 18 original partner/sponsor logos.
- `sources.json`: original content and asset sources.

The transparent logo comes from the [Website asset folder](https://drive.google.com/drive/folders/16lEa824xA_KHV86XslJ0DQbW-N8hJvJS). The About page uses the [October 2026 impact figures](https://docs.google.com/document/d/1fYx0YRSql3Y2cALcCUS2ZK3sqo27HAIL7HPRWQ7uPAY/edit).

## Functional scope

Program links connect to the organization’s existing resources. The contact form opens an email draft addressed to thepinkstairs@gmail.com. Visitors send the draft from their email app.

Impact figures are on About us. Partners and sponsors are on the homepage. The program explorer supports arrow keys, Home, and End, and keeps a stable layout while changing features. With JavaScript disabled, all four program descriptions and their links remain available.

Internship and executive team applications are marked “Coming soon.” The book club links to the library’s event listings and offers an inquiry link.

Animations run once as each element enters the viewport. The homepage masthead gently fades as it leaves. Animations respect the visitor's reduced-motion preference, including a preference change during an animation. Content and ordinary navigation remain available with JavaScript disabled. Visitor access is public. Canonical URLs, Open Graph URLs, robots.txt, and the sitemap use https://thepinkstairs.org. Both the root domain and www are configured on the website host.

The Sponsor us action opens a sponsorship email to thepinkstairs@gmail.com. The root domain and www DNS records point to the new host. Google Workspace email records and info.thepinkstairs.org forwarding remain unchanged. DNS and deployment details are recorded in [the domain connection guide](docs/domain-connection.md).

## Replace before announcing applications or the team roster

- **Our team** — In `dist/about/our-team/index.html`, replace each “Names and headshots coming soon” list item with one item per executive. Save approved photos under `dist/assets/team/`. Use the same profile markup for each executive.

  ```html
  <li>
    <img src="/assets/team/example-name.jpg" alt="" width="64" height="64" loading="lazy">
    <div><h3>Full name</h3><p>Role</p></div>
  </li>
  ```

- **Application buttons** — In `dist/get-involved/index.html`, replace the marked comments with links when the organization provides public forms for Frosted Gifts, Cherry Venus, and the Ambassador Program. Add the corresponding links on the Frosted Gifts and Cherry Venus detail pages. Replace “Coming soon” with the approved application details when internship and executive applications open. Verify each form in a signed-out browser.
- **Heart-to-Heart Letters** — Restore the submission link in `dist/index.html`, `dist/programs/index.html`, and `dist/programs/heart-to-heart/index.html` once a public form is available.
- **Contact** — When an approved submission endpoint is available, set the form’s `action` in `dist/contact/index.html`, remove `data-email-compose` and `enctype="text/plain"`, and update the helper and button text. Verify a test message arrives before switching from email drafts.

## Hosting and GitHub

This repository contains the site source and assets. The live website remains hosted through Sites. Publishing changes requires a separate Sites deployment. The existing Sites manifest is retained for maintenance. You can also host `dist/` with another static website provider.
