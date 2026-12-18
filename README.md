# Jellyfolio

Raj Aryan’s personal profile presents a MERN Stack Developer role and exactly three skills. Visitors can switch themes or download a contact card. React and React DOM are the only runtime dependencies. Vite builds the static site, including the local Manrope font and SVG artwork.

## Run locally

Use Node.js 22.12+ and npm. From the repository root run

```sh
npm ci
npm run dev
```

Open the address printed by Vite. For checks and a local production preview run

```sh
node --test vcard.test.js
npm run build
npm run preview
```

Deploy the generated dist directory at the site root. This repository contains the source.

## Design and implementation

- Edit src/config/profile.js for the name, role, three skills and optional email and portfolio. Empty fields are omitted. Only add details suitable for public distribution.
- index.html applies the saved preference or system theme before rendering. src/App.jsx handles explicit changes. Blocked storage leaves the toggle usable until reload.
- src/components contains the profile, toggle, icons, jelly and curtain. The 1.5-second reveal uses two translating panels and staggered entrances. Focus or pointer input dismisses it. A 1.75-second fallback covers missing animation events.
- src/styles.css controls responsive layout, themes and motion. The small SVG outline morphs while transforms handle bounce and scale. src/utils/motion.js schedules pointer updates by animation frame. Reduced motion skips the intro and movement.
- src/utils/vcard.js validates optional fields, escapes text and folds lines by UTF-8 length. It downloads a local Blob via a temporary URL and revokes it afterward. Feedback confirms generation only. The browser controls saving. Structured names assume the first word is the given name.

## Production preview checks

Chrome automation used Playwright outside the app. The included Node tests cover serialization, field validation and Unicode folding.

| Case | Expected | Observed | Status |
|---|---|---|---|
| Identity | Configured name and role | Raj Aryan, MERN Stack Developer | Pass |
| Skills | Exactly three | React.js, Node.js & Express.js, MongoDB | Pass |
| Light to dark | Dark after Enter | Dark applied | Pass |
| Dark to light | Light after Enter | Light applied | Pass |
| Persistence | Retain explicit choice | Both choices survived reload | Pass |
| System preference | Match first visit | Both emulated preferences matched | Pass |
| Restricted storage | Toggle remains usable | Switched with storage access throwing | Pass |
| Download | Named file | Chrome received Raj-Aryan.vcf | Pass |
| File structure | Version, name, role, terminator | 3.0, N, FN, TITLE and END present | Pass |
| Generation error | Visible failure message | Forced URL creation failure showed feedback | Pass |
| Reveal | Panels move then detach | Confirmed at 375 and 1440 in both themes | Pass |
| Layout | No horizontal overflow | Passed at 320, 375, 390, 768, 1024, 1440 and 1920 in both themes | Pass |
| Keyboard | Visible focus and activation | Tab, Space and Enter exercised | Pass |
| Motion | Respect preferences and recover | No reduced-motion animations, disabled animation fallback worked | Pass |
| Input | Hover and touch feedback | Mouse tracking and emulated tap transitions observed | Pass |
| Console | No errors | Missing favicon fixed, clean rerun | Pass |
| Accessibility | No automatic violations | axe found zero at 1920 in both themes | Pass |
| Build | Static assets generated | Vite completed, JS 72.08 kB gzip | Pass |
| Native contact import, physical phones, screen readers, Lighthouse | Independent checks | Unavailable or outside this run | Not Tested |

The automated checks do not establish WCAG compliance. Browser and contact app behavior may differ. No performance score was measured.
