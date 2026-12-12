# Case study: "Night City" (a study app, Dec 2026)

A private study app went from "workable but not fun" to a design the owner approved and shipped in one day. The first attempt, made by following the ui-design skill as written, was rejected as
"AI slop". This file records what failed, what changed the owner's mind, and the process that worked, so it can be repeated
without the owner having to push for it.

## Round 1: what the skill produced, and why it was rejected

Process followed: the ui-design workflow. Framed the job, "mined" the curated sources (60fps, libraries.dev, Emil
Kowalski…), wrote a brief with three directions (A Vessel, B Arcade, C Ticket) as HTML mockups, recommended A.

The owner's verdict on A: *"still like AI slop… lists and stuff… the blocky design is horrible… why can't you search for productivity
websites, go into them in your browser and look at good designs?"* They liked one
thing: Vessel's motion (the liquid filling a glass).

Why it came out that way:

1. **The references were parts, not products.** The curated sources are component galleries, font sites, icon sets
   and animation snippets. They answer "how should this button press feel", never "what does a beautiful study app
   look like as a whole". So the layout fell back to the default: a column of opaque panes holding lists.
2. **Rules filled the space an idea should have.** The skill is mostly correctness: tokens, states, contrast, 48dp
   targets, motion curves. All of it was satisfied, and the result was correct and generic. Nothing in the workflow
   forced an atmosphere or a single striking idea before layout started.
3. **The design system anchored the redesign to the old look.** "Bedrock tokens first, no glows, calm, opaque
   surfaces" meant every direction kept the same panes and grey rows, just rearranged.
4. **Three directions that were variations, not alternatives.** All three were list screens with different
   decoration, so the "three directions make the first one honest" rule didn't help.
5. **The review gate checks defects, not boredom.** The reviewer rates hierarchy, contrast, states. A dull screen
   with no defects passes as "polish needed".

## What changed it

1. **The owner's own imagery.** They handed over 11 wallpapers (lo-fi Tokyo at night: rainy konbini, Fuji at dusk, JDM cars, a
   lo-fi desk). They were upscaled to 4K with Real-ESRGAN and became the canvas. Atmosphere came from images, not from
   UI chrome.
2. **Browsing real products in the browser, whole screens, in the same genre.** Flocus (Home, Focus, Tasks, Ambient),
   LifeAt and Opal were opened and studied, and each was written down as one mechanism:
   - Flocus Home: the scene is the page; one huge numeral and one line of greeting in the centre; tools are small
     glass chips at the edges.
   - Flocus Tasks: a list is a tool you open (a glass panel rises), never something that sits on the canvas.
   - Flocus Ambient: a mode where the scene owns the screen and the timer shrinks to a corner card.
   - LifeAt: scenes change per mode; also a warning that a busy tool rail clutters fast.
   - Opal: premium dark = one cinematic image, oversized tight display type, one slow live number.
3. **Keeping the one thing they liked.** Vessel's liquid survived and became the screen-wide vessel rising over the
   wallpaper, plus the week as glass cups that a logged session "pours" into.
4. **A new mockup before any app code.** It was approved in one line ("great go ahead and build
   it"). Building only after an approved visual saved a second rejection.

## The principles that made it work (the actual design language)

- **The image is the canvas.** Text sits on the scene with soft dark halos (per line, not per block; a block-wide halo
  failed contrast over bright signs).
- **One number per screen.** Home: minutes left today. Plan: the finish date. DSA: problems solved. Huge, light,
  tabular, with a serif italic line above it (Instrument Serif + Inter).
- **Lists are tools, not the page.** The queue opens in a bottom sheet; on inner screens a list lives inside one glass
  pane; choosable things (units, patterns, designs) are glass tiles with a small filled vessel.
- **Glass, not slabs.** Translucent dark glass (0.68 alpha, blur 24) over the scene; inner screens show the wallpaper
  lightly blurred and dimmed so every screen feels like the same place.
- **Motion with meaning:** hold-to-start ring (commit on lift), the pour into today's cup, a rolling streak number,
  rain on rainy scenes, haptics on Android. Nothing on high-frequency keys.
- **Modes:** Home, Focus (timer alone on the scene, page behind faded and inert), Ambient (just the scene and a corner
  card).
- **A shared kit** (PageHero, Glass, GlassTile, MiniVessel) so ten screens built in
  parallel by helpers still read as one app.

## The process, as it should run next time

1. **Ask for or find imagery first** (the user's own, or a licensed source). Ask what the product should *feel* like
   in a sentence of the user's own words.
2. **Open 3–5 real products in the same genre in the browser**, look at whole screens, and write one sentence per
   reference: the mechanism taken. Component galleries come later, for details only.
3. **Decide the idea before the layout:** the canvas, the one number, where lists go, the signature motion.
4. **Show genuinely different directions as clickable HTML mockups** with real data and real images, and get a yes.
   If the user likes one part of a rejected direction, carry it forward explicitly.
5. **Build a small shared kit first, then one exemplar screen, then fan out** to helpers with a written brief
   and the exemplar to copy.
6. **Verify like a user:** every route at 375px and desktop in the browser, sideways overflow measured (a pseudo-element
   halo caused the phone scroll bug and was invisible to an element scan), contrast over the brightest part of the
   image, slow-loading 4K images (show a blurred preview until decoded).
7. **Review for "would someone screenshot this", not just defects.** Then fix, commit, preview, and ask before deploying.

## Mistakes worth not repeating

- Giving the user list-and-pane screens and calling them a redesign.
- Treating the design system's existing surfaces as untouchable when the brief is "blow my mind".
- Not opening real sites in the browser when the browser was available.
- Halos wider than the screen (sideways scroll on phones); counting today's target as "behind" on the first morning
  (shame copy); hiding a 4K image's decode behind a black screen.

