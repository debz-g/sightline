---
name: ui-design
description: Sightline's design process for apps (Jetpack Compose, Bedrock by default) and websites (React/Vite/Next). Start here for any new screen, redesign, landing page, polish pass, store asset or "make it look better" request. It runs the common process and then loads ui-web or ui-mobile for the platform. Do NOT use in projects with their own house design system (for example a company codebase); follow that project's rules instead.
whenToUse: A new screen or flow, a redesign or revamp, a landing page or site, a polish pass, store or launch assets, icon/font/colour choices, or any request that says "design", "redesign", "polish", "wow", "make it look better".
---

# UI design: the common process

Following rules alone produces correct, generic "AI slop": opaque panes holding lists. What gets approved comes
from an **idea**, real imagery and real products, shown to the user as a mockup before anything is built. Read
`case-studies/night-city.md` once; it's the worked example of this whole file.

## 0. Platform first

Decide web or mobile from the project (`build.gradle*` with Compose = mobile; `package.json` = web), then load
**only** that skill: `ui-web` or `ui-mobile`. Never mix their rules.

## 1. Ground it

- **The feeling, in the user's words.** One sentence of what it should feel like. If they haven't said, ask once.
- **Imagery.** Ask for or find the images the product lives in (the user's own wallpapers, photos, the product's data
  rendered as a world). Atmosphere comes from images and content, not from UI chrome.
- **Taste.** Read `taste.md` (if it exists; start one from `taste.example.md`): what the user approved before, and the "Tried and rejected" list. Never re-propose a rejected
  idea.

## 2. Look at real products, in the browser

Open 3–5 **whole products in the same genre** (`real-products.md`) in the built-in browser. Look at full screens,
not components. For each, write one line: the mechanism you're taking ("Flocus: the scene is the page; one numeral in
the centre; tools are glass chips at the edges"). Component shelves come later, for details only.

## 3. Decide the idea before the layout

Write a short direction:
- **Character**: two or three concrete words (not clean, modern, sleek, minimal, premium).
- **World**: the place or material the product belongs to; it sets tint, accent and imagery.
- **The canvas**: what fills the screen (an image, a scene, a rendered object, the data as a world).
- **The one number or object** each screen is about.
- **Where lists go** (inside one pane, or a sheet), never stacked slabs on the canvas.
- **One signature moment** (motion or detail) only this product would have.
- The references and what each contributed.

## 4. Mockups, then the user's yes

Build **two or three genuinely different** directions as clickable HTML mockups with real data and real images
(not three list layouts with different decoration). Screenshot them at phone and desktop. If they like one part of a
rejected direction, carry it forward and say so. **No app code before they approve.**

## 5. Build

- A small **shared kit** first (hero, pane, tile, the signature pieces), then **one exemplar screen**, then the
  rest. For many screens, hand helpers a written brief plus the exemplar, one folder each.
- Platform rules come from `ui-web` or `ui-mobile`. Tokens from the design system (Bedrock for apps); the system
  supplies materials, it doesn't decide the look.
- `checklist.md` is part of the build, not a later pass: states, contrast, targets, reduced motion, copy.

## 6. Verify like a user

Open every touched screen in the browser or on the device at phone and desktop/tablet sizes. Measure, don't
eyeball: sideways overflow (pseudo-element halos count), contrast over the brightest part of an image, slow images
(show a preview until decoded), loading/empty/error states, keyboard and screen reader paths.

## 7. Review for slop and for an idea

Run the `ui-reviewer` agent. It audits against `unslop/signs.md` and fails any screen without an idea, not only
screens with defects. Ask yourself: would someone screenshot this? If not, iterate before showing the user.

## 8. Remember

When the user approves something new, add it to `taste.md` (what, where, why it worked); when they reject something, add it
to "Tried and rejected". Big projects get a case study in `case-studies/`.

## Precedence (first match wins)

1. The project's own `AGENTS.md` / `CLAUDE.md`.
2. `taste.md` (the user's approved and rejected list).
3. The design system (Bedrock) for tokens and components.
4. `ui-web` / `ui-mobile` rules.
5. Third-party rules (unslop, Hallmark, Vercel…). Where they contradict 1–3 (for example unslop bans italic and
   glass, which the Night City case study uses on purpose), 1–3 win.

## Files

| File | Use |
|---|---|
| `taste.md` | The user's approved designs and rejected list (local; `taste.example.md` is the template) |
| `case-studies/` | How past designs were reached (start with night-city.md) |
| `real-products.md` | Whole products by genre to open in the browser |
| `sources.md` | recent.design, Lucide, SVGL, Fontshare: when and how |
| `checklist.md` | Craft checks for every build |
| `unslop/` | The AI-tell audit (`signs.md`), direction lines, nine-pass fix order, exact values (`tokens.md`). CC BY 4.0, by Damir Sokolovsky |

No AI attribution in any committed code, doc, commit or PR.
