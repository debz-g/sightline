---
name: ui-web
description: Web rules for sites and web apps (React, Vite, Next, Tailwind v4, Motion). Load it from ui-design once the project is known to be web; it is not a starting point on its own. Covers the anti-slop floor, Hallmark themes as materials, interface guidelines, web motion and accessibility, the 21st.dev component shelf and Hairline line figures.
whenToUse: Inside a ui-design run on a web project (package.json with React/Vite/Next), or when reviewing a web page's build quality.
---

# UI web

Run the `ui-design` process first (idea, real products, mockup, approval). This skill is only how to build it well on
the web. Never apply these rules to a Compose app.

## Stack defaults
Vite or Next with React, TypeScript, Tailwind v4 (`@theme` tokens), Motion for animation, Radix for dialogs and
menus, lucide-react icons. Fonts self-hosted via `@fontsource` (OFL) or Fontshare (check its licence in
`ui-design/sources.md`). Follow the project's own stack where it differs.

## Build rules
1. **The Floor** (`hallmark/floor.md`): 16 non-negotiables against generated-looking pages: tokens for every colour
   and font, no `transition: all`, `overflow-x: clip` on html and body, focus-visible everywhere, reduced-motion
   fallbacks, no invented metrics or testimonials, no eyebrows or tracked-caps labels, no purple-to-blue gradients,
   no card in a card, no emoji icons, the hero fits 1280×800, a capped centred container. Read it before building.
2. **Interface guidelines** (`vercel-interface-guidelines.md`): forms, focus, hit areas, input font ≥16px on phones,
   URL reflects state, loading buttons keep their label, `overscroll-behavior`, no layout shift. Use it as the build
   checklist and in review.
3. **Craft** (`ui-design/checklist.md`) applies as always.

## Materials: Hallmark themes
`hallmark/themes/` holds 50 themes (Hallmark, MIT). Each is one markdown file plus a `.jpg` preview: paper, ink,
faces, rules, radius, depth, texture, controls, motion and voice. A theme is a **material, not a layout**. Use them
when a page has no existing brand: look through the previews, pick two or three whose `keywords` and `material` fit
the direction, and show them as part of the mockup step. `index.json` lists every theme's header. Hallmark's scripts
(deal, scaffold, sloplint) aren't installed; choose and apply by hand.

## Motion
- Use the installed skills **`animate`** (decide, then build one animation) and **`animation-performance`** (stay in
  the frame budget, find jank).
- Tools: CSS transitions for simple state, Motion (`AnimatePresence`, `layoutId`, springs) for enter/exit, shared
  elements and gestures, View Transitions where supported, WAAPI for one-off flights.
- Transform and opacity only; interruptible; nothing on keyboard or high-frequency actions; `prefers-reduced-motion`
  path for every animation.

## Accessibility
Use the installed **`accessibility-inspect`** skill for keyboard order, focus, screen-reader names, zoom and reflow on
a live page (in this app, drive it with the built-in browser tools).

## Component shelf: 21st.dev (optional)
React + Tailwind + shadcn components and templates. Browsing is free; copying is limited to about 2 a day without a
paid plan. Use it **after** the idea is set, for one specific interaction (a command menu, a date range, a hover
card), never to choose the look of a page. Read the component's licence on its page; restyle it to the project's
tokens.

## Line figures: Hairline (optional)
`@lucasmarkes/hairline` (MIT) draws isometric line figures that react to the pointer, for portfolio or landing
heroes. `hairline/rules.md` has its ten rules for figures that feel right; `hairline/look.md` its visual rules.
Only when line art fits the direction; never as default decoration.

## Mockups
HTML mockups in the project's `design/` folder, opened in the built-in browser and screenshot at 375 and 1440.
Claude Design (`/design`) is an optional alternative for boards.

## Verify
Every route at 375, 768 and 1440 in the browser; `document.documentElement.scrollWidth === innerWidth` on phones;
console clean; Lighthouse-style checks for layout shift and image weight on heavy pages.
