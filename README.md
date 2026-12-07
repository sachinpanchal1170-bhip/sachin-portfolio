# Sachin Panchal — Portfolio

Personal portfolio built with React 19, TypeScript and Vite, Tailwind CSS v4, Three.js (React Three Fiber/Drei),
Framer Motion and Lucide icons. It deploys as a static site.

## Run locally
```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

| Script | What it does |
|---|---|
| `npm run images` | Rebuilds the portrait crops and the social share card from `src/assets/source/sachin-photo.*` |
| `npm run screens` | Re-captures screenshots of the live demos into `public/images/projects/` (uses your installed Chrome) |

## Configuration (environment variables)
Copy `.env.example` to `.env` for local use. On Vercel or Netlify, add the same variables under
**Settings → Environment variables**, then redeploy. Nothing here is secret.

| Variable | Needed for | Without it |
|---|---|---|
| `VITE_SITE_URL` | Canonical URL, `og:url`, absolute share-image URL, `sitemap.xml` | Those tags are left out. Link previews may not show the image. |
| `VITE_FORMSPREE_ID` | Contact form sending messages | The form shows a "not connected yet" note and an **Email me** button |

### Setting up the contact form (Formspree)
1. Create a free account at formspree.io and click **New form**. Use the email address you want messages delivered to.
2. Copy the form ID: the part after `/f/` in the endpoint (`https://formspree.io/f/abcdwxyz` → `abcdwxyz`).
3. Set `VITE_FORMSPREE_ID=abcdwxyz` locally and in your host, then rebuild or redeploy.
4. **Test it:** send a message from the live site, then confirm it arrives. Formspree asks you to confirm the
   first submission by email.
5. Optional: in Formspree's form settings, turn on reCAPTCHA or Formspree's spam filtering and restrict the allowed domain.

The form validates name, email, subject and message. It shows a loading state, a success screen and readable
errors. On failure it keeps the typed message and offers email instead. Spam protection on the site side: a
hidden honeypot field (`_gotcha`), a minimum fill time and a 30-second resend cooldown.

## Updating content
All copy is in **`src/data/content.ts`**: profile and contact, hero, about, skills, experience, projects
(case studies), GitHub repositories, process, education and certificates.

### Project screenshots
- Store images as `.webp`, about 1600 px wide for desktop and 780 px for mobile, in `public/images/projects/`.
- In the project's `shots` array in `content.ts`, add `{ src, alt, device: 'desktop' | 'mobile', caption }`.
  The first desktop shot becomes the cover. The first mobile shot sits in the phone frame. The rest go in
  the case study's gallery.
- Projects with an empty `shots` array show a typographic cover (`coverWords`) marked "No public screenshots", plus the
  project's `privacyNote`. **Never put an unrelated or mocked-up image there.**
- Each project opens as its own page at `#/work/<id>` (see `src/pages/CaseStudy.tsx`). Projects are grouped by
  `group` (`professional`, `personal`, `independent`) in the order of `projectGroups`.
- Screenshots of the deployed demos come from `npm run screens`. Add new targets to `scripts/capture-screens.mjs`.

### Links
- `repo` / `live` on a project set its Source code and Live demo buttons. When there's no public repo, leave them out
  and explain why in `privacyNote`; never point to the GitHub profile as a stand-in.
- The GitHub section shows the curated `repos` list from `content.ts`. When the GitHub API answers, it adds
  each repo's "Updated" date and any new public repositories (cached per browser session). If the API is down or
  rate-limited, the curated list still shows. No stars or counts are displayed.

### Other
| To change… | Edit |
|---|---|
| Résumé PDF | put the PDF in `public/` and update `profile.resume` in `content.ts` to its file name |
| Colours, fonts | the `@theme` block in `src/index.css` |
| Page title, description, structured data | `index.html` |
| Portrait | replace `src/assets/source/sachin-photo.*`, adjust `crop` in `scripts/prepare-images.mjs`, run `npm run images` |

## 3D hero and your personal model
The hero shows your photograph on a lit 3D panel. It is a photo, not a 3D model of you. To use a real model,
put a GLB at `public/models/sachin.glb`; see **`docs/3D-AVATAR.md`**.
Without WebGL, or with *reduced motion* turned on, a static portrait is shown instead.

## Deploying
**Vercel** (`vercel.json` included): push to GitHub, then *Add New → Project → Import* on vercel.com.
Settings are detected (build `npm run build`, output `dist`). Add the environment variables and deploy.

**Netlify** (`netlify.toml` included): *Add new site → Import an existing project*, pick the repo, add the
environment variables and deploy.

**After the first deploy:** set `VITE_SITE_URL` to the live URL (or your custom domain) and redeploy.
This enables the canonical tag, `og:url`, absolute image URLs and the sitemap. Then check a link preview, for
example by pasting the URL into a LinkedIn post draft.

## Structure
```
src/
  data/content.ts            ← all copy, projects, repositories
  sections/                  ← Hero, About, Principles, Skills, Experience, Projects, GitHub, Process, Education, Contact, Footer
  components/
    three/                   ← HeroScene (lazy-loaded), PortraitSlab (photo + shader), Avatar (GLB loader), pointer
    ContactForm.tsx, DeviceFrames.tsx, ProjectCover.tsx, Nav.tsx
    ui/                      ← Reveal, TiltCard, SectionHeading, ScrollProgress, BrandIcons
  hooks/                     ← active section, media queries, WebGL detection
public/
  images/ (portrait, og-card, projects/), models/, favicon, manifest, résumé
scripts/                     ← prepare-images, capture-screens
```

## Notes
- The Three.js bundle (~290 KB gzipped) is code-split and loads after the page. The canvas pauses once the
  hero scrolls out of view, and mobile gets a lighter scene with no shadows.
- The browser console shows one warning from the 3D library itself (`THREE.Clock … deprecated`). It's harmless,
  and will go away once React Three Fiber updates.

## Open items (need Sachin's confirmation)
- **Repositories held back:** the GitHub section shows only the allowlist in `repos` (`content.ts`), currently
  `Projects` and `generalfaq`. Other public repositories are deliberately left out until their permission,
  confidentiality or security questions are resolved. Their notes and screenshots are kept outside this project
  folder (in `../_held-assets/`), so they are not built, committed or uploaded. Don't copy them back without approval.
- **Domain:** see `docs/DOMAIN.md`. Nothing purchased; nothing deployed.
- **Projects held back:** two case studies are left out of the Projects section until client permission is
  confirmed or security fixes are done. Their entries, illustration and screenshots are kept in `../_held-assets/`
  (outside this folder, not built or committed), with restore steps.
- **Business Data Scraping Automation** is labelled neutrally as "Project" until its context is confirmed.
- The résumé PDF in `public/` still shows the full legal name in its header; the website uses "Sachin Panchal".
