# Discover ITBA at NAIT

> [!IMPORTANT]
> **Published site** · [https://itba.ca/](https://itba.ca/)

Astro + MDX source for the NAIT-ITBA program discovery hub.

## Develop

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

The development server prints its local URL. Before publishing:

```sh
npm run check
npm run build
npm run preview
```

Astro generates static HTML in `dist/`. No server runtime, database, account system, or client-side framework is required.

## Edit content

- `src/pages/index.mdx` — discovery landing page.
- `src/pages/upgrade-your-skills.mdx` and `src/pages/start-your-career.mdx` — audience pathways linked from the homepage hero: working professionals upgrading their industry skills (the hero's primary, yellow button) and recent graduates exploring a diploma. Both route visitors to existing site resources and to NAIT for program, admission and delivery details.
- `src/pages/business-analysis.mdx` — illustrative walkthrough and an example of long-form MDX authoring.
- `src/pages/our-identity.mdx` — prospective-student adaptation of `brightspace/pages/ITBA2006/ITBA2006-identity-statements.html` in the course-development repository; professional source links and connections to the exemplars.
- `src/pages/your-success.mdx` — the program's study-strategy and portfolio message. The primary tool is the ITBA Study Desk, a private Obsidian vault; `https://start.itba.ca/` (source: `NAIT-ITBA/itba-obsidian-vault`) owns the download, tour and setup steps, so link there instead of repeating them. Notion is an alternative for students who already know it; its maintained template link is `https://qr.codes/np6WgU`. Keep the two kinds of vault distinct: the personal study vault needs no GitHub, while many assignments are separate Obsidian vaults whose submissions are managed through GitHub (setup steps are on the Brightspace **Setting Up Obsidian** page). Do not promise outcomes or mirror a feature inventory.
- `src/pages/faq.mdx` — question-led directory of authoritative references. The maintained `FAQ - ITBA.docx` in the `006 Open House Materials` library guides the questions and grouping; the original DOCX stays in its library. Link directly to NAIT and IIBA under the relevant question instead of copying their answers or figures into the site.
- `src/components/FaqItem.astro` — native, keyboard-accessible question disclosure; no JavaScript required.
- `src/pages/exemplars.mdx` — fictional room-booking case with stakeholders, requirements, risk analysis, and separately supplied Camunda/Trello examples.
- `src/diagrams/*.mmd` — editable Mermaid organization, context, and cause-and-effect diagrams. `MermaidDiagram.astro` renders them in the browser and exposes the source for readers; diagram code is bundled locally, not loaded from a CDN.
- `src/layouts/PageLayout.astro` — reusable layout for additional MDX pages. Use `layout`, `title`, `description`, and optional `eyebrow` in frontmatter, following the walkthrough.
- `src/layouts/BaseLayout.astro` — document metadata, Adobe Fonts embed, header, and footer.
- `src/styles/global.css` — shared design tokens, typography, layout, and responsive styles.
- `src/assets/` — source images optimized by Astro at build time.
- `public/favicon.svg` — plain “BA” browser-tab icon in the site colours; not a NAIT mark.

Internal links start at `/`, because this repository is the organization's root website. Do not set an Astro `base` to the repository name. `site` is configured as `https://nait-itba.github.io`.

The room-booking scenario is fictional. Present it to visitors as one everyday example of an approach that applies in any industry, not as the program's subject; keep headings and framing generic ("A better outcome…"). Program details, admission requirements, tuition, and dates link to the official NAIT program page rather than duplicating information that changes.

Content rule: when an authoritative external source maintains the information, link to it under the relevant FAQ question. Do not hard-code program duration, course counts, workload, admission availability, contact details, salary figures, survey statistics, or other externally maintained answers. Use descriptive link labels and identify membership requirements. [IIBA’s 2026 public highlights](https://www.iiba.org/career-resources/the-global-state-of-business-analysis/the-global-state-of-business-analysis-reports-and-surveys/the-global-state-of-business-analysis-2026/) are accessible without signing in; the complete report is a membership benefit. The website links to the public overview and does not host the report.

## Branding and source assets

Brand reference: [NAIT IT Business Analysis](https://nait.ca/itbusiness), inspected November 11, 2026; redirects to `https://www.nait.ca/programs/it-business-analysis`.

- **Headings:** Industry Regular/Bold, using the site owner's supplied Adobe Fonts web project: `https://use.typekit.net/qec7wiv.css`. Its current CSS uses `font-display: auto`; the project owner can select Swap in Adobe Fonts. Font files are served by Adobe and are not copied into this repository.
- **Body:** Source Sans 3, self-hosted through `@fontsource/source-sans-3`; Latin 400, 600, and 700. This also supplies the fallback if Industry cannot load.
- **Colours:** Midnight `#002d74`, Ook Blue `#00a0df`, and Sky `#005cb9`. Bright blue is an accent; darker blue is used for readable text on white.
- **Logo:** None. The site is an internal ITBA hub: it presents ITBA information and links out to NAIT-branded materials. Do not add the NAIT logo or shield, including as the browser-tab icon. The header and footer state the site’s role in text; fonts, colours and messaging carry the identity.
- **Photography:** [Program-page image](https://assets-us-01.kc-usercontent.com/d6a9597f-2e6e-0006-ad27-50e384133464/bcc04eaf-d5da-4f4f-a09f-b44bd8b041b0/it-business-analysis-1920x1080.jpg). Retained locally and optimized into responsive WebP images.

NAIT branding and photography retain their existing ownership and usage restrictions. Public repository visibility does not grant a license to reuse them. Dependencies and fonts retain their respective licenses.

## Hosting and publication

The public repository is `NAIT-ITBA/nait-itba.github.io`. In repository **Settings → Pages**, set the publishing source to **GitHub Actions**.

- Pull requests run Astro diagnostics and a production build.
- Pushes to `main` run diagnostics, build, upload the static artifact, and deploy to the `github-pages` environment.
- Deployment can also be triggered manually from Actions.
- The checked-in lockfile pins npm dependencies; CI uses `npm ci`.

Only files in the generated `dist/` artifact are deployed. Other organization repositories are not imported, listed, or published by this site.

## Public content and visitor requests

Keep internal planning, student records, consent records, credentials, and unapproved student material outside this public repository. Review program wording and media before adding them.

The site itself has no forms or analytics. Assets, body fonts, and the Mermaid renderer are served from the site. The Exemplars page uses client-side Mermaid rendering and explicitly requested third-party Camunda and Trello iframes, and the homepage embeds the program introduction from NAIT’s YuJa video service (`src/components/IntroVideo.astro`); those providers control their own network requests, cookies and access requirements. The Trello iframe uses its compact `.html` preview because its full board page blocks framing; a direct board link is always present. **Industry loads from Adobe Fonts**, including Adobe's stylesheet/font network requests.

> [!IMPORTANT]
> GitHub Pages also logs visitor IP addresses for security. Do not describe the hosting arrangement as collecting no data.

`PrivacyNotice.astro` displays a hosting privacy acknowledgement on the first page visited. “I understand and continue” saves a versioned flag in `sessionStorage`, suppressing the dialog for subsequent pages and reloads in that tab session. This acknowledges collection that already occurs on the initial request; it does not enable or disable GitHub logging. If browser storage is blocked, the notice can still be dismissed but returns on the next page. With JavaScript disabled, a static notice is shown. The notice links directly to GitHub Pages data collection documentation and GitHub's Privacy Statement.

The exemplar case, people, organizations, requirements, success targets, causal hypotheses and risk ratings are fictional teaching material. The two supplied embeds are separate examples, not evidence for the fictional case. IIBA's requirements-type visual is linked at its official PDF URL with attribution; it is not copied or rehosted. Keep future externally maintained facts linked to their authoritative source.

The website supports public program discovery; official NAIT pages remain authoritative for program and admissions information.
