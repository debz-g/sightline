---
name: product-video
description: Makes product videos in code (Remotion) with one idea, camera moves, and an original soundtrack with sound effects locked to the picture; a full film for YouTube and a store listing, and a separate short cut for social. Use when asked for a product, promo, launch, demo, trailer or app video, a YouTube video for an app, or a clip for X, Instagram or LinkedIn. Also use whenever preparing an app for a Google Play or App Store release: plan the video as part of the store assets. Not for editing the user's own footage, and not for plain screen recordings that a store's review form asks for (see publish.md for those).
---

# Product video

A captioned screen recording is not a product video. What works: **one object the camera never leaves**, one short line
at a time, everything drawn in code from the product's own design, and a soundtrack where every sound belongs to
something on screen.

Read `examples.local.md` if it exists: the owner's finished films, with their source. Study them before you start.

## 1. What to deliver

Unless told otherwise, make both:

| Cut | Shape | Length | For |
|---|---|---|---|
| Film | 1920 x 1080, rendered at 4K, 60 fps | 40 to 60 s | YouTube, the store listing, the website |
| Short | 1080 x 1350, 60 fps | about 20 s | X, Instagram, LinkedIn |

The short is its own edit with its own headlines and soundtrack, not a crop. If a store also needs a recording for
review, that is a third, plain video: `publish.md`.

## 2. Study the product

- Read its source for colours, type, spacing, icons, and above all **how its signature animation is written**. Port that
  code; don't imitate it by eye.
- Open the real product and take screenshots for reference. On someone's own phone: only open the app and record. Never
  uninstall, reset, fake readings or clear data without asking, and keep personal notifications and names out.
- Collect believable sample data that adds up. People pause videos and check.

## 3. Find the idea, then the beats

Write these down before any code:

- **The object.** The one thing in the product that is alive (a battery cell, the notch, a map, a waveform). It stays on
  screen, changing, from the first scene to the last.
- **The opening.** A question or a problem in the dark, under 4 seconds, ending in one physical event: a plug clicks in, a
  lid opens, a finger lands. The music drops exactly there. In the short this comes within 2.5 seconds.
- **A comparison.** The strongest scene in most films shows bad next to good (slow charger, fast charger) and lets the
  sound change with it.
- **Five to seven moments**, each one benefit, each one line of two rows and two or three words a row.
- **The ending comes out of the object**: it fills the frame, and the name appears in it.

Set it as a table of time, picture, line and sound, on a beat grid (100 BPM: a beat is 0.6 s, a bar 2.4 s). Every cut,
landing and sound sits on a beat.

If the user is around and hasn't said to just make it, show the table and three or four rendered stills, and get a yes
before the full build. `ui-design/taste.md`, if present, says what they liked and rejected before.

## 4. Build

```bash
bash <this skill>/new.sh /path/to/project/tools/video
```

The kit comes with a sample film that renders. Keep the skeleton, replace the story.

| File | What it holds |
|---|---|
| `src/theme.ts` | The product's tokens, name and font |
| `src/times.json` | Every time in the film. Picture, sound and checks all read it |
| `src/cuts.json` | The pieces of the film the short plays: `[short time, film time, length]`, joins on beats |
| `src/camera.tsx` | `cam(x, y, s, {rx, ry, rz, sx, sy})`: the point on the subject, its zoom, tilt and place in the frame |
| `src/Phone.tsx`, `src/Lines.tsx` | A 3D phone with no maker's marks; headlines that rise word by word, and the scrim that keeps them clear |
| `src/Film.tsx`, `src/index.tsx` | The sample: moves, lines, screen, ending |
| `scripts/studio.mjs`, `scripts/sound.mjs` | Instruments, effects and mixer; the score |
| `scripts/stills.mjs`, `scripts/check.mjs` | A few frames quickly (`COMP=Short` for the short); the checks |

Rules:
- Draw screens in the product's own units (dp or points) and let the camera scale them, so close-ups stay sharp.
- Everything is a function of time. No `Math.random`, `Date` or CSS animation. Things that add up (waves, particles) go
  through `simulate()`, or they jump when their speed changes.
- Mix wide shots and close-ups. Every hold drifts. Turn the phone a few degrees; flat and centred looks like a slide.
- Wide: phone on the right, words on the left. In a close-up with no words, centre it, or half the frame is empty.
- Tall: words in the top fifth, picture below the scrim, and check that nothing important falls off the bottom.
- The app must look like the app. Generic icons and names for other companies' apps, no logos.
- Other devices and platforms: replace `Phone.tsx`, keep the camera.

## 5. Sound

- Write a new tune for each product: chords, tempo, and which instruments lead. Reusing the last one is obvious.
- Put effects on the `fx` bus and music on `music`. Tie amounts to the data: more current, more bubbles.
- Use the groove as storytelling: `slow` for the bad case, silence for a beat before the drop, `peak` after it.
- Nothing downloaded or sampled, so there is nothing to license. If the user supplies music, ask about its licence.
- You can't hear it. `check.mjs` measures whether each effect is audible over the music; the user's ears decide the rest.
  Say so.

## 6. Check, then look

```bash
npm run stills -- /tmp/stills 1 4 8 12
```

Look at stills before every render. After rendering both cuts:

```bash
npm run check -- out/film-4k.mp4
npm run check -- out/short.mp4 short
```

Fix what it reports, then **open the sheets it writes** and look at every frame. Ask: is the first second worth stopping
for? Is any frame half empty? Does a headline touch the picture? Does the last frame still move?

Then test the claims: every number and feature shown must be true of the version being released.

## 7. Deliver

- Copy the two files where the user can find them (Downloads, or the store folder), named for their use.
- Give lengths, sizes and where each goes. Follow `publish.md` for the listing, and offer title, description and thumbnail.
- Leave the source in the project (`node_modules` and `out` are ignored) and add a short section to its AGENTS.md: the
  commands, and that the film must change when the app's look does. Commit or push only when asked.
- When the user approves or rejects something, add it to `ui-design/taste.md`.

## Mistakes already made

| Mistake | Instead |
|---|---|
| Captions beside an emulator recording, no sound | Redraw it, with an idea |
| Bubbles 17 dB under the music, so nobody could hear them | Run `check` before saying it's done |
| The phone drawn far off centre: CSS `zoom` also scales `left` and `top` | Use `Stage`, which allows for it |
| Muddy colour from mixing an already mixed `rgb()` as hex | `mix()` in the kit takes both |
| The plug being swapped fell off the bottom of the tall cut | Check stills of both cuts, not only the film |
| Delivered without watching it through | The sheets exist for this |
